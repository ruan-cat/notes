# 会影响后续决定的发现

## 1. 个人经历的证据边界

**active** · 基线 `docs/ruan-cat-notes/docs/bug/001-turbo-pkg-pattern/index.md` 第 19–36 行保留了改 glob 的动机和对内部机制的疑问。一次恢复正常不能证明今天仍适用。按 [1.1](tasks.md) 分开核对观察与解释。

## 2. 旧引用已有缺口

**active** · [设计 3.2](design.md) 中 Vite 旧入口在任务基线引用了缺失文件。本地 `dev@38a3f61d` 已改指同级目录下的 `../015-vite-import-symbolic-link-ts/index.md`。任务 1.2 先核对届时目标分支，保留已有修正，勿将其算作本次迁移成果。线上情况未验证。

## 3. 物理目录会影响展示

**active** · `docs/ruan-cat-notes/docs/.vitepress/config.mts` 第 27、62 行分别配置顶栏和自动侧栏。首页 `docs/ruan-cat-notes/docs/index.md` 还承载快捷命令。按任务 3.1 复核三处，不能只核文件数量。
