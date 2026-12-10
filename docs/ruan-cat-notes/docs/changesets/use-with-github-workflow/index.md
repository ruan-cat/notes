# 在 github 工作流内使用发包工具并完成 node 依赖包发布

采用的 github workflow 是 [`changesets/action`](https://github.com/changesets/action) 。

现行记录是 [v4](./v4/)。v1 到 v3 是历史记录，不要按那些文章里的 token 或 `--otp` 操作。2026-12-10 的 `release.yml` 仍使用 `NPM_TOKEN`。v4 写本机第一次发包，以及让 OIDC 信任完成绑定的工作流改法。

- [v1 使用 `--otp` 发包](./v1/)：已停用
- [v2 使用 `NODE_AUTH_TOKEN` 发包](./v2/)：已停用
- [v3 试验 Trusted Publisher，随后把 token 加回](./v3/)：实验记录，结论已停用
- [v4 本机通行密钥发包，并配置 OIDC 工作流信任](./v4/)：现行记录
