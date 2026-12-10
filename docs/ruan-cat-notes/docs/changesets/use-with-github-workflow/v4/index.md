# 用 Chrome 通行密钥发布一个全新的 npm 包

::: tip

这是第四版本的发包实践，也是现行记录。按下面的顺序做，就能完成本机第一次发包，以及 GitHub Actions 的 OIDC 信任配置。

2026-12-05，账号按 npm 现行规则完成 2FA，并在本机发出一个此前不存在的新包。2026-12-06，给这个已经存在的包登记了 GitHub Actions 的 OIDC。本机第一次发包用的是 Chrome 通行密钥。OIDC 登记用的是 `npm trust`。

2026-12-10 读取 `ruan-cat/monorepo` 的 `.github/workflows/release.yml` 时，文件里还能看到发布 token。这是文件快照。`@ruan-cat/dsh-tool-set-session-title` 在 2026-12-06 的登记已经核对过，不是过期待重建。不要从「文件里还有 token」推出「这条 trust 已经失效」。第 6 节只写工作流要怎样改成 OIDC 发布，本文不改那个仓库。

:::

## 1. 第一次发包按这个顺序走

这张图只回答：新包从本机发出到 OIDC 绑定，必须按什么顺序。

```mermaid
flowchart TD
  subgraph localBox ["本机"]
    login["通行密钥登录"] --> firstPub["npm publish"]
  end
  subgraph npmBox ["npm"]
    trust["npm trust 登记"]
    bound{"2天内绑定？"}
  end
  subgraph ghaBox ["GitHub Actions"]
    dropToken["去掉发布 token"]
    oidcPub["无 token 发布"]
  end
  firstPub --> trust
  trust --> dropToken
  dropToken --> oidcPub
  oidcPub --> bound
  bound -->|"是"| doneNode["配置已绑定"]
  bound -->|"否"| redo["删掉后重建"]
```

三步不能对调。新包必须先在本机发出去，npm 上才有这个包的设置页。Trusted Publisher 只能加到已经存在的包上。还没核对过的新登记，要在 2 天内完成一次不带长效发布 token 的 OIDC 发布，配置才绑定。超时后只能删掉重建。`@ruan-cat/dsh-tool-set-session-title` 的 2026-12-06 登记已经核对过，不走这条待重建分支。

## 2. 这次和前三版的差别

| 版本 |                                       当时的做法                                       |
| :--: | :------------------------------------------------------------------------------------: |
|  v1  |                       传统 token，加上 `changeset publish --otp`                       |
|  v2  |                 把 `NPM_TOKEN` 写成 `NODE_AUTH_TOKEN`，在工作流里发包                  |
|  v3  |          给已有包配置 Trusted Publisher。删掉 token 后 E404，token 又加了回去          |
|  v4  | 本机用通行密钥发出新包，再用 `npm trust` 登记。工作流去掉发布 token 后，才算 OIDC 发布 |

v1 到 v3 是历史记录。新包按本文操作。

## 3. 账号上的认证

### 3.1. 通行密钥代替 6 位码

2025 年 9 月之后，npm 不再给新账号配置验证器应用。设置页只有 Security key。旧账号里已经绑过的 6 位码还能用，删掉之后不能再加。

这次保存进 Chrome 的是 `www.npmjs.com` 的通行密钥，放在 **Google 密码管理工具**里。打开 `chrome://password-manager` 能看到这条记录。里面没有 30 秒验证码，也没有可以复制的种子。

所以这条命令不能再用：

```bash
npm publish --access public --registry https://registry.npmjs.org/ --otp 123456
```

`--otp` 要的是验证器的 6 位数。这个账号没有这种码，随便填 6 位会被拒绝。`--registry https://registry.npmjs.org/` 是默认仓库，可以不写。

登录和发包走同一条路：命令打开 Chrome，Chrome 弹出已保存的通行密钥，确认之后终端自己继续。不需要把数字抄回终端。

### 3.2. 在 Chrome 里打开 2FA

使用已经登录 Google 账号的 Chrome。通行密钥跟这个浏览器配置走，换一个没登录该 Google 账号的 Chrome，就找不到它。

