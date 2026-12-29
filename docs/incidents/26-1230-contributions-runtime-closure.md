---
date: "2026-12-30"
status: resolved
tags: ["Nuxt", "Nitro", "Vercel", "Octokit", "dotenvx", "运行时依赖闭包"]
related_skills: ["use-vercel-deploy-in-monorepo", "nitro-api-development"]
---

# 2026-12-30 贡献站部署成功后接口连续两次缺包

## 1. 症状

打开 gh.ruan-cat.com，页面显示“无法加载用户活动”。默认查询和 `GET /api/contributions?includeOwnRepos=true` 都返回 HTTP 500。GitHub Actions 构建成功，Vercel 显示 Ready。

## 2. 误导信号与首条可信线索

首页能返回 HTML，不能证明贡献接口可以运行。先按部署 ID 查函数日志。第一条错误来自加载模块，发生在请求 GitHub 用户信息之前。切换仓库筛选、重新部署并跳过构建缓存都没有解决问题。

## 3. 根因

生产函数无法解析两条运行时依赖链。修好第一条之后，第二条才出现在日志里。这里的依赖闭包指入口在部署目录中能独立解析所需模块。旧产物存在多版本链接，但缺少故障部署搬运前后的目录对照，无法把缺包单独归因于复制工具。

## 4. 有效修复与两条经验

### 4.1. Octokit 分页插件丢失

`ERR_MODULE_NOT_FOUND: Cannot find package '@octokit/plugin-paginate-rest'` 的导入者是 `octokit/dist-bundle/index.js`。生产路由保留了对外部包的依赖。正则匹配在本地有效，Linux 构建仍生成约 5.71 kB 的路由。

在 [Nuxt 配置](../my-pull-requests/nuxt.config.ts) 中使用 `nitro.externals.inline: ["octokit", "@octokit/"]`（`612d373`），Linux 路由约 155 kB，分页插件报错消失。遇到类似问题，先查实际导入方和目标环境产物，再决定内联范围。体积变化只作线索。

### 4.2. dotenvx 的间接依赖丢失

`Cannot find module 'mimic-fn'` 的链路是 `@dotenvx/dotenvx → conf → debounce-fn → mimic-fn`。顶层静态导入早于函数里的 Vercel 环境判断，即使不读本地文件也会加载整条链。

在 [GitHub 工具](../my-pull-requests/server/utils/github.ts) 的 `loadGithubEnv` 中，先判断运行环境，再用 `createRequire(import.meta.url)` 加载本地工具（`6049688`）。保留本地环境文件查找顺序，生产环境直接读取运行时配置。对本地专用依赖，应先确认生产是否需要执行该分支。

## 5. 复验实证

Linux、Node 24.24.0 下，第一处修复后的路由在原仓库导入成功，移出仓库后仍缺少 `mimic-fn`。第二处修复后，独立副本在两种 Vercel 标志和两种入口组合下均未加载 dotenvx，执行到预期的无令牌错误。无令牌实验仅证明模块加载和分支选择。

最终部署 `dpl_CwWFtmN392fhLRdCxchv2L2qdrcU` 对应 `6049688`。生产请求返回用户名 `ruan-cat`，默认列表 10 条，包含自己仓库时 33 条，均为 HTTP 200。Chrome 切换筛选后列表正常更新。数量为当时快照。

## 6. 后续约束

1. 将最终函数复制到仓库外，保留链接语义并拒绝指向副本外的链接。用新进程加载贡献路由，避免工作区依赖掩盖缺包。
2. 生产部署完成后请求包含自己仓库的接口，检查 HTTP 状态、用户名、PR 数组及元素结构。不要把固定条数、构建成功或首页状态当作验收依据。
