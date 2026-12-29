# 会影响后续决定的发现

## 1. 个人经历的证据边界

**active** · 基线 `docs/ruan-cat-notes/docs/bug/001-turbo-pkg-pattern/index.md` 第 19–36 行保留了改 glob 的动机和对内部机制的疑问。一次恢复正常不能证明今天仍适用。按 [1.1](tasks.md) 分开核对观察与解释。

## 2. 旧引用已有缺口

**active** · [设计 3.2](design.md) 中 Vite 旧入口在任务基线引用了缺失文件。2026-12-29 核对时，本地与远端 `dev@38a3f61d` 已改指同级目录下的 `../015-vite-import-symbolic-link-ts/index.md`。任务 1.2 先核对届时目标分支，保留已有修正，勿将其算作本次迁移成果。线上情况未验证。

## 3. 物理目录会影响展示

**active** · `docs/ruan-cat-notes/docs/.vitepress/config.mts` 第 27、62 行分别配置顶栏和自动侧栏。首页 `docs/ruan-cat-notes/docs/index.md` 还承载快捷命令。按任务 3.1 复核三处，不能只核文件数量。

**active** · 基线 `sundry/` 有 231 份 Markdown 和 87 个其他文件。`sundry/ai/sub2api/` 只有 1 份 Markdown，另有 61 个文件。顶栏、`docs/ruan-cat-notes/package.json` 第 20 行和个人站 4 个测试文件引用原路径。任务 3.6 核对依赖及相关维护说明，不能仅凭文章或文件数量判断专题投入。

**active** · `vitepress-sidebar@1.40.0` 的两种最小样本均会把 `history/` 列入侧栏。沿用当前预设选项并向 `excludeByGlobPattern` 追加 `**/history/**` 后，主文仍可见，历史条目消失。该试验只测菜单生成。任务 3.1 须另验附件能构建、打开并返回主文，且不误伤已有内容。

## 4. 外发记录分布在多个目录

**active** · 基线 595 份 Markdown 中，28 份文档头含 `juejin` 字段，20 份为文章链接，7 份为 TODO，1 份为未知标记。其中 8 份有链接的原稿在 `posts/` 以外，分布在 `bug/`、`prettier/`、`tsx/` 和 `vercel/`。任务 2.1 逐项核对原稿用途，保留原有字段和资源。以上为仓库记录，未验证线上发布状态。

## 5. 最近修改时间的数据来源

**active** · 本地执行 `git rev-parse --is-shallow-repository` 返回 `true`。根 README 指向 Workers Builds，GitHub CI 的 `fetch-depth: 0` 不能证明生产构建也能看到完整历史。任务 2.6 先对照构建环境与已知提交，核对缺失历史、批量改名和内容更新的差别，不能使用检出时间冒充更新时间。

## 6. 单独打开归档文章

**active** · 基线 595 份 Markdown 中有 52 份带 YAML 文件头，未发现顶层 `archived` 键。两篇 Corepack 原稿均无文件头。用 `gray-matter@4.0.3` 对两篇内存副本分别加入 `archived: true` 后，能读取布尔值，原正文不变。此结果只验证解析。任务 3.9 需另验直达第二篇时的可见提示、已有元数据的保留和转引页的状态，不能仅检查专题首页。
