# 使用 antigravity-tools 制作基于 antigravity 的本地代理

::: danger 该方案全面破产

被谷歌大规模封号了。大约是在 2026-2-13 星期五的时候开始大规模封禁疑似使用代理的账号了。

个人推测是因为近端时间 openclaw 的爆火，导致 Antigravity 被反代的额度太多，故谷歌开始大规模封禁。

:::

## 购买并准备一个有 pro 资格的谷歌账号

## 用 antigravity-tools 跳过验证，直接登录 antigravity

## 搭建本地代理并在 claude code 内使用

## 利用家庭组方案批量准备可用账号

- 参考资料 `订阅 Google One，一个人交钱六个人用 Gemini Pro` ： https://zhuanlan.zhihu.com/p/1993253572247298825
- 参考资料 `目前最省最强用 Claude ops 4.5 + Gemini 3 Pro 的方案，30 块钱一年` ： https://juejin.cn/post/7596241980869197858

根据参考资料可知，只要我们现在有一个现存的，可用的 gemini pro 账号，就能利用家庭组方案，实现账号裂变。同时拥有多个 gemini pro 账号。

### 教育版账号不能进入家庭组

1. 教育版账号是这样的：

   > ![2026-01-23-01-11-53](https://s2.loli.net/2026/01/23/KuprHGxOsIVe9Ry.png)

2. 其他账号开始邀请本账号进入：

   > ![2026-01-23-01-12-15](https://s2.loli.net/2026/01/23/geRrna75A9wiVZ4.png)

3. 无法正常访问，无权限使用家庭组：
   > ![2026-01-23-01-12-29](https://s2.loli.net/2026/01/23/4w1xBJ39HQd7rcn.png)

### 购买一个干净的美区资格号，作为被邀请的账号

1. 可以直接登录 antigravity，直接验证通过，丝毫不受到任何阻力。

   > ![2026-01-23-01-30-04](https://s2.loli.net/2026/01/23/fXbmoT5rYLGEk9j.png)

2. 可以直接访问 gemini 网页版，并提示可以升级。

   > ![2026-01-23-01-37-36](https://s2.loli.net/2026/01/23/zsxjPAJGfau7B35.png)

### 邀请进入家庭组

1. 收到家庭组邀请：

   > ![2026-01-23-01-41-34](https://s2.loli.net/2026/01/23/dPnLJrUiDs3cp1M.png)

2. 存在地区差异，无法进入：
   > ![2026-01-23-01-42-04](https://s2.loli.net/2026/01/23/7fewRsdXJNH4VIM.png)

### 主号不能通过 `关闭付款资料` 处理地区差异问题

- 付款信息： https://payments.google.com/gp/w/home/settings

1. 如图，家庭组主号已经有了很多付款信息，这里尝试选择删除掉。

   > ![2026-01-23-01-55-58](https://gh-img-store.ruan-cat.com/img/2026-01-23-01-55-58.png)

2. 不能关闭，如果关闭付款资料了，那么就丢失了 `Google One` 权限，就没有 gemini pro 权限了。我们需要换其他的方案来解决地区问题。

   > ![2026-01-23-01-58-39](https://gh-img-store.ruan-cat.com/img/2026-01-23-01-58-39.png)

### 确定主号的家庭组 ip 地址

- 谷歌支付： https://play.google.com/store/games?device=windows

通过查看谷歌支付的 `付款地址`，右下角地址，可以确定位置。这里主号的位置是在英国。

![2026-01-23-11-17-06](https://gh-img-store.ruan-cat.com/img/2026-01-23-11-17-06.png)

### 在强一致的 ip 环境下完成家庭组邀请

- `關於 Google 帳號轉區與加入家庭群組疑難雜症速解`： https://www.jkg.tw/p2436/
- `设置和管理 YouTube 家庭方案`： https://support.google.com/youtube/answer/7507744
- `Google One家庭组地区不匹配解决方案（Gemini pro优惠共享）` ： https://linux.do/t/topic/1206323/18
- `Gemini Pro 家庭组「地区不匹配」完美解决方案`： https://linux.do/t/topic/1420929
- Google Play 商店地区： https://play.google.com/store/games?device=windows

注意到这个 `Google One家庭组地区不匹配解决方案（Gemini pro优惠共享）` 和上述参考资料，我作出假设：如果我在强一致的环境下，在英国 ip 内，邀请 `地理位置` 被识别成英国的账号，进入家庭组，不就满足上述要求了么？

![2026-01-23-11-51-48](https://gh-img-store.ruan-cat.com/img/2026-01-23-11-51-48.png)

1. 开启全局模式。稍后的操作都会在全局模式下缓慢完成。

   > ![2026-01-23-11-57-38](https://gh-img-store.ruan-cat.com/img/2026-01-23-11-57-38.png)

2. 挑选来自英国伦敦的 ip。

   > ![2026-01-23-11-57-04](https://gh-img-store.ruan-cat.com/img/2026-01-23-11-57-04.png)

3. 新建指纹浏览器，确保自己在英国。

   > ![2026-01-23-12-03-21](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-03-21.png)

4. 在指纹浏览器内，分别登录这两个账号。一个主号，一个家庭号。
5. 在指纹浏览器内，发出邀请邮件。然后再被转发的 QQ 邮箱内，收到邮件。

   > ![2026-01-23-12-05-46](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-05-46.png)

6. 手动复制邀请链接，并手动在指纹浏览器内打开。

   > ![2026-01-23-12-07-14](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-07-14.png)

7. 同意，并正式进入家庭组。成功截图如下：

   > ![2026-01-23-12-08-04](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-08-04.png)

8. 子号可以看到自己加入到家庭组了。

   > ![2026-01-23-12-10-31](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-10-31.png)

9. 主号作为家庭管理员，是可以看到成员的。
   > ![2026-01-23-12-11-38](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-11-38.png)

### 关于一致 ip 的情况补充说明

经过更多的账号尝试，发现不用在严格的 `指纹浏览器` 和 `全局模式` 下才能完成家庭组邀请，只需要使用来自英国的 ip 地址即可。

### 检查 pro 权限

1. 在网页版 gemini 内，子号已经是 pro 权限了。

   > ![2026-01-23-12-19-07](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-19-07.png)

2. 在 antigravity-tools 内，子号已经是 pro 权限了。
   > ![2026-01-23-12-20-15](https://gh-img-store.ruan-cat.com/img/2026-01-23-12-20-15.png)

## 家庭组账号资质说明

家庭组方案对账号有很高的要求：

1. 不能是教育版批量注册的账号，教育版账号无权限做很多事情。
2. 被邀请进入家庭组的账号必须是 gmail 个人账号。
3. 拉取别的账号时，对方账号的 `地理位置信息`，必须和主账号的 `付款地址信息`，保持同一个 ip。

## <!-- TODO: --> 尝试更换付款方式的虚拟卡为美国卡

- https://linux.do/t/topic/1206323

给主号增加全新的虚拟卡，增加全新的付款信息，试图更改该账号的地理信息。

---

## 家庭组方案全面破产

基于 ccs 实现的本地 Antigravity 家庭组多账号轮询方案，现在已破产。因为出现了严重的账号封禁情况。

### 现象

登录 Antigravity 时，出现这样提示：

```log
There was an unexpected issue setting up your account. Please try again later.
```

![2026-02-13-16-16-47](https://gh-img-store.ruan-cat.com/img/2026-02-13-16-16-47.png)

这说明 gemini 相关服务被封禁了，账号还在，但是 gemini 服务全部被封禁。包括 Antigravity 和 gemini cli。仅 gemini 网页版仍旧可以继续使用。

### 相关 issue 反馈

#### ccs

css 耗尽账号额度再度查询时，可能导致触发封号风控

- https://github.com/kaitranntt/ccs/issues/509
- https://github.com/kaitranntt/ccs/issues/512

#### antigravity-claude-proxy

本地反代工具 [antigravity-claude-proxy](https://github.com/badrisnarayanan/antigravity-claude-proxy) 的 issue：

- https://github.com/badrisnarayanan/antigravity-claude-proxy/issues/277#issuecomment-3882126135

![2026-02-17-14-34-15](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-34-15.png)

#### Antigravity-Manager

反代工具 [Antigravity-Manager](https://github.com/lbjlaq/Antigravity-Manager) 的 issue：

- https://github.com/lbjlaq/Antigravity-Manager/issues/1829

![2026-02-17-14-34-37](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-34-37.png)

#### reddit 论坛讨论

- https://www.reddit.com/r/google_antigravity/comments/1r1unas/google_is_permanently_banning_antigravity_users/

![2026-02-17-14-35-04](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-35-04.png)

![2026-02-17-14-35-51](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-35-51.png)

#### 在 reddit 内，用户情绪高涨

![2026-02-17-14-36-20](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-36-20.png)

![2026-02-17-14-36-28](https://gh-img-store.ruan-cat.com/img/2026-02-17-14-36-28.png)