1. 打开 npm 的账户设置，进入 Two-Factor Authentication，启用 2FA。
2. 方法页只有 Security key。继续之后，页面停在 “Waiting for security key”。
3. Chrome 弹出「选择保存 www.npmjs.com 通行密钥的位置」。
4. 选择 **Google 密码管理工具**。不要选「使用外部安全密钥」。这次没有 USB 密钥，也没有用来扫码的手机。
5. 按提示设置或输入 Google 密码管理器 PIN。换一台电脑、用同一个 Google 账号登录 Chrome 时，靠这个 PIN 把通行密钥取回来。
6. npm 给出恢复码。抄到密码管理器里。每个恢复码只能用一次。用恢复码登录后，账号 72 小时内不能发包，也不能改设置。

这台 Windows 10 上还有一道本机确认。本地账户当时没有登录密码，「登录选项」里的 Windows Hello PIN 是灰的，Chrome 只会要求插入 USB 密钥。先在同一页给账户加上开机密码，PIN 一行变成「使用 PIN 登录（推荐）」，把 PIN 加上。之后 Chrome 确认通行密钥时，可能再要一次这个 Windows PIN。它只留在这台电脑上。

人脸和指纹可以保持灰色。这台机器没有对应硬件。

`npm trust` 同样要求账号已经打开 2FA。登录、本机发包、登记信任，都要先做完这一节。

## 4. 手动发出第一个版本

在自己的 Windows 终端里执行。不要放进不能交互的脚本里。

### 4.1. 在本机终端登录

```bash
npm login
npm whoami
```

`npm whoami` 打印出当前 npm 用户名之后，再发包。

终端会打开浏览器，或打印一个 `https://www.npmjs.com/...` 地址。用上面那个 Chrome 打开。弹出通行密钥时，用 Google 密码管理器 PIN 确认。若先出现「请将安全密钥插入 USB 端口」，点取消，改用已保存的 Google 密码管理工具。

### 4.2. 在包目录执行发布

进入要发布的那个包的目录，不是 monorepo 根目录，除非要发的就是根包。然后执行：

```bash
npm publish --access public
```

作用域包加上 `--access public`，否则会按受限包处理。Chrome 会再弹出一次同一条通行密钥。确认后，终端继续完成发布。

2026-12-05 用这个方式发出 `@ruan-cat/dsh-tool-set-session-title`。npm 上能打开这个包的页面之后，第 5 节才做得了。

终端如果只报 `EOTP`，并且网址被打成 `https://www.npmjs.com/auth/cli/***`，说明这个终端不能交互。换到 Windows 终端，重新执行不加 `--otp` 的命令。

### 4.3. 发布前核对 package.json

本机第一次 `npm publish` 不读取 GitHub 工作流。从 GitHub Actions 发布时，npm 会核对正在发布的这个版本里的 `repository.url`，它必须和 GitHub 仓库一致。第一次发包前就写上，避免下一版才发现对不上。

核对这几项：

|       字段       |                             要满足的条件                              |
| :--------------: | :-------------------------------------------------------------------: |
|      `name`      |                    就是稍后交给 `npm trust` 的包名                    |
|    `version`     |                        注册表上还没有这个版本                         |
| `repository.url` |                 和 `owner/repo` 是同一个 GitHub 仓库                  |
|     访问级别     | 作用域包用 `--access public`，或在 `publishConfig.access` 写 `public` |

### 4.4. 这个版本发出去之后

在 npm 网站打开该包。看得到版本号，就说明设置页已经存在，可以登记 Trusted Publisher。还看得到 404，就还停在第 4.2 节。

monorepo 里每一个还没在 npm 上出现的包，都要单独走一遍第 4 节和第 5 节。2026-12-06 只登记了 `@ruan-cat/dsh-tool-set-session-title`。

## 5. 给已存在的包登记 OIDC

### 5.1. 登记命令

登记机器上的 npm 要 11.15.0 或更高。账号要已打开 2FA，并且对这个包有写权限。2026-12-06 的命令是：

```bash
npx --yes npm@11.15.0 trust github @ruan-cat/dsh-tool-set-session-title --repo ruan-cat/monorepo --file release.yml --allow-publish --yes --registry https://registry.npmjs.org/
```

