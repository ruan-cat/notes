# 用 Chrome 通行密钥发布一个全新的 npm 包

::: tip

这是第四版本的发包实践，也是现行记录。2026-12-05，账号按 npm 现行规则完成 2FA，并在本机发出一个此前不存在的新包。2026-12-06，给这个已经存在的包登记了 GitHub Actions 的 OIDC。

本机第一次发包用的是 Chrome 通行密钥。OIDC 登记用的是 `npm trust`。`ruan-cat/monorepo` 的 `release.yml` 当时仍在使用 `NPM_TOKEN`，那次登记还不是一次 OIDC 发布。

:::

## 这次和前三版的差别

| 版本 | 当时的做法                                                                |
| ---- | ------------------------------------------------------------------------- |
| v1   | 传统 token，加上 `changeset publish --otp`                                |
| v2   | 把 `NPM_TOKEN` 写成 `NODE_AUTH_TOKEN`，在工作流里发包                     |
| v3   | 给已有包配置 Trusted Publisher。删掉 token 后 E404，token 又加了回去      |
| v4   | 本机用通行密钥发出新包，再用 `npm trust` 给该包登记 `release.yml` 的 OIDC |

新包必须先在本机发出去，npm 上才有这个包的设置页。Trusted Publisher 只能加到已经存在的包上。

## 账号上的认证

2025 年 9 月之后，npm 不再给新账号配置验证器应用。设置页只有 Security key。旧账号里已经绑过的 6 位码还能用，删掉之后不能再加。

这次保存进 Chrome 的是 `www.npmjs.com` 的通行密钥，放在 **Google 密码管理工具**里。打开 `chrome://password-manager` 能看到这条记录。里面没有 30 秒验证码，也没有可以复制的种子。

所以这条命令不能再用：

```bash
npm publish --access public --registry https://registry.npmjs.org/ --otp 123456
```

`--otp` 要的是验证器的 6 位数。这个账号没有这种码，随便填 6 位会被拒绝。`--registry https://registry.npmjs.org/` 是默认仓库，可以不写。

登录和发包走同一条路：命令打开 Chrome，Chrome 弹出已保存的通行密钥，确认之后终端自己继续。不需要把数字抄回终端。

## 在 Chrome 里打开 2FA

使用已经登录 Google 账号的 Chrome。通行密钥跟这个浏览器配置走，换一个没登录该 Google 账号的 Chrome，就找不到它。

1. 打开 npm 的账户设置，进入 Two-Factor Authentication，启用 2FA。
2. 方法页只有 Security key。继续之后，页面停在 “Waiting for security key”。
3. Chrome 弹出「选择保存 www.npmjs.com 通行密钥的位置」。
4. 选择 **Google 密码管理工具**。不要选「使用外部安全密钥」。这次没有 USB 密钥，也没有用来扫码的手机。
5. 按提示设置或输入 Google 密码管理器 PIN。换一台电脑、用同一个 Google 账号登录 Chrome 时，靠这个 PIN 把通行密钥取回来。
6. npm 给出恢复码。抄到密码管理器里。每个恢复码只能用一次。用恢复码登录后，账号 72 小时内不能发包，也不能改设置。

这台 Windows 10 上还有一道本机确认。本地账户当时没有登录密码，「登录选项」里的 Windows Hello PIN 是灰的，Chrome 只会要求插入 USB 密钥。先在同一页给账户加上开机密码，PIN 一行变成「使用 PIN 登录（推荐）」，把 PIN 加上。之后 Chrome 确认通行密钥时，可能再要一次这个 Windows PIN。它只留在这台电脑上。

人脸和指纹可以保持灰色。这台机器没有对应硬件。

## 登录

在自己的 Windows 终端里执行，不要放进不能交互的脚本里：

```bash
npm login
npm whoami
```

`npm whoami` 打印出当前 npm 用户名之后，再发包。

终端会打开浏览器，或打印一个 `https://www.npmjs.com/...` 地址。用上面那个 Chrome 打开。弹出通行密钥时，用 Google 密码管理器 PIN 确认。若先出现「请将安全密钥插入 USB 端口」，点取消，改用已保存的 Google 密码管理工具。

## 第一次发包

在包目录执行：

```bash
npm publish --access public
```

作用域包加上 `--access public`，否则会按受限包处理。

Chrome 会再弹出一次同一条通行密钥。确认后，终端继续完成发布。

终端如果只报 `EOTP`，并且网址被打成 `https://www.npmjs.com/auth/cli/***`，说明这个终端不能交互。换到 Windows 终端，重新执行不加 `--otp` 的命令。

## 给这个包登记 GitHub OIDC

`@ruan-cat/dsh-tool-set-session-title` 先在本机发出去，npm 上才有设置页。2026-12-06 用 npm 11.15.0 登记 Trusted Publisher：

```bash
npx --yes npm@11.15.0 trust github @ruan-cat/dsh-tool-set-session-title --repo ruan-cat/monorepo --file release.yml --allow-publish --yes --registry https://registry.npmjs.org/
```

对应关系：

- 包：`@ruan-cat/dsh-tool-set-session-title`
- 仓库：`ruan-cat/monorepo`
- 工作流文件名：`release.yml`。只写文件名，npm 到 `.github/workflows/` 里核对
- `--allow-publish`：允许这个 workflow 直接 `npm publish`。2026-09-03 之后的新配置若不开这一项，默认只允许 `npm stage publish`

`npm trust` 要求包已经存在，并且账号已经打开 2FA。`--yes` 只回答命令行里的确认，不代替浏览器里的通行密钥。

新登记的配置必须在 2 天内完成一次真正的 OIDC 发布，才会绑定到仓库。超时后配置过期，只能删掉重建。

### 工作流文件还没有切到 OIDC

2026-12-06 核对了 `ruan-cat/monorepo` 的 `.github/workflows/release.yml`：

- 仍把 `secrets.NPM_TOKEN` 写进 `$HOME/.npmrc`
- `changesets/action` 仍收到 `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}`
- `permissions` 写的是 `write-all`，文件里没有单独的 `id-token: write`

因此上面的命令完成的是 npm 侧的信任关系。下一次推到 `main` 若仍带着这个 token，走的还是长效 token，不能用来完成那 2 天内的 OIDC 绑定。要让登记生效，发布步骤需要去掉长效 token，并让该 job 能申请 OIDC。本文不改这个工作流。

## 参考

- https://docs.npmjs.com/configuring-two-factor-authentication/
- https://docs.npmjs.com/accessing-npm-using-2fa/
- https://docs.npmjs.com/trusted-publishers
