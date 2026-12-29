import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { checkArtifact, checkResponse } from "./check-contributions.mjs";

test("独立导入路由，拒绝缺包和指回原目录的链接", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "contributions-fixture-"));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	const source = join(dir, "app.func");
	const routes = join(source, "chunks/routes/api");
	mkdirSync(routes, { recursive: true });
	const entry = join(routes, "contributions.mjs");
	writeFileSync(entry, "export default () => {}");
	checkArtifact(source);
	// 原目录可以从上级解析依赖，独立副本必须报出与两次事故对应的包名。
	for (const name of ["@octokit/plugin-paginate-rest", "mimic-fn"]) {
		const modules = join(dir, "node_modules", name);
		mkdirSync(modules, { recursive: true });
		writeFileSync(join(modules, "index.js"), "module.exports = {}");
		writeFileSync(entry, `import '${name}'; export default () => {}`);
		assert.throws(
			() => checkArtifact(source),
			(error) => error.message.includes("ERR_MODULE_NOT_FOUND") && error.message.includes(name),
		);
	}
	writeFileSync(entry, "export default () => {}");
	symlinkSync(join(dir, "node_modules"), join(source, "escape"), "junction");
	assert.throws(() => checkArtifact(source), /escape/);
});

test("验证 HTTP 状态、用户名和每一条 PR，允许空列表", () => {
	const pr = {
		repo: "owner/repo",
		title: "fix",
		number: 1,
		state: "merged",
		url: "https://github.com/owner/repo/pull/1",
		type: "User",
		stars: 0,
		created_at: "2026-12-30T00:00:00Z",
	};
	const user = { username: "ruan-cat" };
	assert.equal(checkResponse(200, { user, prs: [pr] }), 1);
	assert.equal(checkResponse(200, { user, prs: [] }), 0);
	assert.throws(() => checkResponse(500, { user, prs: [] }));
	assert.throws(() => checkResponse(200, { user: { username: "wrong" }, prs: [] }));
	assert.throws(() => checkResponse(200, { user, prs: {} }));
	for (const key of Object.keys(pr)) {
		assert.throws(() => checkResponse(200, { user, prs: [pr, { ...pr, [key]: null }] }), key);
	}
});
