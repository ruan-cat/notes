// Run from the repository root. Git selects sources, Lychee resolves links in the worktree.
import { execFileSync, spawnSync } from "node:child_process";
import { lstatSync } from "node:fs";

const mode = process.argv[2];
if (process.argv.length > 3 || (mode && !["--list", "--dump-inputs"].includes(mode))) {
	throw new Error("Usage: node scripts/check-links.mjs [--list|--dump-inputs]");
}

// A caller may use literal paths for staging. Only our own Markdown pathspec needs globbing.
const env = { ...process.env };
for (const key of Object.keys(env)) {
	if (/^GIT_(LITERAL|NOGLOB|GLOB|ICASE)_PATHSPECS$/i.test(key)) delete env[key];
}
const raw = execFileSync(
	"git",
	["ls-files", "-z", "--cached", "--others", "--exclude-standard", "--deduplicate", "--", "*.md"],
	{ env, maxBuffer: 16 * 1024 * 1024 },
);
const paths = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(raw).split("\0");
paths.pop(); // Git terminates every entry with NUL.
const inputs = paths
	.map((path) => {
		// --files-from is line based and treats a leading # as a comment.
		if (/[\r\n]/.test(path) || !lstatSync(path).isFile()) {
			throw new Error(`Unsupported Markdown input: ${JSON.stringify(path)}`);
		}
		// Lychee also expands globs inside --files-from, including route names like [id].md.
		return `./${path.replace(/[\[\]*?]/g, "[$&]")}\n`;
	})
	.join("");

if (mode === "--list") {
	process.stdout.write(inputs);
} else {
	const args = ["--config", "lychee.toml", "--no-progress", "--files-from", "-"];
	if (mode === "--dump-inputs") args.push(mode);
	if (!inputs) console.error("No Markdown inputs");
	const result = spawnSync("lychee", args, { input: inputs, stdio: ["pipe", "inherit", "inherit"] });
	if (result.error) throw result.error;
	process.exitCode = result.status ?? 1;
}
