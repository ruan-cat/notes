# notes

pnpm workspace + Turbo 文档单仓，使用 Node.js `>=24.24.0`、pnpm `12.4.1` 和 TypeScript ESNext。工作区见 [pnpm-workspace.yaml](pnpm-workspace.yaml)，脚本与依赖以 [package.json](package.json) 为准。

- VitePress 站点有 `docs/ruan-cat-notes/`（个人笔记）、`docs/rpgmv-dev-notes/`（RPGMV）和 `docs/docs-01-star/`（团队文档）。构建产物在 `.vitepress/dist/`，笔记构建使用 8 GiB Node 堆。
- `docs/my-pull-requests/` 是 Nuxt 站点。各包和共享工具的版本以各自清单为准。

## 1. 开发、构建与发布

- VitePress 开发在对应包运行 `pnpm docs:dev`。全量构建用 `pnpm run build:docs`，CI 用 `pnpm run ci`。按站点构建用 `pnpm run build:docs:note`、`pnpm run build:docs:01star` 或 `pnpm run build:docs:my-pr`。
- `pnpm test` 启动 Vitest UI 和监听（端口 4000）。用 `describe` 包 `test`，将 `*.test.ts` 放在所属包的 `tests/` 或 `src/tests/`。全库格式化和待办检查入口为 `pnpm format`、`pnpm todoctor`。
- 依赖更新用 `pnpm run up-taze`。清缓存用 `pnpm run clear:cache`。`pnpm run clear:deps` 会移除依赖目录和锁文件，仅在明确要求清理依赖时用。
- 各站点独立部署，个人笔记 `notes.ruan-cat.com` 使用 Cloudflare Workers，生产分支为 `dev`，配置见 [wrangler.toml](docs/ruan-cat-notes/wrangler.toml)，构建和部署命令见 [README](README.md)。`git:dev-2-main` 和 `git:main-2-dev` 均会更改分支并推送，`git:push` 会跟随标签。新流程以根清单实际存在的脚本为准。
- 生成 changeset 时用 `pnpm dlx @changesets/cli add --empty`，把随机名改为 `YY-MMDD-英文短横线名.md`。YAML 写包名和用户确定的 `major`、`minor` 或 `patch`。正文用有序列表，`major` 详细写破坏性变更，较小级别简述改动。

## 2. 文档与本地技能

- Markdown 二、三级标题维护数字序号，表格居中，Vue 片段用含 `<template>` 的 `vue` 代码块。JavaScript、TypeScript 的声明注释用 JSDoc。仓库格式与提交规则见根 Oxfmt、rumdl 与 commitlint 配置。
- VitePress 页面出现 `<demo>`、`ClientOnly`、`vp-raw`、Element Plus 样式隔离或主题映射时，读 [客户端组件技能](.agents/skills/vitepress-client-component-usage/SKILL.md) 并遵循浏览器端验证要求。
- 处理掘金文章或 `posts/` 下的文章时，读 [掘金写作技能](.agents/skills/write-juejin-posts/SKILL.md)。新文章默认放 `docs/ruan-cat-notes/docs/posts/`。
- 已解决的问题见 [事故索引](docs/incidents/README.md)。新增案例使用全局 `record-bug-fix-memory` 技能，独立存档并更新索引。OpenSpec 使用全局 `openspec`，不在仓库复制技能。
- 仅应要求创建报告，放 `docs/reports/YY-MMDD-英文短横线名.md`。报告用简体中文，一级标题含日期，开头注明 Agent 工具和模型，日志块用 `log`。维护根指令时排除 `docs/reports/` 下的历史文档。
