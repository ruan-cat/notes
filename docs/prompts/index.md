# 本文档项目通用的杂项提示词

这个提示词文件很杂乱，什么东西都有。不要考虑做精细化管理，想写什么就写。

## 01 <!-- 有专门的页面说明如何使用了 --> 调研 antfu 仓库的发包发版方案

github 用户 antfu 是前端开发领域重要的开发者。请你帮我调研他发布的依赖包，维护的 github 项目，帮我研究一下以下几个问题：

1. 他是用怎么样的方案来发布依赖包的？
2. 他是怎么实现依赖包版本升级的？
3. 他是怎么确保更新日志能够写入到 github release 内的？
4. 他是怎么在 github workflow 内配置 github 工作流的？是怎么触发发版的？
5. 是什么配置实现了 node 包的打包，并推送到 npm 的？
6. 他的依赖包在 monorepo 架构的仓库内，版本号是各自独立发布的？还是统一单一的版本号？

请你用以下格式给出报告：

1. 为我编写一个完整全面的报告，说明清楚 antfu 的发包流程。
2. 用 mermaid 图绘制 antfu 的发包流程。
3. 请用严谨的 markdown 格式来编写报告，务必增加清晰的标题项。

## 02 帮我找关于 markdown 维护顶部 yaml 头部信息的 node 库

我需要对 md 文件顶部的 yaml 信息做统一的管理，包括常见的增删改查。请你帮我推荐几个相关的 node 库。

## 03 阅读报告并编写一个迁移子代理

::: warning 该子代理已废除

2026-12-06 删除 `.claude/agents/setup-release-workflow.md`。不要再按本节提示重建它，也不要再配 Bumpp + tsup + changelogithub 这套初始化方案。

以后初始化发版，用 `ruan-cat/monorepo` 的 `ai-plugins/dev-skills/skills/init-release-base-relizy-and-bumpp/SKILL.md`。子包版本用 relizy，根包版本用 bumpp，变更日志用 changelogen，GitHub Release 由 CI 的 `gh release create` 从 `CHANGELOG.md` 提取。这个技能不默认执行 `npm publish`。npm 的通行密钥和 `npm trust` 见 [v4](../ruan-cat-notes/docs/changesets/use-with-github-workflow/v4/index.md)。

:::

我需要你帮我阅读文件，并编写一个便于我复用的 claude code agent 子代理文件。

请阅读：

- docs\ruan-cat-notes\docs\sundry\antfu-release-plan\index.md
- docs\ruan-cat-notes\docs\sundry\antfu-release-plan\github-copilot.md
- docs\ruan-cat-notes\docs\sundry\antfu-release-plan\gemini.md

请你认真思考上述的报告结论，在 .claude\agents 目录内，新建一个子代理，便于我未来重复执行该子代理，实现项目改造，实现发包所必要的基础配置。

### 01 仅仅使用唯一的发包方案

请你帮我修改 `.claude\agents\setup-release-workflow.md` 文件，重新设计初始化发包方案的子代理配置。

- 版本升级： Bumpp
- 项目构建： tsup
- 日志生成： changelogithub

## 05 调研 conventional-changelog

阅读该 github 仓库：

- https://github.com/conventional-changelog/conventional-changelog

这是一个复杂的 monorepo，我想入门学习使用 conventional-changelog 系列的 node 包，实现本地更新日志的生成。

但是我搞不清楚 `conventional-changelog-cli` 这款包，请问这款 `conventional-changelog-cli` 还应该要继续使用吗？

请部分地阅读该更新日志：

- https://github.com/pengzhanbo/vuepress-theme-plume/blob/main/CHANGELOG.md

请问这种更新日志是用 conventional-changelog 的哪款依赖包生成的？用什么方式来生成的？生成流程是如何的？

我也想在任意一个 node 项目内初始化这一套日志生成手段，也想生成这种带有 github diff 差异对比的链接。

请生成一个文档，教我如何生成。

## 06 寻找 claude code 仓库

请帮我寻找 claude code 内能够直接使用本地 gemini cli 和 codex 的库。我希望在 claude code 内直接使用 gemini cli 或 codex 提供的模型。

---

