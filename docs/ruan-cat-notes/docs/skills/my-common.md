---
writingStyle: antfu/skills-pack README
writingStyleRaw: https://raw.githubusercontent.com/antfu/skills-pack/main/README.md
writingStyleNote: 本页行文风格对齐 https://github.com/antfu/skills-pack 的 README。未来维护本页的 agent 必须先打开 writingStyleRaw 指向的 raw README.md，再改本页。
---

# 我常用的技能

我日常要全局安装的 [agent skills](https://agentskills.io)。

每条 `skills add` 都已经收窄过：要么点名，要么用 tree URL 锁住一个目录。下面先放可以整段复制的命令，再按同一顺序写清每条命令装了哪些技能、为什么不能把范围改宽。

用 [`skills` CLI](https://github.com/vercel-labs/skills) 安装。技能站点、规范链接和更早的安装草稿在 [技能索引](./index.md)。

## 1. 安装

每条命令末尾都是 `-g -y -a claude-code -a codex`：装到用户全局，不询问，只写入 Claude Code 和 Codex。

|           参数            |                          含义                           |
| :-----------------------: | :-----------------------------------------------------: |
|           `-g`            |              装到用户全局，不写进当前仓库               |
|           `-y`            |                        跳过确认                         |
| `-a claude-code -a codex` |                   只写入这两个客户端                    |
|           `-s`            |   只装后面点名的技能。同一个仓库里没点名的，不要补装    |
|       `--skill '*'`       | 只装这条 URL 所指目录里的全部技能，不扩大到仓库其他目录 |

两条硬约束：

1. 不要把 tree URL 换成 `owner/repo`。一换，安装范围就变成整个仓库。
2. 第 3 节列出的技能，不要加进命令。

注释只用来分节，不增加、不减少技能。

```bash
# 2.1 自研开发
skills add https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/dev-skills/skills --skill '*' -g -y -a claude-code -a codex

# 2.2 自研通用
skills add https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/common-tools/skills --skill '*' -g -y -a claude-code -a codex

# 2.3 调度
skills add tanweai/pua -s pua p7 -g -y -a claude-code -a codex

# 2.4 界面方向与技能编写
skills add anthropics/skills -s frontend-design skill-creator -g -y -a claude-code -a codex

# 2.5 浏览器自动化
skills add https://github.com/vercel-labs/agent-browser/tree/main/skills/agent-browser --skill '*' -g -y -a claude-code -a codex

# 2.6 查找技能
skills add https://github.com/vercel-labs/skills/tree/main/skills/find-skills --skill '*' -g -y -a claude-code -a codex

# 2.7 界面审查
skills add vercel-labs/agent-skills -s web-design-guidelines -g -y -a claude-code -a codex

# 2.8 界面生成
skills add carmahhawwari/ui-design-brain --skill '*' -g -y -a claude-code -a codex

# 2.9 简短说话
skills add https://github.com/JuliusBrussee/caveman/tree/main/skills/caveman --skill '*' -g -y -a claude-code -a codex

# 2.10 动效与界面手感
skills add emilkowalski/skills -s emil-design-eng animate animation-performance animation-vocabulary break-ui improve-animations apple-design -g -y -a claude-code -a codex

# 2.11 浏览器调试与上下文
skills add addyosmani/agent-skills -s browser-testing-with-devtools context-engineering -g -y -a claude-code -a codex

# 2.12 架构图
skills add tt-a1i/archify -s archify -g -y -a claude-code -a codex

# 2.13 先给下一步
skills add https://github.com/ayghri/i-have-adhd/tree/main/skills --skill i-have-adhd -g -y -a claude-code -a codex

# 2.14 创建 GitHub PR
skills add antfu/skills --skill antfu-create-pr -g -y -a claude-code -a codex
```

## 2. 技能

表的三列固定：

|   列   |                         读法                         |
| :----: | :--------------------------------------------------: |
|  技能  |           安装名。链到该技能的 `SKILL.md`            |
| 做什么 | 这一份技能负责的事。触发词以仓库里的 `SKILL.md` 为准 |
|  来源  |             上面那条命令指向的仓库或目录             |

整目录安装的表按技能 id 字母序。点名安装的表按命令里的名字顺序。单元格里只写名字，完整地址集中在文末。

### 2.1. 自研开发

装 `dev` 分支上 `ai-plugins/dev-skills/skills` 这一层的全部技能。tree URL 不到 monorepo 的其他目录。

```bash
skills add https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/dev-skills/skills --skill '*' -g -y -a claude-code -a codex
```

|                 技能                 |                                               做什么                                                |     来源     |
| :----------------------------------: | :-------------------------------------------------------------------------------------------------: | :----------: |
|      [init-pure-admin-iconify]       |           给 Vite + Vue 3 接上 pure-admin 风格的 Iconify，离线和在线都走 `useRenderIcon`            | [dev-skills] |
| [init-release-base-relizy-and-bumpp] |                            给 pnpm monorepo 从零接上 relizy + bumpp 发版                            | [dev-skills] |
|       [init-shadcn-docs-nuxt]        |                            初始化或重修基于 `shadcn-docs-nuxt` 的文档站                             | [dev-skills] |
|       [nitro-api-development]        |                        用 Nitro v3 和 H3 写服务端 API，包括 CRUD 和 Drizzle                         | [dev-skills] |
|         [use-agent-browser]          | 规定本机怎么用 agent-browser 打开页面、点击、截图和排障。CLI 技能是 `agent-browser`，不要并成同一个 | [dev-skills] |
|            [use-openspec]            |       补充 OpenSpec 的中文写法和文件级任务。创建 proposal、执行 apply、归档仍走官方 openspec        | [dev-skills] |
|   [use-vercel-deploy-in-monorepo]    |                       把 pnpm monorepo 或独立仓库部署到一个或多个 Vercel 项目                       | [dev-skills] |

### 2.2. 自研通用

装 `dev` 分支上 `ai-plugins/common-tools/skills` 这一层的全部技能。

```bash
skills add https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/common-tools/skills --skill '*' -g -y -a claude-code -a codex
```

|                技能                 |                                          做什么                                          |      来源      |
| :---------------------------------: | :--------------------------------------------------------------------------------------: | :------------: |
|            [add-favicon]            |                     给文档站或前端站点补 `favicon.svg`，并写进 head                      | [common-tools] |
| [cleanup-agent-team-node-processes] |             清理这次 Windows agent team 会话留下、且能归到本次运行的残留进程             | [common-tools] |
|           [do-long-task]            |         执行、续跑或交接同一目录里带 `spec.md`、`plan.md`、`handoff.md` 的任务包         | [common-tools] |
|            [git-commit]             |           按 Conventional Commits 整理并提交。用户说破坏性变更时，用感叹号格式           | [common-tools] |
|            [init-ai-md]             |                 以 `AGENTS.md` 为唯一事实来源，初始化或迁移 AI 记忆文件                  | [common-tools] |
|    [init-linux-cloud-agent-env]     |            在云端 Linux 上安装 MCP、gh、vercel cli，并按 GitHub PR 执行云任务            | [common-tools] |
|      [init-prettier-git-hooks]      |                把 Prettier、lint-staged、simple-git-hooks 和 LF 行尾配齐                 | [common-tools] |
|            [init-vscode]            |                        初始化 `.vscode`，并把 `files.eol` 收成 LF                        | [common-tools] |
|            [install-mcp]            |                     盘点并批量安装 MCP，处理 JSON、TOML、合并和备份                      | [common-tools] |
|          [install-skills]           |                 安装、卸载、盘点 skills，并处理全局技能目录被第三方污染                  | [common-tools] |
|          [pr-ruancat-repo]          |            批量改已经克隆的 ruan-cat 仓库。默认只在当前分支本地提交，不开 PR             | [common-tools] |
|            [rebase2main]            |                      把开发分支 rebase 到 main，推送后再切回原分支                       | [common-tools] |
|        [release-ai-plugins]         |   发布或升级 common-tools、dev-skills、low-frequency-skill，并核对 manifest 和更新日志   | [common-tools] |
|  [sync-local-global-agents-skills]  |   全局装完后，把 `~/.agents/skills` 同步到其他本地客户端。它不是 `skills add` 的替代品   | [common-tools] |
|         [use-cloud-harness]         |                 跑 deepseek-harness 的自动任务，以及 PR 与 Release 谓词                  | [common-tools] |
|          [use-cloud-task]           |  在云端面板手开长任务：会话改成 `ct-` 开头，用 worktree 隔离，开 PR 后删掉这份 worktree  | [common-tools] |
|            [use-memorix]            |              在日常开发里使用 Memorix：读写记忆、恢复会话、做交接和健康检查              | [common-tools] |
|            [use-mermaid]            |                        按问题选一种 Mermaid 图，先出图，再写细节                         | [common-tools] |
|          [use-other-model]          |                             把任务交给另一个模型或独立审查者                             | [common-tools] |
|             [use-pnpm]              | 处理 pnpm workspace、从 npm / npx / yarn 换到 pnpm，以及 pnpm 12 和 Windows 上的安装故障 | [common-tools] |

### 2.3. 调度

只装 `pua` 和 `p7`。

使用上分开：`pua` 按需贴上，不默认全量开启。`p7` 只给一个主代理独自做完的任务，蜂群协作不用。

```bash
skills add tanweai/pua -s pua p7 -g -y -a claude-code -a codex
```

| 技能  |                            做什么                            |     来源      |
| :---: | :----------------------------------------------------------: | :-----------: |
| [pua] | 任务空转、反复失败或空口说完成时，用证据和验收把代理拉回交付 | [tanweai/pua] |
| [p7]  |         先写方案和影响分析，再改代码，最后做三问自审         | [tanweai/pua] |

### 2.4. 界面方向与技能编写

这一条同时装两个技能，不要拆成两条之后丢掉其中一个。

```bash
skills add anthropics/skills -s frontend-design skill-creator -g -y -a claude-code -a codex
```

|       技能        |                         做什么                         |        来源         |
| :---------------: | :----------------------------------------------------: | :-----------------: |
| [frontend-design] | 做新界面或重做已有界面时确定视觉方向和字体，避开模板感 | [anthropics/skills] |
|  [skill-creator]  |               新建、修改或评估一个 skill               | [anthropics/skills] |

### 2.5. 浏览器自动化

URL 停在 `skills/agent-browser`。不要改成仓库根。原备注要避开的是 `skill-data/` 下的数据技能。

这是 CLI 技能。本仓库的使用规范是 `use-agent-browser`，两份都装，不要并成一个。

```bash
skills add https://github.com/vercel-labs/agent-browser/tree/main/skills/agent-browser --skill '*' -g -y -a claude-code -a codex
```

|      技能       |                 做什么                 |            来源             |
| :-------------: | :------------------------------------: | :-------------------------: |
| [agent-browser] | 让代理打开网页、填表、点击、截图和取数 | [vercel-labs/agent-browser] |

### 2.6. 查找技能

URL 停在 `skills/find-skills`。不要改成仓库根。原备注要避开的是 `.factory/` 下的工作流技能。

```bash
skills add https://github.com/vercel-labs/skills/tree/main/skills/find-skills --skill '*' -g -y -a claude-code -a codex
```

|     技能      |                    做什么                    |         来源         |
| :-----------: | :------------------------------------------: | :------------------: |
| [find-skills] | 用户问有没有技能能做某件事时，负责查找和安装 | [vercel-labs/skills] |

### 2.7. 界面审查

仓库里还有其他技能。这里只点名一个。

```bash
skills add vercel-labs/agent-skills -s web-design-guidelines -g -y -a claude-code -a codex
```

|          技能           |                  做什么                  |            来源            |
| :---------------------: | :--------------------------------------: | :------------------------: |
| [web-design-guidelines] | 按 Web Interface Guidelines 审查界面代码 | [vercel-labs/agent-skills] |

### 2.8. 界面生成

这个仓库根上就是一份 `SKILL.md`，所以 `--skill '*'` 不会带进别的技能。

```bash
skills add carmahhawwari/ui-design-brain --skill '*' -g -y -a claude-code -a codex
```

|       技能        |                       做什么                       |              来源               |
| :---------------: | :------------------------------------------------: | :-----------------------------: |
| [ui-design-brain] | 按已记录的真实组件模式生成页面、仪表盘、表单和导航 | [carmahhawwari/ui-design-brain] |

### 2.9. 简短说话

URL 停在 `skills/caveman`。不要改成仓库根，否则会把同级的 `caveman-*` 和其他技能一起装进来。

```bash
skills add https://github.com/JuliusBrussee/caveman/tree/main/skills/caveman --skill '*' -g -y -a claude-code -a codex
```

|   技能    |                      做什么                      |          来源           |
| :-------: | :----------------------------------------------: | :---------------------: |
| [caveman] | 用很短的句子先给答案，技术事实保留，直到用户叫停 | [JuliusBrussee/caveman] |

### 2.10. 动效与界面手感

仓库里还有很多技能。命令只点了下面 7 个，不要改成整仓安装。

```bash
skills add emilkowalski/skills -s emil-design-eng animate animation-performance animation-vocabulary break-ui improve-animations apple-design -g -y -a claude-code -a codex
```

|          技能           |                         做什么                         |         来源          |
| :---------------------: | :----------------------------------------------------: | :-------------------: |
|    [emil-design-eng]    |         打磨组件的按压、悬停、弹出层和动效细节         | [emilkowalski/skills] |
|        [animate]        | 从零做动画，按顺序决定要不要动、目的、属性、曲线和时长 | [emilkowalski/skills] |
| [animation-performance] |           把动画留在帧预算内，并追查掉帧原因           | [emilkowalski/skills] |
| [animation-vocabulary]  |             把口头的动效描述翻译成准确术语             | [emilkowalski/skills] |
|       [break-ui]        |   用超长名字、空列表、极端数字这类数据去压测一块界面   | [emilkowalski/skills] |
|  [improve-animations]   |       只读审查动画，产出给其他代理执行的修改计划       | [emilkowalski/skills] |
|     [apple-design]      |         把苹果的手势、弹簧动效和层次用到网页上         | [emilkowalski/skills] |

### 2.11. 浏览器调试与上下文

一条命令装两个技能。仓库里其余技能不要补。

```bash
skills add addyosmani/agent-skills -s browser-testing-with-devtools context-engineering -g -y -a claude-code -a codex
```

|              技能               |                                          做什么                                           |           来源            |
| :-----------------------------: | :---------------------------------------------------------------------------------------: | :-----------------------: |
| [browser-testing-with-devtools] | 通过 Chrome DevTools MCP 在真实浏览器里查 DOM、控制台、网络和画面。用之前要先配好这个 MCP | [addyosmani/agent-skills] |
|      [context-engineering]      |                整理代理上下文。新会话、输出变差、切换任务或改规则文件时用                 | [addyosmani/agent-skills] |

### 2.12. 架构图

仓库里有 6 个技能，这里只点名 `archify`。另外 5 个见第 3 节。

`SKILL.md` 在仓库的 `archify/` 目录，不在 `skills/` 目录。

```bash
skills add tt-a1i/archify -s archify -g -y -a claude-code -a codex
```

|   技能    |                           做什么                           |       来源       |
| :-------: | :--------------------------------------------------------: | :--------------: |
| [archify] | 把架构、流程、时序、状态和数据关系做成可单独打开的 HTML 图 | [tt-a1i/archify] |

### 2.13. 先给下一步

URL 停在 `skills/`，并点名 `i-have-adhd`。不要改成仓库根，也不要把 `--skill` 改成 `*`。仓库根是插件包；这个目录以后再加技能时，`*` 会把它们一起装上。

```bash
skills add https://github.com/ayghri/i-have-adhd/tree/main/skills --skill i-have-adhd -g -y -a claude-code -a codex
```

|     技能      |                     做什么                     |         来源         |
| :-----------: | :--------------------------------------------: | :------------------: |
| [i-have-adhd] | 先给下一步，多步工作编号，每轮重述进度，不岔开 | [ayghri/i-have-adhd] |

### 2.14. 创建 GitHub PR

只装 `antfu-create-pr`。把技能名换成 `*` 会装上 `antfu/skills` 里的所有技能。

```bash
skills add antfu/skills --skill antfu-create-pr -g -y -a claude-code -a codex
```

|       技能        |                                   做什么                                   |      来源      |
| :---------------: | :------------------------------------------------------------------------: | :------------: |
| [antfu-create-pr] | 从当前分支创建 GitHub PR，写清改动和验证结果。界面有变化时附上前后对比截图 | [antfu/skills] |

## 3. 明确不装

下面这些是原安装备注里点名排除的。再加上第 1 节的总规则：`-s` 没点到的同仓库技能，不要自行补上。

|                                        不装                                         |                                       原因                                        |
| :---------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------: |
|                                     `p9`、`p10`                                     |                  只在单独的「这一轮只调度、不改代码」会话里考虑                   |
|                    `shot`、`pua-loop`、`pua-en`、`pua-ja`、`pro`                    |                loop 和团队回收依赖 Claude Code 钩子，不进日常蜂群                 |
|                                       `again`                                       |  在上游 `commands/` 里，不是 `skills add` 能装的技能。换路径已经包含在 `pua` 里   |
|                             `skill-data/` 下的数据技能                              | 和 `agent-browser` 同仓库。安装 URL 停在 `skills/agent-browser`，就是为了不装它们 |
|                             `.factory/` 下的工作流技能                              |   和 `find-skills` 同仓库。安装 URL 停在 `skills/find-skills`，就是为了不装它们   |
|                            `caveman-*` 以及其他兄弟技能                             |                           只装 `skills/caveman` 这一层                            |
| `archify-pr`、`archify-review`、`archify-tuning`、`simplify-codebase`、`test-value` |                     和 `archify` 同仓库。6 个里只装 `archify`                     |

<!-- 下面是表格用的参考链接。页面不重复渲染。技能名指向 SKILL.md，来源名指向仓库或目录。 -->

[init-pure-admin-iconify]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/init-pure-admin-iconify/SKILL.md
[dev-skills]: https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/dev-skills/skills
[init-release-base-relizy-and-bumpp]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/init-release-base-relizy-and-bumpp/SKILL.md
[init-shadcn-docs-nuxt]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/init-shadcn-docs-nuxt/SKILL.md
[nitro-api-development]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/nitro-api-development/SKILL.md
[use-agent-browser]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/use-agent-browser/SKILL.md
[use-openspec]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/use-openspec/SKILL.md
[use-vercel-deploy-in-monorepo]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/dev-skills/skills/use-vercel-deploy-in-monorepo/SKILL.md
[add-favicon]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/add-favicon/SKILL.md
[common-tools]: https://github.com/ruan-cat/monorepo/tree/dev/ai-plugins/common-tools/skills
[cleanup-agent-team-node-processes]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/cleanup-agent-team-node-processes/SKILL.md
[do-long-task]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/do-long-task/SKILL.md
[git-commit]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/git-commit/SKILL.md
[init-ai-md]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/init-ai-md/SKILL.md
[init-linux-cloud-agent-env]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/init-linux-cloud-agent-env/SKILL.md
[init-prettier-git-hooks]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/init-prettier-git-hooks/SKILL.md
[init-vscode]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/init-vscode/SKILL.md
[install-mcp]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/install-mcp/SKILL.md
[install-skills]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/install-skills/SKILL.md
[pr-ruancat-repo]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/pr-ruancat-repo/SKILL.md
[rebase2main]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/rebase2main/SKILL.md
[release-ai-plugins]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/release-ai-plugins/SKILL.md
[sync-local-global-agents-skills]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/sync-local-global-agents-skills/SKILL.md
[use-cloud-harness]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-cloud-harness/SKILL.md
[use-cloud-task]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-cloud-task/SKILL.md
[use-memorix]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-memorix/SKILL.md
[use-mermaid]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-mermaid/SKILL.md
[use-other-model]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-other-model/SKILL.md
[use-pnpm]: https://github.com/ruan-cat/monorepo/blob/dev/ai-plugins/common-tools/skills/use-pnpm/SKILL.md
[pua]: https://github.com/tanweai/pua/blob/HEAD/skills/pua/SKILL.md
[tanweai/pua]: https://github.com/tanweai/pua
[p7]: https://github.com/tanweai/pua/blob/HEAD/skills/p7/SKILL.md
[frontend-design]: https://github.com/anthropics/skills/blob/HEAD/skills/frontend-design/SKILL.md
[anthropics/skills]: https://github.com/anthropics/skills
[skill-creator]: https://github.com/anthropics/skills/blob/HEAD/skills/skill-creator/SKILL.md
[agent-browser]: https://github.com/vercel-labs/agent-browser/blob/HEAD/skills/agent-browser/SKILL.md
[vercel-labs/agent-browser]: https://github.com/vercel-labs/agent-browser
[find-skills]: https://github.com/vercel-labs/skills/blob/HEAD/skills/find-skills/SKILL.md
[vercel-labs/skills]: https://github.com/vercel-labs/skills
[web-design-guidelines]: https://github.com/vercel-labs/agent-skills/blob/HEAD/skills/web-design-guidelines/SKILL.md
[vercel-labs/agent-skills]: https://github.com/vercel-labs/agent-skills
[ui-design-brain]: https://github.com/carmahhawwari/ui-design-brain/blob/HEAD/SKILL.md
[carmahhawwari/ui-design-brain]: https://github.com/carmahhawwari/ui-design-brain
[caveman]: https://github.com/JuliusBrussee/caveman/blob/HEAD/skills/caveman/SKILL.md
[JuliusBrussee/caveman]: https://github.com/JuliusBrussee/caveman
[emil-design-eng]: https://github.com/emilkowalski/skills/blob/HEAD/skills/emil-design-eng/SKILL.md
[emilkowalski/skills]: https://github.com/emilkowalski/skills
[animate]: https://github.com/emilkowalski/skills/blob/HEAD/skills/animate/SKILL.md
[animation-performance]: https://github.com/emilkowalski/skills/blob/HEAD/skills/animation-performance/SKILL.md
[animation-vocabulary]: https://github.com/emilkowalski/skills/blob/HEAD/skills/animation-vocabulary/SKILL.md
[break-ui]: https://github.com/emilkowalski/skills/blob/HEAD/skills/break-ui/SKILL.md
[improve-animations]: https://github.com/emilkowalski/skills/blob/HEAD/skills/improve-animations/SKILL.md
[apple-design]: https://github.com/emilkowalski/skills/blob/HEAD/skills/apple-design/SKILL.md
[browser-testing-with-devtools]: https://github.com/addyosmani/agent-skills/blob/HEAD/skills/browser-testing-with-devtools/SKILL.md
[addyosmani/agent-skills]: https://github.com/addyosmani/agent-skills
[context-engineering]: https://github.com/addyosmani/agent-skills/blob/HEAD/skills/context-engineering/SKILL.md
[archify]: https://github.com/tt-a1i/archify/blob/HEAD/archify/SKILL.md
[tt-a1i/archify]: https://github.com/tt-a1i/archify
[i-have-adhd]: https://github.com/ayghri/i-have-adhd/blob/HEAD/skills/i-have-adhd/SKILL.md
[ayghri/i-have-adhd]: https://github.com/ayghri/i-have-adhd
[antfu-create-pr]: https://github.com/antfu/skills/blob/HEAD/skills/antfu-create-pr/SKILL.md
[antfu/skills]: https://github.com/antfu/skills