在别的包上登记时，换掉包名、`--repo` 和 `--file`。`--yes` 只回答命令行里的确认，不代替浏览器里的通行密钥。

创建时 CLI 要求至少带 `--allow-publish` 或 `--allow-stage-publish` 其中一个。这条工作流要的是直接 `npm publish`，所以带 `--allow-publish`。只带 `--allow-stage-publish` 时，`pnpm release` 没有直接发布权限。npm 网站文档另写：2026-09-03 之后新建的配置，若不另选直接发布，只有 `npm stage publish`。这次的命令只开直接发布，和现在的 `pnpm release` 一致。

### 5.2. 字段怎样填

|       标志        |                这次的值                |                                 核对方式                                 |
| :---------------: | :------------------------------------: | :----------------------------------------------------------------------: |
|       包名        | `@ruan-cat/dsh-tool-set-session-title` |                省略时用当前目录 `package.json` 的 `name`                 |
|     `--repo`      |          `ruan-cat/monorepo`           |       `owner/repo`。仓库型提供方省略时，npm 会读 `repository.url`        |
|     `--file`      |             `release.yml`              | 只写文件名，必须带 `.yml` 或 `.yaml`。npm 到 `.github/workflows/` 里核对 |
| `--allow-publish` |                  打开                  |                     允许这个工作流执行 `npm publish`                     |
|      `--env`      |                这次没写                |           写了的话，发布 job 的 `environment` 必须是同一个名字           |

`release.yml` 顶部的注释已经写了：文件名和 npm 的可信发布绑在一起，不能随手改名。要改名，先按第 5.3 节删掉旧配置，再用新文件名登记。

保存时 npm 不检查这些字段是否真有这个仓库、真有这个文件。写错要到发布时才变成无法认证。

### 5.3. 两天内要有一次真正的 OIDC 发布

新登记的配置必须在 2 天内完成一次成功的 OIDC 发布，才会绑定到仓库的不可变身份。超时后不能再改，只能删除再创建。

`@ruan-cat/dsh-tool-set-session-title` 的 2026-12-06 登记已经核对过。它不是待 `npm trust list`、待删除、待重建的风险。上面的 2 天规则只用于还没核对过的新登记。

已有配置不能原地改仓库、文件名或权限。替换步骤：

```bash
npm trust list @ruan-cat/dsh-tool-set-session-title
npm trust revoke @ruan-cat/dsh-tool-set-session-title --id=<trust-id>
```

`<trust-id>` 用上一条 list 的输出。然后再执行第 5.1 节的创建命令。

这里有两份官方说法，操作前以 list 的结果为准。包设置页的文档写每个包同时最多 10 条 Trusted Publisher。`npm trust` 的 CLI 文档写当前注册表一个包只保留一条，再创建会报错。不要假设还能往现有条目上追加。

绑定成功之前，不要到包设置里把 Publishing access 改成禁止 token。npm 的迁移顺序是先确认 OIDC 发布成功，再限制传统 token。v3 就是先拿掉 token、OIDC 还没接上，于是出现 E404。

### 5.4. 发布时谁调用谁

这张图只回答：OIDC 发布时，job、changesets、pnpm、GitHub、npm 仓库谁先调用谁。

```mermaid
sequenceDiagram
  box rgba(148,163,184,0.28) GitHub 托管 runner
    participant Job as 发布 job
    participant Cs as changesets
    participant Pnpm as pnpm
  end
  participant Oidc as GitHub OIDC
  participant Reg as npm 仓库
  Job->>Cs: 执行 pnpm release
  Cs->>Pnpm: pnpm publish
  Pnpm->>Oidc: 申请签名令牌
  Oidc-->>Pnpm: 返回短时令牌
  Pnpm->>Reg: 换凭证并发布
  Reg-->>Pnpm: 核对仓库和文件名
```