就是 [`zen-mcp-server`](https://github.com/BeehiveInnovations/zen-mcp-server)

这个方案不可行。因为 zen-mcp-server 要求配置供应商的 key，我目前无法提供其他供应商的 key。

## 07 寻找最流行的 claude code skill 仓库

请帮我找 15 个最流行的 claude code skill github 仓库，便于我学习了解有哪些好用的 skill 可以使用。

- 可以查找 claude code plugin 插件商城。
- 可以查找流行的跨项目，跨模型的常用提示词。

### 01 阅读并收集整理出一份完整完全的 github 仓库 url 地址信息文档

1. 完整阅读以下 url：
   - https://github.com/copilot/c/f536c27a-bdc2-4f24-8789-015ecc1c4416
   - https://chatgpt.com/c/692763bb-cea4-8323-be44-f102ed45a017
   - https://gemini.google.com/app/5b3892f9fc81360e
2. 将上述内容，整理成一份完整全面的报告，包含全部的 github 仓库，确保不会遗漏。

## 08 <!-- 已放弃 --> 寻找 vue2 老项目迁移用的知识

我想找一下关于 vue-cli（webpack + vue2） 项目迁移成 vite + vue3 项目的子代理、提示词、或 claude code skill。请帮我找相关的 github 仓库，至少 10 个。

## 09 让 claude code 学会调用 gemini 来收集上下文

claude code 要学会用 gemini 的无头模式写法，开启多款并行的探索代理（Explore agents），来完成上下文收集。

claude code 的 claude 主模型作为主代理，用于新建，并向并行子代理布置探索任务，收集信息，并从 gemini 驱动的探索子代理内，收集回上下文信息。便于 claude 模型做行为决策。

---

我来帮你规划这个大规模的重构任务。首先，我需要深入了解当前代码库的结构和相关包的实现方式。

让我启动多个探索代理来并行收集信息：

```log
  Running 3 Explore agents… (ctrl+o to expand)
   ├─ 探索 vercel-deploy-tool 当前结构 · 7 tool uses · 32.1k tokens
   │  ⎿  Read: packages\vercel-deploy-tool\tsconfig.json
   ├─ 探索 CLI 实现参考包 · 11 tool uses · 26.7k tokens
   │  ⎿  Read: configs-package\taze-config\src\cli.ts
   └─ 探索 tsup 和 c12 配置 · 13 tool uses · 37.5k tokens
      ⎿  Search: packages/vercel-deploy-tool/tsup.config.ts
```

## 010 调研 OpenSpec 的使用方式

需要专门学习学会如何使用该工具提供的一系列命令。

1. 请阅读以下仓库和文档教程，学习了解核心工具 `OpenSpec-Chinese` 和 `OpenSpec` 的使用。
   - https://github.com/hex-novaflow-ai/OpenSpec-Chinese
   - https://github.com/Fission-AI/OpenSpec
   - https://www.aivi.fyi/llms/introduce-OpenSpec
2. 为我出示一份报告，教会我如何在一个全新的项目内初始化 OpenSpec ？
3. 如何在现有的 OpenSpec 配置内，继续新增、迭代规格文件？
4. `OpenSpec-Chinese` 有固定的文档规则，请问新增时的固定规则是什么？

### 01

1. 请问如何创建新的 `OpenSpec-Chinese` 模板，比如我要编写一套很复杂，很详细的规格文件，我应该怎么新建模板？并写入我的需求？
2. 整个完整的规格新建与处理的生命周期流程，请帮我总结，并用 mermaid 流程图绘制。

### 02

1. 把你总结的产出，输出到文件 `docs\reports\2025-12-08-openspec-quickstart.md` 内。
2. 请你用 pnpm dlx 的方式，初始化一个 OpenSpec 流程。用中文的工具来初始化。
3. 我需要你在仓库里补一份可复用的自定义模板示例（放 openspec/templates/），并给出一份示例 spec.md 骨架。

### 03

1. `AGENTS.md` 文件是 OpenSpec 专用的文件么？还是说是大多数 AI 工具都能够共同识别的，作为业界共识的文件？

## 011 调研 uniapp 生态内，更加美观的，精彩的加载等待动效库

1. 请你帮我在 github 内找在 uniapp vue3 typescript 的技术栈约束下，好用的动效库。
2. 将调研结果输出成文档，供我阅读。

---

### 调研结果理解

报告在 `docs\reports\2025-12-11-uniapp-vue3-loading-animation-libraries-research.md` 内。里面的这几个库质量很差，不如自己写。

## 012 推荐几个使用 `@tanstack/vue-query` 的 github 仓库

我想认真学习关于 `@tanstack/vue-query` 的基础使用，并快速应用在我的项目内。按照以下要求，帮我检索相关的资料。

1. 我的项目类型包括：
   - vite 前端项目类型
   - nuxt 全栈项目类型
   - vite + nitro 混合全栈项目
   - uniapp 移动端项目
2. 请你帮我在 github 内检索 9~15 个 github 仓库。
3. github 仓库偏好如下：
   - stars 数目多的。
   - 更新频繁的。
   - admin 管理后台。
   - nuxt 模板类。
4. 将你检索的资料，生成出一份便于我阅读的 markdown 文档。且 markdown 文档必须满足 markdown 语法，不允许出现 markdown 表格语法错误的情况。

### 01 输出 markdown 文档

请将你的研究结果，生成出一个可以被我直接下载访问的 markdown 文档。

## 013 处理 cloudflare worker 默认依赖安装工具为 bun 导致无法识别 pnpm 工作区协议的故障

请阅读以下在 cloudflare worker 内出现的故障。

请告诉我如何让 cloudflare worker 使用 pnpm 来安装依赖，而不是默认的 bun？

```log
14:45:31.236	Initializing build environment...
14:45:34.291	Success: Finished initializing build environment
14:45:34.961	Cloning repository...
14:45:38.182	No build output detected to cache. Skipping.
14:45:38.183	No dependencies detected to cache. Skipping.
14:45:40.454	Detected the following tools from environment: nodejs@22.14.0, pnpm@10.25.0
14:45:40.455	Installing nodejs 22.14.0
14:45:49.811	Installing project dependencies: bun install
14:45:49.997	bun install v1.2.15 (df017990)
14:45:50.040	Resolving dependencies
14:46:00.120	Resolved, downloaded and extracted [4662]
14:46:00.120	error: Workspace dependency "@01s-11comm/admin" not found
14:46:00.120
14:46:00.120	Searched in "./^"
14:46:00.120
14:46:00.120	Workspace documentation: https://bun.sh/docs/install/workspaces
14:46:00.121
14:46:00.121
14:46:00.121	error: Workspace dependency "@01s-11comm/type" not found
14:46:00.121
14:46:00.121	Searched in "./^"
14:46:00.121
```

---

最终处理方式是不和 cloudflare worker 较劲了，将 `pnpm-workspace.yaml` 依赖锁文件也一同上传到仓库内，让 cloudflare worker 能够自动识别 pnpm。

## 014 学习在 vue 项目内，如何使用 `@tanstack/vue-query` 工具

请教我如何在 vue3 vite 项目内使用 `@tanstack/vue-query` v5 这个请求库？我主要想学习以下内容：

1. 如何在使用 `useQuery` 时，对请求返回的结果写回调函数？比如成功或失败时，怎么写合适的函数来做后续的数据处理？
2. `useQuery` 的 `queryKey` 怎么写？怎么实现基于响应式变量的变化，利用 `queryKey` 实现响应式的请求？
3. 在实现常见的分页请求是， `useQuery` 的缓存键要怎么写？
4. 如何使用 `useMutation` ？ `useMutation` 和 `useQuery` 的关键差异点是什么？使用区别和使用误区有哪些？
5. 如何使用 `@tanstack/vue-query` 实现常见的分页查询？
6. 游标分页 `useInfiniteQuery` 和 `getNextPageParam` 如何使用？

请为我出示一份详细的教程 markdown 文档，供我学习。

---

## 015 利用 oxlint 优化 eslint 的最佳实践

参考资料：

- https://www.hongkiat.com/blog/eslint-to-oxlint-migration-guide/
- 关闭 Oxlint 已支持的所有规则： https://github.com/oxc-project/eslint-plugin-oxlint

正如所导入的 github 仓库所示，该仓库实现了 eslint 的处理。但是自始至终，eslint 太慢了，所以我期望使用 oxlint 来优化格式化速度。

请告诉我最小侵入式的优化方案，只做必要的改造，最终完成用 oxlint 优化 eslint 的代码检查过程。

---

没弄出来，最后还是手动完成迁移了。

## 016 优化 vscode 插件 `Gruntfuggly.todo-tree` 的显示效果

如下图所示，这是 vscode 插件 `Gruntfuggly.todo-tree` 的显示效果：

![2026-01-12-22-45-02](https://gh-img-store.ruan-cat.com/img/2026-01-12-22-45-02.png)

我不喜欢对 `[x]` 和 `[]` 做统计，希望你帮我查找一下这个 vscode 插件的相关配置，避免统计并显示这两款类型。

---

```json
{
	// todo-true插件 的配置 移除掉多余配置即可
	"todo-tree.general.tags": ["TODO"]
}
```

## 017 修复故障 pixi v8 v4 在 vitepress 生产环境内出现的错误

这两个组件是作用于 vitepress 场景下的组件。使用 `docs\ruan-cat-notes\package.json` 的 docs:dev 命令可以运行项目，在 `docs\ruan-cat-notes\docs\sundry\rm-developer\drill\drill-miku-pixi\index.md` 对应的页面内预览效果。

- docs\ruan-cat-notes\docs\sundry\rm-developer\drill\drill-miku-pixi\components\PixiViewer.vue
- docs\ruan-cat-notes\docs\sundry\rm-developer\drill\drill-miku-pixi\components\PixiViewerWithPixiV4.vue

这两个组件出现严重的问题。怀疑是 pixi 注册实例数目和 vitepress SSR 渲染方面的问题。在生产环境内，出现了严重的水和报错。我希望你从 pixi 的角度，去排查 vitepress SSR 水和渲染的问题。

相关的问题链路如下，供你参考：

1. 我单独开发了 `docs\ruan-cat-notes\docs\sundry\rm-developer\drill\drill-miku-pixi\components\PixiViewer.vue` 即 PixiViewer 组件，在生产环境的 vitepress 文档内，该 vue 组件是可以正常渲染的。没有报错。
2. 随后开发了 `PixiViewerWithPixiV4.vue` 组件，该组件在开发环境内，很正常。两个 `PixiViewer.vue` 和 `PixiViewerWithPixiV4.vue` 组件在开发环境内是很正常的。能够正常访问到效果。能够正常渲染。
3. 但是部署到生产环境时，出现严重的错误。`PixiViewer.vue` 无法正常工作，只剩下 `PixiViewerWithPixiV4.vue` 还可以正常访问效果。

生产环境控制台报错如下：

```log
Hydration completed but contains mismatches.
```

生产环境访问地址为： https://notes.ruan-cat.com/sundry/rm-developer/drill/drill-miku-pixi

## 018 通用 agent 任务，发起 pr，批量对仓库做设置

请你对以下清单的 github 仓库发起 pr。目标 github 用户名为 ruan-cat。

### 需要新建 pr 的 github 仓库名称

- ruan-cat/notes
- ruan-cat/monorepo
- ruan-cat/11comm
- ruan-cat/10wms
- ruan-cat/09oa
- Nonameboyy/zero-one-mes
- ruan-cat/stars-list
- ruan-cat/rm-monorepo
- nwt-q/001-Smart-Community

### pr 任务细节与操作步骤

你需要具体做的 pr 内容为：

对 `.vscode\settings.json` 的 `explorer.fileNesting.patterns` 配置编写内容，内容为：

```json
{
	// 开启折叠功能
	"explorer.fileNesting.enabled": true,
	"explorer.fileNesting.patterns": {
		// 折叠 AI大模型记忆文件
		"CLAUDE.md": "GEMINI.md,AGENTS.md"
	}
}
```

1. 首先，你需要用过 github MCP 来确定目标仓库。
2. 确定目标仓库后，你需要检查该项目的分支。需要确定稍后 pr 的分支名称。
   - 如果该仓库只有一个 main 主分支，那么就向这个主分支推送。
   - 如果该仓库存在 dev 分支，那么就向这个 dev 分支做推送提交。

### 新建 agent team 完成任务

这里有多个仓库，他们都遵循相同的流程来完成 pr 任务。我要求他们都生成同样的信息：

- pr title 标题
- pr 正文内容
- 遵循 `git-commit` 技能规范的 git commit 提交信息。
- pr 时相同的来源分支名称。

你应该新建一个专门的 team 团队成员，专门负责生成这些相同的，统一的内容，并分发给其他各个 team 团队成员 agent，确保每一个仓库的 pr 任务都做相同的事情。

你应该新建多个并发的 agent team 成员代理，每一个目标仓库都有一个独立的 agent 成员来专门负责唯一的一个仓库。

最后，主代理整理各个子代理的成果，为我生成一份报告。

## 019 在 cloudflare worker 内如何连接 neon 数据库

已完成，在 nitro v3 内应该使用 `event.req.runtime.cloudflare.env` 而不是 `event.context.cloudflare.env` 来获取 cloudflare worker 提供的环境变量。

---

我现在手上有现成的 neon 数据库连接地址，即 `DATABASE_URL` 环境变量。我希望实现在 cloudflare worker 内部署一个 nitro v3 接口。其中，ORM 用的是 drizzle。

请为我编写一个最简单的 node typescript 项目示例。告诉我如何在 cloudflare worker 环境内，实现一个最基础 nitro + neon + drizzle 的 serverless 接口。

## 020 在 C 盘内完成 memorix 全局 MCP 的批量配置

我需要你帮我实现批量配置 MCP 工具。

1. 阅读这个部分，了解清楚要对那些 AI 客户端实现 MCP 配置，以及如何完成配置：https://github.com/AVIDS2/memorix/blob/main/README.zh-CN.md#%E7%AC%AC%E4%BA%8C%E6%AD%A5%E6%B7%BB%E5%8A%A0%E5%88%B0%E4%BD%A0%E7%9A%84-agent-%E7%9A%84-mcp-%E9%85%8D%E7%BD%AE
2. 我需要配置的 memorix 这款 MCP。
3. 你现在在 `C:\Users\pc` 这个非常敏感的 C 盘目录，不允许你擅自删改内容。任何行为都要经过我检查同意。你现在属于计划模式，先列举一个精准的文件修改计划，再开始完成任务。
4. 我需要你在当前 `C:\Users\pc` 内，找到关于以下 AI 客户端的全局 MCP 配置文件。然后写入 memorix 的全局 MCP 配置。
5. 需要你专门查找的 AI 客户端如下。你只为这几款 AI 客户端配置全局 MCP。
   - claude code
   - cursor
   - codex
   - kiro
   - Antigravity
   - gemini cli

## 021 批量的为 AI 客户端配置 MCP

你的任务是在敏感的 C 盘，在多个 AI 客户端，配置全局 MCP。配置 github 官方 MCP。

1. 你先去 claude code 配置内，找到现存的，现有的 github MCP。获取到 token。
2. 模仿 claude code 的 MCP 配置，去配置其他 AI 客户端的 MCP。

### 目标 MCP 的配置文档

务必要主动阅读以下 MCP 配置文档，了解清楚如何配置该 MCP。

- https://github.com/github/github-mcp-server/blob/main/docs/installation-guides/install-codex.md

### AI 客户端 MCP 配置文件的位置与状态

| 客户端      | 配置文件路径                                      | 现有状态                |
| ----------- | ------------------------------------------------- | ----------------------- |
| Claude Code | `C:/Users/pc/.claude.json`                        | 已存在，包含 mcpServers |
| Cursor      | `C:/Users/pc/.cursor/mcp.json`                    | 已存在，包含 mcpServers |
| Codex       | `C:/Users/pc/.codex/config.toml`                  | 已存在                  |
| Kiro        | `C:/Users/pc/.kiro/settings/mcp.json`             | 已存在，包含 mcpServers |
| Antigravity | `C:/Users/pc/.gemini/antigravity/mcp_config.json` | 已存在，包含 mcpServers |
| Gemini CLI  | `C:/Users/pc/.gemini/settings.json`               | 已存在，包含 mcpServers |

### 修改任务的注意事项

1. 在非常敏感的 C 盘目录下，不要修改其他多余的文件。
2. 你只被允许修改清单罗列出来的文件。不允许你修改多余的文件。
3. 你不需要再去检索查询多余的文件了，只需要针对性的处理清单提供的 MCP 配置文件。

## 022 设计一个对 nitro 官方仓库完成 pr 的计划

<!-- 已发起pr https://github.com/nitrojs/nitro/pull/4064 -->

---

我需要对 nitro 仓库完成一个 pr，用于更新文档，说明清楚在 nitro v3 版本中，获取 cloudflare worker 的环境变量应该使用 `event.req.runtime.cloudflare.env` 的方式，而不是使用 `event.context.cloudflare.env` 的方式。这是一个破坏性变更，但 nitro v3 的官方文档没有说明，过时的文档误导了我们开发。

这是一个流程很长的 pr 任务，我要求你按照以下步骤来逐步完成。先指定一个 plan 计划，再开始完成后续的 pr 内容。

### 整个 pr 流程的步骤

1. **明确仓库**： 明确清楚现在处于 `https://github.com/ruan-cat/nitro` 这个仓库内。目标被 pr 仓库是 `https://github.com/nitrojs/nitro` 。
2. **新建分支**： 在 fork 仓库内新建一个专门的 fix-doc 的分支，后续操作都在专门新建的，独立的分支内完成文档编写。
3. **阅读报告**： 阅读以下报告，明确清楚上下文。明确清楚为什么需要 pr，本次 pr 需要说明清楚文档那些地方出现缺漏和过时内容，导致使用误导。必须深刻的，认真的阅读这个报告。
   - https://raw.githubusercontent.com/ruan-cat/11comm/refs/heads/main/apps/admin/src/docs/reports/from-nitro-repo/2026-02-28-cloudflare-env-vars-analysis.md
4. **探索当前仓库**： 针对性的阅读当前仓库的文档部分。本次 pr 预期在 cloudflare 相关的地方，说明清楚 nitro v3 带来的破坏性变更。
5. **修改仓库文档**： 开始修改当前项目的文档部分。这部分作为 pr 的核心内容。我们就是向目标仓库更新文档的。
   - 去找 cloudflare 相关的部分，说明清楚获取 cloudflare worker 的环境变量应该使用 `event.req.runtime.cloudflare.env` 的方式，而不是使用 `event.context.cloudflare.env` 的方式。
   - 去找 nitro v2 迁移到 nitro v3 的部分，去找迁移教程。在迁移教程内，看情况增加，编写关于 cloudflare worker 获取环境变量的破坏性代码写法。告诉后续全部的 nitro v3 用户这个关键的破坏性变更。
   - 修改、增加 nitro 的文档时，必须使用**纯英文**，而不是中文。
   - 修改文件时，不要携带多余的编写作者。git 修改的编写作者就只有 ruan-cat 用于，没有 `Co-Authored-By: Claude Opus 4.6 <@anthropic.com>` 或者是其他的 `Co-Authored-By` 。我不希望出现
6. **编写 pr 稿**： 向目标项目 pr 时，必须要写完善的 pr 稿。
   - pr 稿的文本必须是**全英文**的。nitro 仓库是全英文的仓库，不要编写中文的 pr 稿。
   - 在 pr 稿的最上面，需要专门声明清楚，本 pr 稿并不是人类独立完成编写的，是由 AI 完成编写的。
   - 编写 pr 时，必须要说明清楚前因后果。说明清楚 nitro v3 到底是哪里提供了 `event.req.runtime.cloudflare.env` 的使用方式。
   - 提供 `https://raw.githubusercontent.com/ruan-cat/11comm/refs/heads/main/apps/admin/server/api/debug-env.get.ts` 内容，提供这款用于测试 cloudflare worker 的接口请求，说明清楚 nitro v3 接口为什么能够在 `event.req.runtime.cloudflare.env` 路径内获取到环境变量。
   - 提供 `https://01s-11.ruan-cat.com/api/debug-env` 这个可复现的，在线的，部署到 cloudflare worker 的 nitro v3 接口，进一步佐证在 `event.req.runtime.cloudflare.env` 路径内获取到环境变量。
   - 说明清楚本次 pr 只修改了部分文档，对用户使用 nitro 接口做纠偏，不涉及到任何代码修改。
7. **编写中文 pr 审核稿**： 同步地编写一份内容完全相同的，但是被翻译成中文的 pr 稿，用于给我审核。因为我看不懂英文、所以我只能审核你用中文编写的 pr 稿。
   - 请务必确保中文和英文 pr 稿的内容均完全相同，不要缺漏。
   - 编写好两份中文和英文的 pr 草稿后，生成到 reports 目录内。
8. **人工审核**： 然后要求我人工完成审核检查。人工审核后，才开始下一个步骤。
9. **发起 pr**： 用 github MCP 完成最关键的 pr 流程。不要直接 pr 到目标项目的 main 主分支，这不符合规范。应该直接 pr 到目标仓库的一个新的分支。

## 023 更新迭代本项目的部署配置文件

1. 阅读 https://vc.ruan-cat.com/migration-guide.md 这个迁移文档。
2. 我们项目的 `@ruan-cat/vercel-deploy-tool` 相关配置需要实现迁移了，需要你完成迁移。

## 024 <!-- 已完成 --> 本项目的 prettier 无法完成在 cursor 内的格式化

本项目的插件配置，已经开启 prettier 插件 `.vscode/settings.json`

本项目的 prettier 插件： `prettier.config.mjs`

我根据官方的插件教程，配置了 `prettier-plugin-lint-md` 和 `@prettier/plugin-oxc` 插件，可是无法在本项目内通过 Ctrl+S 的方式完成触发 prettier 的正确格式化，插件的报错日志如下：

```log
["INFO" - 18:38:34] Extension Name: esbenp.prettier-vscode.
["INFO" - 18:38:34] Extension Version: 12.4.0.
["INFO" - 18:38:36] Using config file at d:\code\github-desktop-store\gh.notes\prettier.config.mjs
["INFO" - 18:38:36] EditorConfig support is enabled, checking for .editorconfig files
["ERROR" - 18:38:36] Invalid prettier configuration file detected. See log for details.
["ERROR" - 18:38:36] Cannot find package '@prettier/plugin-oxc' imported from d:\code\github-desktop-store\gh.notes\prettier.config.mjs
Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@prettier/plugin-oxc' imported from d:\code\github-desktop-store\gh.notes\prettier.config.mjs
    at Object.getPackageJSONURL (node:internal/modules/package_json_reader:314:9)
    at packageResolve (node:internal/modules/esm/resolve:779:81)
    at moduleResolve (node:internal/modules/esm/resolve:865:18)
    at defaultResolve (node:internal/modules/esm/resolve:995:11)
    at nextResolve (node:internal/modules/esm/hooks:748:28)
    at resolve (data:text/javascript;base64,CglleHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZShzcGVjaWZpZXIsIGNvbnRleHQsIG5leHRSZXNvbHZlKSB7CgkJaWYgKHNwZWNpZmllciA9PT0gJ2ZzJykgewoJCQlyZXR1cm4gewoJCQkJZm9ybWF0OiAnYnVpbHRpbicsCgkJCQlzaG9ydENpcmN1aXQ6IHRydWUsCgkJCQl1cmw6ICdub2RlOm9yaWdpbmFsLWZzJwoJCQl9OwoJCX0KCgkJLy8gRGVmZXIgdG8gdGhlIG5leHQgaG9vayBpbiB0aGUgY2hhaW4sIHdoaWNoIHdvdWxkIGJlIHRoZQoJCS8vIE5vZGUuanMgZGVmYXVsdCByZXNvbHZlIGlmIHRoaXMgaXMgdGhlIGxhc3QgdXNlci1zcGVjaWZpZWQgbG9hZGVyLgoJCXJldHVybiBuZXh0UmVzb2x2ZShzcGVjaWZpZXIsIGNvbnRleHQpOwoJfQ==:13:10)
    at nextResolve (node:internal/modules/esm/hooks:748:28)
    at resolve (d:\dev-tool\cursor-ai-ide\resources\app\node_modules\import-in-the-middle\hook.js:333:26)
    at nextResolve (node:internal/modules/esm/hooks:748:28)
    at resolve (data:text/javascript;base64,CglsZXQgbG9va3VwOwoJZXhwb3J0IGNvbnN0IGluaXRpYWxpemUgPSBhc3luYyAoY29udGV4dCkgPT4gewoJCWxldCByZXF1ZXN0SWRzID0gMDsKCQljb25zdCB7IHBvcnQgfSA9IGNvbnRleHQ7CgkJY29uc3QgcGVuZGluZ1JlcXVlc3RzID0gbmV3IE1hcCgpOwoJCXBvcnQub25tZXNzYWdlID0gKGV2ZW50KSA9PiB7CgkJCWNvbnN0IHsgaWQsIHVybCwgZXJyb3IgfSA9IGV2ZW50LmRhdGE7CgkJCWNvbnN0IGNhbGxiYWNrcyA9IHBlbmRpbmdSZXF1ZXN0cy5nZXQoaWQpOwoJCQlpZiAoY2FsbGJhY2tzKSB7CgkJCQlwZW5kaW5nUmVxdWVzdHMuZGVsZXRlKGlkKTsKCQkJCWlmIChlcnJvcikgewoJCQkJCWNhbGxiYWNrcy5yZWplY3QobmV3IEVycm9yKGVycm9yKSk7CgkJCQl9IGVsc2UgewoJCQkJCWNhbGxiYWNrcy5yZXNvbHZlKHVybCk7CgkJCQl9CgkJCX0KCQl9OwoJCWxvb2t1cCA9IHVybCA9PiB7CgkJCWNvbnN0IG15SWQgPSByZXF1ZXN0SWRzKys7CgkJCXJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7CgkJCQlwZW5kaW5nUmVxdWVzdHMuc2V0KG15SWQsIHsgcmVzb2x2ZSwgcmVqZWN0IH0pOwoJCQkJcG9ydC5wb3N0TWVzc2FnZSh7IGlkOiBteUlkLCB1cmwsIH0pOwoJCQl9KTsKCQl9OwoJfTsKCWV4cG9ydCBjb25zdCByZXNvbHZlID0gYXN5bmMgKHNwZWNpZmllciwgY29udGV4dCwgbmV4dFJlc29sdmUpID0+IHsKCQlpZiAoc3BlY2lmaWVyICE9PSAndnNjb2RlJyB8fCAhY29udGV4dC5wYXJlbnRVUkwpIHsKCQkJcmV0dXJuIG5leHRSZXNvbHZlKHNwZWNpZmllciwgY29udGV4dCk7CgkJfQoJCWNvbnN0IG90aGVyVXJsID0gYXdhaXQgbG9va3VwKGNvbnRleHQucGFyZW50VVJMKTsKCQlyZXR1cm4gewoJCQl1cmw6IG90aGVyVXJsLAoJCQlzaG9ydENpcmN1aXQ6IHRydWUsCgkJfTsKCX07:29:11)
```

在 prettier 的格式化流内，可以识别 `@prettier/plugin-oxc` 和 `prettier-plugin-lint-md` 这两款插件。以 cli 命令运行 prettier 这款包时，是可以运行并识别这两个插件的。现在的主要问题集中在运行在 vscode/cursor 端的 prettier 插件，无法识别 `@prettier/plugin-oxc` 和 `prettier-plugin-lint-md` 这两款插件。

我的 prettier 包和 IDE 编辑器端的 prettier 插件，都是安装的最新版。

### 001 对配置有疑惑

我对配置 `prettier.config.mjs` 的写法有疑惑，我是按照 https://github.com/prettier/prettier/tree/main/packages/plugin-oxc 这个教程来完成配置的，难道 `@prettier/plugin-oxc` 不应该使用 overrides 来实现配置么？

## 025 <!-- 已完成 --> 结合现在的记忆，对 `.npmrc` 使用 `public-hoist-pattern` 配置解决两款问题的情况，编写掘金风格文章

请你在 `docs\ruan-cat-notes\docs\posts\2026-3-17-use-public-hoist-pattern-in-npmrc\index.md` 以 `.npmrc` 使用 `public-hoist-pattern` 配置解决两款依赖丢失与依赖提升的问题，为引子，编写掘金风格的博客文章。

yaml 配置头信息模仿 `docs\ruan-cat-notes\docs\tsx\tsx-cli-module-resolution-trap.md`

文章的结构模仿 `docs\ruan-cat-notes\docs\posts` 目录下的多款文章。务必确保提供 desc 和摘要部分。其中，在 markdown 顶部的 yaml 块的 desc 内，其总结说明的摘要文本，其字符串不应该超过 100 字。

## 026 <!-- 已完成 --> 新建 `.claude\skills\write-juejin-posts` 掘金文章编写技能

在 `.claude\skills\write-juejin-posts` 目录内，新增一款专门用来编写掘金风格 markdown 文档的技能。便于约束掘金发文时的 markdown 编写与行文规范：

参考格式：

- `docs\ruan-cat-notes\docs\posts\2026-3-17-use-public-hoist-pattern-in-npmrc\index.md`
- `docs\ruan-cat-notes\docs\tsx\tsx-cli-module-resolution-trap.md`
- `docs\ruan-cat-notes\docs\posts` 目录下的多款文章
- `docs\ruan-cat-notes\docs` 目录内其他包含有 `juejin` yaml 配置的 markdown 文档。

### 刚刚初始化新建的 markdown 掘金文章，不允许填写任何 juejin 字段

1. 由 `write-juejin-posts` 技能初始化的 markdown 文档，其顶部的 juejin 字段应该使用以下固定格式来初始化。
2. 在使用 `write-juejin-posts` 技能经手其他的 markdown 文档时，除了初始化一个全新的 markdown 文档以外，其他情况下都不允许去修改 juejin 字段。

```markdown
---
juejin: TODO 编写完内容就可以直接发文
---
```

### 顶部 yaml 的 desc 样有严格的字符串长度限制

在 markdown 顶部的 yaml 块的 desc 内，其总结说明的摘要文本，其字符串不应该超过 100 字。包括中间的空格说明。为了增加信息密度，在 yaml 的 desc 编写摘要时，应该避免增加空格。

### 增加固定的摘要说明

其固定格式模板如下：

```markdown
> **摘要**：
>
> 具体的摘要文本不必严格遵循 yaml 的 desc 的 100 字限制，和移除空格增加文本密度的限制。
```

### 由 `write-juejin-posts` 技能参与的文章加入固定的说明文本

```markdown
> **AI 协助编写的博客文章**：
>
> 这篇文章有参与 AI 协助的。使用了 AI 润色文章。
```

## 027 <!-- 在其他地方实现了具体的接入 --> 探索 `LouisMazel/relizy` 和 `hywax/changelogen-monorepo` ，试着找到一个合适的发版版本号的方案

对对对，就是这款 https://github.com/LouisMazel/relizy

不过我很疑惑。这个仓库和 https://github.com/hywax/changelogen-monorepo 之间有什么异同和差异？我需要你从这几个方向去全面的评判分析：

1. 能不能识别 changelog.config.ts 和 changelogithub.config.ts 提供的配置文件？
2. 是整个 monorepo 都共用同一个版本号，一同升级？还是每一个版本号都可以独立看情况升级？
3. 是否一定要 github 仓库的项目，存储到其他托管平台的项目能继续在本地内使用这两款工具么？

### 001

我需要做到以下几个维度：

- version bump 本地版本管理
- changelog 日志的生成
- git tag 的生成以及推送到远端仓库
- npm publish（暂时不考虑，包都是私有包）

我重点使用 Relizy 提供的 `versionMode: 'selective'` 模式。

- https://raw.githubusercontent.com/ruan-cat/11comm/refs/heads/main/changelogithub.config.ts
- https://raw.githubusercontent.com/ruan-cat/11comm/refs/heads/main/changelog.config.ts

## 028 <!-- 已完成 --> 批量 pr 自己的仓库，实现 `watchPaths` 的配置

使用技能，全面检查对应的仓库，是否都存在有意义的 `vercel-deploy-tool.config.ts` 配置文件？

如果不存在 `vercel-deploy-tool.config.ts` 部署配置，那么就按照 `migration-guide` 迁移指导，完成对项目的改造迁移。

- https://vc.ruan-cat.com/migration-guide.md

如果存在配置，那么就配置监听路径 `watchPaths`，实现精准的监听配置。

- https://vc.ruan-cat.com/selective-deploy.md

整个过程以 pr 来实现。

## 029 <!-- 已完成， 不继续探究了，差不多得了 --> AI 协作开发推荐的 UI 视觉能力调整的工具

我在使用 claude code/codex 等 AI agent 开发工具，完成 vue+typescript+vite 的前端/全栈开发，在做前端开发的时候，我经常遇到 UI 设计不合适，设计原型不美观，联调纠偏 UI 设计不精准的情况。请问有那些 skills 和 MCP，或者是什么 AI 工具来解决我的三个痛点问题呢？

1. 默认给的 UI 设计不美观。
2. 设计的产品原型不美观。
3. 纠偏联调 UI 设计时沟通困难，指向性不明确，AI 无法精准实现样式修改。

请问 https://github.com/nexu-io/open-design 这个项目能解决我的痛点问题么？

---

1. 缺少审美与设计约束：AI 不知道应该设计成什么风格。
2. 缺少可迭代的视觉原型载体：只有代码，没有真正的设计过程。
3. 缺少可定位、可测量、可验证的反馈闭环：你说“这里不好看”，AI 不知道“这里”是哪一个 DOM、应改多少、改完如何验收。

- Open Design / Figma / Pencil 负责设计
- 21st Toolbar 或 Jam 负责指向性反馈
- Playwright + Chrome DevTools 负责验证。

## 030 <!-- 已询问 内容很繁琐，很怀疑单纯的Open Design本身就可以完成提取了，具体提取方式自己没必要深入学习，过于细致了 --> 如何提取设计元素？

我有一个初稿就很美观的，视觉效果很统一清晰的 vue+typescript+vite 大屏前端项目。可是在持续的维护迭代时，AI 的设计能力逐步出现跑偏和降级的情况。因为我的项目缺少了严格的视觉规范约束文档。

1. 我应该怎么在项目根目录内，建立一个严格的 design.md UI 设计能力的约束文档？我应该用 design.md 来约束什么行为？
2. 我应该怎么让 design.md 在设计到 UI 设计的时候被严格遵循使用？在通用的 CLAUDE.md/AGENTS.md AI 记忆文档内，怎么做索引说明？
3. 提取，建立，维护视觉规范的常见 skills 有那些？我在项目该怎么使用他们？

## 031 <!-- 已询问 AI的回答过于复杂，过度工程化了。我不相信用大量的截图来作为视觉参考基线的方案。 --> 如何建立一个合适的本地视觉验证的工件目录？

如何建立一个合适的本地视觉验证的工件目录？比如这样的一个本地 design 的设计目录：

```txt
design/
├─ references/
│  ├─ dashboard-desktop-1440x900.png
│  ├─ dashboard-mobile-390x844.png
│  ├─ login-desktop-1440x900.png
│  └─ login-mobile-390x844.png
├─ specs/
│  ├─ dashboard.json
│  └─ login.json
└─ README.md
```

我怎么让生成 UI 和原型设计的 AI 工具，去生成合适的 UI 设计产物，并且去搭配 playwright-cli 和 Playwright MCP 完成本地 vite+vue 前端项目的开发时视觉联调和 UI 修改？为 AI agent 建立合适的自主联调工作流？

## 032 <!-- 已询问 同样的，AI给的方案几乎就是一整套skills了，太长了。还设计了一套定位vue组件的标记 太复杂了 --> 如何在生成项目原型与 UI 设计时，确保生成的格式是 AI 可读的验收格式？怎么设置这样的 AI agent 可阅读的高效迭代格式？

---

有价值的回答是引入 DTCG 格式。

---

推荐的 Agent 自主迭代顺序

```txt
读取视觉合同
    ↓
验证视觉合同 Schema
    ↓
读取 approved reference
    ↓
加载固定 Fixture
    ↓
打开固定 Viewport
    ↓
获取 ARIA Snapshot + before.png
    ↓
运行硬断言
    ↓
将失败定位到 data-ui 区域
    ↓
读取该区域对应组件和 Token
    ↓
执行最小修改
    ↓
区域截图验证
    ↓
整页截图验证
    ↓
输出 result.json
    ↓
全部通过才结束
```

## 033 <!-- 已询问 --> 大写的 DESIGN.md 文件命名，现在已经成为了那些 AI 工具或 skills 的共有识别规范？claude code/codex/cursor 和 Open Design 目前都默认能识别大写的 DESIGN.md 文件命名么？换成小写的 design.md 可以么？

---

已确认，就是要写成固定的大写文件命名风格。

## 034 <!-- 已放弃，目前不打算继续深究 design 的token设计体系了，没必要，太累了 --> 设计 Token 推荐使用 DTCG 格式，DTCG 格式是什么？在设计 token 领域内是什么？我该怎么在 vite+typescript 的前端/全栈项目内使用呢？

## 035 <!-- 已完成 --> 删除本机关于 `lark-*` 系列的技能，我不需要飞书系列的全局技能

1. 用 `skills list -g -a claude-code -a codex -a cursor -a antigravity -a trae -a qoder` 获取到本机全局的 skills，删除掉飞书系列的 skills，我后续不太有机会再继续使用飞书文档的能力了，故不需要这些全局 skills 占用具体本地 agent 工具的上下文窗口。
2. 然后用 memorix 记录清楚，以后我不怎么用飞书的技能了。

## 036 <!-- 正在QoderWork内做 已完成 --> 全面执行 `memorix setup --agent claude --global` 相关的初始化命令

我要求你全面的执行相关的更新命令，全面覆盖，重写，设置相关的配置文件。

运行命令如下：

```bash
memorix setup --agent claude --global
memorix setup --agent codex --global
memorix setup --agent cursor --global
memorix setup --agent antigravity --global
memorix setup --agent trae --global
memorix setup --agent qoder --global
```

但是在你运行命令之前，我需要你先给我检查清楚，被修改的文件在执行全局修改命令前后的变化。修改前文件是如何的？修改后全局对应的 agent 工具的 MCP 配置文件又是如何的？以及新增了那些全局 skills 和 hooks？

我需要清楚这些命令修改了那些文件，后果如何。我心里要有个底。先给我设计一个跟踪方案，再去开始执行。

### 你的参考资料

- memorix 仓库： https://github.com/AVIDS2/memorix

有效 MCP 配置文件位置参考

- codex
  - `C:\Users\pc\.codex\config.toml`
  - `C:\Users\pc\.codex\config-2026-6-13-bg.toml`
- claude code
  - `C:\Users\pc\.claude.json`
- cursor
  - `C:\Users\pc\.cursor\mcp.json`
- WorkBuddy
  - `C:\Users\pc\.workbuddy\mcp.json`
  - `C:\Users\pc\.workbuddy\.mcp.json`
- zcode
  - `C:\Users\pc\.zcode\cli\config.json`
- vscode
  - `F:\store\vscode\user-data\User\mcp.json`
- qoder
  - `C:\Users\pc\AppData\Roaming\Qoder\SharedClientCache\mcp.json`
- kiro
  - `C:\Users\pc\.kiro\settings\mcp.json`

## 037 <!-- 已过时，不作处理 --> 重新设置本机全部 agent 工具的全局 memorix MCP 配置

在 `C:\Users\pc\.memorix` 内，新建一个专门的文件，叫做 `memorix-serve.cmd` ，内部注释用中文说明清楚，说明这个是用来给本机全部能使用 memorix MCP 的 AI agent 客户端的启动脚本。

1. 首先你去 codex 和 WorkBuddy 内，看清楚 `memorix-serve.cmd` 启动脚本的核心代码
2. 新建这个核心代码。
3. 在 claude code/codex/cursor WorkBuddy QoderWork 或者是本机其他已经配置 memorix 的配置文件内，使用 来自 `C:\Users\pc\.memorix` 的 `memorix-serve.cmd` 来启动 memorix。
4. 根据不同客户端的存储格式，配置文件，配置目标等差异，设计合适的导入路径写法。
5. 最后删除掉 WorkBuddy 和 codex 已经写好的 `memorix-serve.cmd` ，避免出现冗余配置。

### 注意事项

1. 你需要先调研清楚那些本机的客户端需要增加，修改，覆写 memorix MCP 配置。
2. 然后经过我审核后，再开始完成配置改写。

可以参考的配置写法如下：

```txt
@ECHO OFF
SETLOCAL EnableExtensions

:: 在这里编写你的注释
SET "NODE_OPTIONS="
SET "PATH=D:\store\nvm-desktop\22.14.0;%PATH%"

memorix serve --mode team
```

### 本机有效 MCP 配置文件位置参考

- codex
  - `C:\Users\pc\.codex\config.toml`
  - `C:\Users\pc\.codex\config-2026-6-13-bg.toml`
- claude code
  - `C:\Users\pc\.claude.json`
- cursor
  - `C:\Users\pc\.cursor\mcp.json`
- WorkBuddy
  - `C:\Users\pc\.workbuddy\mcp.json`
  - `C:\Users\pc\.workbuddy\.mcp.json`
- zcode
  - `C:\Users\pc\.zcode\cli\config.json`
- vscode
  - `F:\store\vscode\user-data\User\mcp.json`
- qoder
  - `C:\Users\pc\AppData\Roaming\Qoder\SharedClientCache\mcp.json`
- kiro
  - `C:\Users\pc\.kiro\settings\mcp.json`

## 038 <!-- 在Kimi Work内执行 已完成 --> 为 Kimi Work 新建基于全局 `C:\Users\pc\.agents` 目录的软链接

在 `C:\Users\pc\AppData\Roaming\kimi-desktop\daimon-share\daimon\skills` 目录内，新建全局 skills 技能的软链接。
