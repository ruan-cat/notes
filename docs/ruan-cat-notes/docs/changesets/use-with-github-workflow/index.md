# 在 github 工作流内使用发包工具并完成 node 依赖包发布

采用的 github workflow 是 [`changesets/action`](https://github.com/changesets/action) 。

现行记录是 [v4](./v4/)。v1 到 v3 是历史记录，不要按那些文章里的 token 或 `--otp` 操作。`release.yml` 在登记 OIDC 时仍使用 `NPM_TOKEN`。

- [v1 使用 `--otp` 发包](./v1/)：已停用
- [v2 使用 `NODE_AUTH_TOKEN` 发包](./v2/)：已停用
- [v3 试验 Trusted Publisher，随后把 token 加回](./v3/)：实验记录，结论已停用
- [v4 用 Chrome 通行密钥发布新包，并登记 OIDC](./v4/)：现行记录
