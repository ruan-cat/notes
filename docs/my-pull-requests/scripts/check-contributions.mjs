import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, lstatSync, mkdtempSync, readlinkSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

/** 判断路径是否位于指定目录内，兼容 Windows 跨盘路径。 */
function contains(root, path) {
	const rel = relative(root, path);
	return !isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep);
}

/** 只复制部署函数，在没有工作区依赖和 GitHub 凭据的新进程里导入路由。 */
export function checkArtifact(source) {
	const repo = realpathSync(resolve(import.meta.dirname, "../../.."));
	const base = realpathSync(tmpdir());
	assert(!contains(repo, base), "系统临时目录必须在仓库外");
	for (let dir = base; ; dir = dirname(dir)) {
		assert(!existsSync(join(dir, "node_modules")), "临时目录上层存在 node_modules: " + dir);
		if (dirname(dir) === dir) break;
	}
	const copy = mkdtempSync(join(base, "contributions-smoke-"));
	try {
		const root = realpathSync(source);
		cpSync(root, copy, {
			recursive: true,
			verbatimSymlinks: true,
			filter(path) {
				if (lstatSync(path).isSymbolicLink()) {
					assert(
						!isAbsolute(readlinkSync(path)) && contains(root, realpathSync(path)),
						"不可搬运的链接: " + relative(root, path),
					);
				}
				return true;
			},
		});
		assert(contains(copy, realpathSync(join(copy, "chunks/routes/api/contributions.mjs"))), "路由指向函数外部");
		const result = spawnSync(
			process.execPath,
			[
				"--no-global-search-paths",
				"--input-type=module",
				"--eval",
				"import handler from './chunks/routes/api/contributions.mjs'; if (typeof handler !== 'function') throw Error('Invalid contributions handler');",
			],
			{
				cwd: copy,
				encoding: "utf8",
				timeout: 30000,
				env: { NODE_ENV: "production", VERCEL: "1", VERCEL_ENV: "production" },
			},
		);
		if (result.error) throw result.error;
		assert.equal(result.status, 0, result.stderr || "贡献接口未正常加载");
	} finally {
		rmSync(copy, { recursive: true, force: true });
	}
}

/** 检查生产接口契约，不锁定随时间变化的 PR 数量。 */
export function checkResponse(status, body) {
	assert.equal(status, 200, "HTTP " + status);
	assert.equal(body?.user?.username, "ruan-cat", "贡献账号不匹配");
	assert(Array.isArray(body.prs), "prs 必须是数组");
	for (const [index, pr] of body.prs.entries()) {
		assert(
			typeof pr?.repo === "string" &&
				/^[^/]+\/[^/]+$/.test(pr.repo) &&
				typeof pr.title === "string" &&
				pr.title.trim() &&
				Number.isSafeInteger(pr.number) &&
				pr.number > 0 &&
				typeof pr.url === "string" &&
				pr.url.startsWith("https://github.com/") &&
				typeof pr.created_at === "string" &&
				Number.isFinite(Date.parse(pr.created_at)) &&
				["merged", "draft", "open", "closed"].includes(pr.state) &&
				["User", "Organization"].includes(pr.type) &&
				Number.isSafeInteger(pr.stars) &&
				pr.stars >= 0,
			"PR 结构异常，索引 " + index,
		);
	}
	return body.prs.length;
}

if (import.meta.main) {
	switch (process.argv[2]) {
		case "artifact":
			checkArtifact(resolve(import.meta.dirname, "../../../.vercel/output/functions/__fallback.func"));
			console.log("独立函数已加载贡献路由");
			break;
		case "production": {
			const response = await fetch("https://gh.ruan-cat.com/api/contributions?includeOwnRepos=true", {
				redirect: "error",
				signal: AbortSignal.timeout(30000),
			});
			assert.equal(response.status, 200, "HTTP " + response.status);
			const count = checkResponse(response.status, await response.json());
			console.log("HTTP 200，ruan-cat，PR 数量", count);
			break;
		}
		default:
			throw new Error("需要指定 artifact 或 production");
	}
}
