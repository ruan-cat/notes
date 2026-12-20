/**
 * @filename: lint-staged.config.js
 * @description 用于配置 lint-staged 的配置文件。在 git commit 时自动格式化暂存区的文件。
 * @type {import('lint-staged').Configuration}
 * @see https://github.com/lint-staged/lint-staged/blob/main/README.md#typescript
 */
export default {
	// 两组互斥，防止并发写回。Markdown 覆盖 .md / .markdown 的大小写，先补正文间距，再按最终文本对齐表格。
	"*.{[mM][dD],[mM][aA][rR][kK][dD][oO][wW][nN]}": [
		"rumdl fmt --no-cache",
		"oxfmt --write --no-error-on-unmatched-pattern",
	],
	// package.json 由这一组一次完成排序和排版，范围见 .oxfmtrc.json。
	// *.drawio.svg 由 Oxfmt ignorePatterns 保护字节，不在此另开任务。
	// 其余普通文件只交给 Oxfmt；不支持的类型由 --no-error-on-unmatched-pattern 跳过。
	"!(*.{[mM][dD],[mM][aA][rR][kK][dD][oO][wW][nN]})": "oxfmt --write --no-error-on-unmatched-pattern",
};