2026-12-10 读到的根 `package.json` 把 `packageManager` 写成 `pnpm@12.4.1`，`release` 脚本是 `pnpm build && changeset publish`。changesets 在检测到 pnpm 的仓库里执行 `pnpm publish`。2026-07 的 [issue 2184](https://github.com/changesets/changesets/issues/2184) 记录 `@changesets/cli` 2.31.1 仍是这条路径。根依赖写的是 `^2.30.0`，这次没有打开 lockfile 核对解析结果。

令牌交换发生在 pnpm 里，不发生在 PATH 上的 npm CLI。pnpm 11.0.7 起 `pnpm publish` 会做 OIDC。2026-05-06 合并的 [PR 11495](https://github.com/pnpm/pnpm/pull/11495) 把顺序改成：交换成功时用 OIDC 凭证覆盖静态 `_authToken`；交换不适用时才退回静态 token。`pnpm@12.4.1` 发布于 2026-09-10，晚于这次合并。

所以 `.npmrc` 里留着发布 token 时，一次绿色的发布说明不了这次走的是 OIDC。OIDC 失败会被静态 token 接住。要让以后的发布只走 OIDC，按第 6 节拿掉发布 token。这不追溯 2026-12-06 已经核对过的登记。

npm 文档对 npm CLI 自己发布的要求是 CLI 不低于 11.5.1、Node 不低于 22.14.0。这个仓库的 `engines.node` 已是 `>=22.14.0`。自托管 runner 目前不在 npm 的支持范围内。`release.yml` 使用 `ubuntu-latest`，这是 GitHub 托管 runner。

公开仓库里的公开包，经 OIDC 发布时会自动带上 provenance。不必再加 `--provenance`。

## 6. 把 release.yml 改成信任这条工作流

登记命令里的 `--file release.yml` 指的是 `ruan-cat/monorepo` 的 `.github/workflows/release.yml`。下面是要把发布改成 OIDC 时，这个文件和 `setup-monorepo` 的改法。它不表示 2026-12-06 已核对的登记失效。

### 6.1. 2026-12-10 读到的 token 写法

下面是当天文件里的发布凭证写法。这是快照，不是「2026-12-06 的 trust 已经过期」：

- `permissions` 写的是 workflow 级 `write-all`，没有在 `release` job 上单独写 `id-token: write`
- 步骤「在 .npmrc 内写入 token」把 `secrets.NPM_TOKEN` 写进 `$HOME/.npmrc`
- `changesets/action@v1` 的 `env` 里有 `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}`
- 同文件在 `changesets/action` 之前有 `npm install -g npm@latest`
- 初始化步骤调用 `./.github/actions/setup-monorepo`，并传入 `with-npm: "true"`

`setup-monorepo` 的 `registry-url` 默认是 `https://registry.npmjs.org`，原样传给 `actions/setup-node@v6`。这是第三处发布凭证，第 6.3 节单独写。

### 6.2. 给 release job 写 OIDC 权限

GitHub 要给这个 job 签发 OIDC token，需要 `id-token: write`。`changesets/action` 提交版本和打开 Version PR，还需要 `contents: write` 和 `pull-requests: write`。

job 级 `permissions` 会覆盖文件顶部的 `write-all`。把这三项写在 `release` 上：

```yaml
jobs:
  release:
    runs-on: ubuntu-latest
    permissions:
      contents: write
      id-token: write
      pull-requests: write
```

以后如果把发布抽成 `workflow_call`，调用方和被调用的工作流都要有 `id-token: write`。npm 核对的是调用方工作流的文件名。现在这条工作流由 `push` 到 `main` 直接触发，登记的文件名就是 `release.yml`。

### 6.3. 拿掉发布用的长效 token

三处都要拿掉。留任何一处，第 5.4 节的调用链都会退回 token。

第一处是 `setup-node`。`actions/setup-node` v6.0.0 的 `src/main.ts` 在 `registry-url` 非空时调用 `configAuthentication`。`src/authutil.ts` 会做三件事：

1. 在 `RUNNER_TEMP/.npmrc` 写入 `//registry.npmjs.org/:_authToken=${NODE_AUTH_TOKEN}`
2. 把 `NPM_CONFIG_USERCONFIG` 指到这个文件
3. 当时如果没有 `NODE_AUTH_TOKEN`，把该变量设成占位符 `XXXXX-XXXXX-XXXXX-XXXXX`。这个值会进后续步骤

composite 用的是浮动标签 `actions/setup-node@v6`。上面三行是 v6.0.0 的实现。release 这次调用要显式传空的 `registry-url`，让 `if (registryUrl)` 走不到认证配置：

```yaml
- name: 初始化 monorepo 环境
  uses: ./.github/actions/setup-monorepo
  with:
    with-vercel: "false"
    with-npm: "true"
    registry-url: ""
```

空字符串会盖过 composite 的默认值。公开依赖的 `pnpm i` 不需要这条认证。若安装私有依赖，只在安装步骤使用只读 token。发布步骤的环境里不能再出现它。npm 文档写明 trusted publishing 不负责 `npm install`。

第二处是删掉整个「在 .npmrc 内写入 token」步骤。不要再把 `secrets.NPM_TOKEN` 写进 `$HOME/.npmrc`。

第三处是 `changesets/action` 的环境。只留 GitHub 自己的 token。`uses` 从现文件的浮动 `@v1` 钉到 v1.7.0，原因见第 6.5 节：

```yaml
- name: 构建并发版
  id: changesets
  uses: changesets/action@v1.7.0
  with:
    publish: pnpm release
    version: pnpm run version
    commit: "📢 publish: release package(s)"
    title: "📢 publish: release package(s)"
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

这里不要再写 `NPM_TOKEN`，也不要再写 `NODE_AUTH_TOKEN`。

v3 的 diff 只删了手写 token 和传给 action 的变量，没有处理 `registry-url`。随后的 E404 不能当成「OIDC 不可用」的结论。

### 6.4. 确认交换用的是 pnpm 12.4.1

第 5.4 节的交换者是 pnpm，不是后面那步 `npm install -g npm@latest`。`with-npm: "true"` 会 `pnpm add -g npm`，它同样不负责这次发布。这两处可以留着给别的命令用，不能拿 `npm --version` 当成 OIDC 已经接上。

`pnpm/action-setup` 会按根 `package.json` 的 `packageManager` 安装 pnpm。发布前打印版本：

```yaml
- name: 确认 pnpm 版本
  run: pnpm --version
```

日志要是 `12.4.1`。若打印出别的主版本，先停下来。11.0.7 之前的 pnpm 没有这条 OIDC，11.0.7 到 PR 11495 之前的实现还会在已经写了 `_authToken` 时直接跳过 OIDC。

### 6.5. changesets/action 的版本

`changesets/action` v1.7.0 的发布说明写了：只有 `NPM_TOKEN` 有定义时才把 token 写入 `.npmrc`，避免变量缺失时写成字面量 `undefined`。更早的实现会把这个字面量挡在 OIDC 前面。

现文件的 `uses` 是浮动的 `changesets/action@v1`。这次读取没有解析它指向的 SHA。要在 2 天窗口里可复现，把标签钉到 v1.7.0 或更新的 v1 版本，并保持第 6.3 节的环境里没有 `NPM_TOKEN`。

发布日志里应能看到 action 走 trusted publishing，并且没有写 `_authToken`。2026-08-20 的实践里，v1.9.0 在没有 `NPM_TOKEN`、同时存在 OIDC 环境时会留下 “No NPM_TOKEN found, but OIDC is available - using npm trusted publishing”。把这句当作对照，不以某一次浮动标签的默认日志为准。

这次 OIDC 发布成功之后，再按 npm 文档把包的 Publishing access 收成「要求 2FA 并禁止 token」，然后吊销不再使用的自动化 token。顺序不要倒过来。

## 7. 参考

- https://docs.npmjs.com/trusted-publishers
- https://docs.npmjs.com/cli/v11/commands/npm-trust/
- https://docs.npmjs.com/configuring-two-factor-authentication/
- https://docs.npmjs.com/accessing-npm-using-2fa/
- https://github.com/changesets/action/releases/tag/v1.7.0
- https://github.com/actions/setup-node/blob/v6.0.0/src/authutil.ts
- https://github.com/pnpm/pnpm/pull/11495
- https://github.com/changesets/changesets/issues/2184
