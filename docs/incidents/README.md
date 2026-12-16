# 项目事故索引

按日期和文件名排列。查阅时直接打开案例，记录已验证的修复时使用全局 `record-bug-fix-memory` 技能，在本目录保存独立案例并更新索引。

## 1. 案例

### 1.1. VitePress 文档站内 Element Plus 组件的样式冲突（2026-06-07）

- 详细案例：[2026-06-07-vitepress-element-plus-style-conflict.md](./2026-06-07-vitepress-element-plus-style-conflict.md)
- 适用场景：在 VitePress markdown 页面中使用 Element Plus 的 ElTable、ElPagination、ElPopover 等组件时出现样式污染。
- 关键约束：优先用 `<ClientOnly>` + `vp-raw` + scoped `:deep()` 重置，teleport 弹层用 `popper-class` + 非 scoped style。

### 1.2. WorkBuddy 内 memorix MCP 启动失败（2026-06-30）

- 详细案例：[2026-06-30-workbuddy-memorix-mcp-failure-report.md](../ruan-cat-notes/docs/memorix/2026-06-30-workbuddy-memorix-mcp-failure-report.md)
- 适用场景：在 WorkBuddy 中配置 stdio MCP（如 memorix）后，出现 `MCP error -32000: Connection closed` 且子进程因 Node ABI 不匹配或 `NODE_OPTIONS` 不兼容而崩溃。
- 关键约束：在 `~/.workbuddy/mcp.json` 中显式指定兼容的 `node.exe` 绝对路径，清空不兼容的全局 `NODE_OPTIONS`；修改配置后若主线程未重新加载，可临时添加不影响 server hash 的字段触发 `refreshAndSync`。

## 2. 项目例外

只有用户明确要求同步根指令时才更新 `AGENTS.md`、`CLAUDE.md` 或 `GEMINI.md`。

WorkBuddy 案例沿用站点文章原址，不重复存档。

## 3. 中断后如何续做

先按日期和文件名核对原文。已有案例只缺入口时补链接和摘要。内容不一致时保留双方，查明差异后再继续。
