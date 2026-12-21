---
juejin: TODO 编写完内容就可以直接发文
desc: 文档站有1074份内容，Nitro要生成3323条路由。我给Nuxt预渲染加了三个线程，复用侧栏和上下篇索引，生产预渲染从历史中位数304秒降到74秒。
title: "把 Nuxt 的预渲染从 304 秒压到 74 秒，我差点弄丢了 52 个页面"
date: 2026-12-15
categories: ["前端工程化", "性能优化"]
tags: ["Nuxt", "Nitro", "Vite", "SSR", "Cloudflare Workers"]
---

# 把 Nuxt 的预渲染从 304 秒压到 74 秒，我差点弄丢了 52 个页面

> **摘要**
>
> 在独立云机上，我第一次把整站构建从 483.82 秒压到 193.55 秒，却没敢上线。日志里的 103 条 404 消失了，产物里的 52 个 HTML 文件也消失了。站里还有 170 处链接指向其中的旧地址。
>
> 最终上线的版本保留了这些地址，在 Cloudflare 上用 **74 秒**预渲染了 **3,323 条路由**。最值得省下的工作，就藏在每篇文章左边那棵几乎不变的目录树里。

|   生产环境    | 优化前三次中位数 |   优化后首次   |       少等多久       |
| :-----------: | :--------------: | :------------: | :------------------: |
| Nitro 预渲染  |    5 分 04 秒    | **1 分 14 秒** | **230 秒（−75.7%）** |
| Nuxt 完整构建 |    6 分 14 秒    | **2 分 16 秒** | **238 秒（−63.6%）** |

预渲染是完整构建的一部分。把两行的耗时差放在一起看，整次构建少等了 238 秒，光预渲染就少等了 230 秒。

> **AI 协助编写的博客文章**
>
> 我用 AI 协助核对源码、执行云端对照实验和整理测量结果。

## 1. 我只多写了几篇文档，为什么整站都慢了？

[工作笔记](https://common.ruan-cat.com/) 里原来主要是项目计划和技术报告。后来我把提示词分卷、项目技能及其参考资料也接进了站点。发一次版，以前等五分钟左右，后来常要七八分钟。有一回单是预渲染就跑了 10 分 36 秒。

这个站点用 [Docus](https://docus.dev/) 5.15.1、[Nuxt](https://nuxt.com/) 4.7.1 和 [Nuxt Content](https://content.nuxt.com/) 3.17.0，通过 [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) 构建并部署到 Cloudflare Workers。它既要输出爬虫和读者能直接访问的静态正文，也要保留 Worker 的服务端接口、D1 绑定和版本响应头。用户在站内跳转时，Nuxt 还会读取预先生成的页面数据。

**图 1　读者打开一篇文章时，哪些工作已经在构建机上做完了？**

```mermaid
flowchart TD
  subgraph Build ["构建机 · 每次发布"]
    Source["Markdown"] --> Local["Content 本地 SQLite"]
    Local --> Render["Nitro 预渲染"]
    Bundle["Vite 编译的 SSR 包"] --> Render
  end
  subgraph Cloud ["Cloudflare · 线上请求"]
    Worker["Worker 入口"] -->|"文档命中"| Assets["静态 HTML 与页面数据"]
    Worker -->|"动态请求"| Server["Nitro 服务端"]
    Server -->|"内容查询"| Database["D1"]
  end
  Render -.->|"随版本部署"| Assets
  Reader["读者打开文档"] --> Worker
```

实线表示取数或调用，虚线表示部署时交付的文件。构建时反复查询的是构建机上的 SQLite。给线上 D1 加资源，省不掉这批查询。

我先把构建日志里的三个计数分开了。

| 生产构建中的数字 |        计量对象        |                      实际含义                       |
| :--------------: | :--------------------: | :-------------------------------------------------: |
|      1,074       |  Content 处理的源文件  |          这一轮全部重新解析，缓存命中为 0           |
|      1,073       |   直接登记的文档路由   |  有一条尾斜杠路径无法被现有页面查询命中，单独告警   |
|      3,323       | Nitro 成功预渲染的路由 | 还包括页面数据、原始 Markdown、别名和站点的其他入口 |

例如，同一篇文章会涉及 [HTML 正文](https://common.ruan-cat.com/skills/use-cloud-compute/skill)、[`_payload.json`](https://common.ruan-cat.com/skills/use-cloud-compute/skill/_payload.json) 和 [Raw Markdown](https://common.ruan-cat.com/raw/skills/use-cloud-compute/skill.md)。三条路由的成本各不相同。Nuxt 渲染 HTML 时能顺手缓存 payload，后续取数据有机会直接命中。把 3,323 当成文章数，或者当成 3,323 次完整 Vue 渲染，都会把调查带偏。

## 2. 构建器已经很快，时间花在哪儿？

### 2.1. 先拆日志，再决定优化哪一段

我在一台独立的 4 核、16 GiB Linux 云机上，把原来的生产命令跑了一遍。依赖安装单独计时，构建命令用了 483.82 秒，其中 Nitro 预渲染花了 388 秒，占 **80.2%**。

算一个很粗的上限。假如把预渲染以外的工作全部变成零成本，构建仍要等 6 分 28 秒。这就解释了为什么安装包全部命中缓存，眼前那串路由进度还是慢吞吞地走。

**图 2　生成一篇正文和它的 payload，会执行两次完整的 Vue 渲染吗？**

```mermaid
sequenceDiagram
  box rgba(148,163,184,0.28) 请求处理
    participant Queue as Nitro 队列
    participant Vue as Nuxt SSR
  end
  participant Cache as 页面数据缓存
  Queue->>Vue: 请求文章 HTML
  Vue->>Cache: 渲染后写入 payload
  Vue-->>Queue: 返回 HTML 和后续路径
  Queue->>Vue: 请求 _payload.json
  Vue->>Cache: 查询本页缓存
  alt 缓存命中
    Cache-->>Vue: 读取已有数据
    Vue-->>Queue: 直接返回 payload
  else 缓存未命中
    Vue-->>Queue: 重新渲染后返回 payload
  end
```

同一篇文章，第二条路由可能只需要读缓存。单看日志中的路由进度，估不准还要等多久。要找耗时，得沿着第一条请求往里走。

1. [Vite](https://vite.dev/) 8.4.2 用 [Rolldown](https://rolldown.rs/) 编译客户端和 SSR 服务端。
2. Nuxt 在 [`build:done` 钩子](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nitro-server/src/index.ts#L1171-L1194) 里另外调用 `prerender(nitro)`。
3. [Nitro 2.14.0 的预渲染器](https://github.com/nitrojs/nitro-v2/blob/v2.14.0/src/core/prerender/prerender.ts#L81-L99) 先构建临时服务，导入 `localFetch` 和 `closePrerenderer`，再 [逐路由发起进程内请求](https://github.com/nitrojs/nitro-v2/blob/v2.14.0/src/core/prerender/prerender.ts#L193-L207)。
4. 页面请求进入 [Nuxt 的 SSR 渲染器](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/nuxt/src/runtime/server/renderer/index.ts#L194-L250)，取数、执行 Vue 的 `renderToString`、运行钩子并处理 payload。Nitro 再写文件，从 HTML 和响应头发现后续路由。

日志里的 `localhost` 指向构建进程内部。即使最终部署在 Cloudflare，读者还没有发出请求，构建机已经替他们执行了上千次页面逻辑。

### 2.2. 把并发数改成 4，为什么用不满 4 核？

站点已经设置了 `nitro.prerender.concurrency: 4`。Nitro 2 在同一事件循环里维护多个在途 Promise。某个请求在等 I/O 时，另一个可以继续。轮到大段同步 JavaScript 计算时，这几个请求还得排队。

早期相近规模的两次生产记录里，默认并发处理 2,338 条路由用了 194 秒，改成 4 后处理 2,356 条用了 160 秒。但同规模的历史记录里还出现过 134 秒。只凭前两次记录，很难判断 34 秒的差距有多少来自配置。

[上游 issue #1447](https://github.com/nitrojs/nitro/issues/1447) 和 [PR #5202](https://github.com/nitrojs/nitro/pull/5202) 讨论的正是多核预渲染。我们用的 `nitropack@2.14.0` 没有 `prerender.workers` 这个选项。动手接线程池之前，我先想知道，究竟有多少工作值得交给线程去跑。

## 3. 换一篇文章，哪些工作可以不用重做？

我把两篇同栏目文章并排打开，用一个问题检查每一步计算。**如果只换正文，这一步的结果也会变吗？**

|   热点   |     优化前，每篇都做什么     |     优化后，什么可以复用      |
| :------: | :--------------------------: | :---------------------------: |
| 正文查询 |       扫表并为结果排序       | 利用 `(path, stem)` 索引定位  |
|  上下篇  | 查全站导航、建树、拍平、查找 |   每个线程建一次相邻页映射    |
| 分区侧栏 |      渲染几百个导航组件      | 复用已验证的 HTML，只替换高亮 |
| 栏目图标 |   缺少图标时尝试运行期加载   |    构建时打包七个已知图标     |

前三项能直接从单页的调用链里看出来。最后一项，直到我把渲染分给三个线程才暴露出来。

### 3.1. 一次单页查询，居然需要临时排序

正文页用 `queryCollection("docs").path(route.path).first()`。对应的 SQL 可以简化为下面这样。

```sql
EXPLAIN QUERY PLAN
SELECT * FROM _content_docs
WHERE path = '/plan'
ORDER BY stem ASC
LIMIT 1;
```

当时的内容表有 1,073 条记录，主键和内容哈希都有索引，页面路径却没有。SQLite 给出了这样的查询计划。

```log
SCAN _content_docs
USE TEMP B-TREE FOR ORDER BY
```

`LIMIT 1` 只限制返回条数。引擎仍得找到符合条件的行，再决定哪一行排第一。我在集合配置里加了一个非唯一联合索引，按路径等值查找，同一路径内按 `stem` 排序。

```js
const pageCollection = {
	/** 其他集合字段省略 */
	indexes: process.env.DOCS_FAST_PRERENDER === "1" ? [{ columns: ["path", "stem"] }] : null,
};
```

在数据库副本上重新看执行计划，变成了 `SEARCH _content_docs USING INDEX bench_path (path=?)`。同一批 80 个路径，平均每次查询从 27.19 毫秒降到 0.177 毫秒。这组数字只度量这条 SQL，不能用来预测整站提速倍数。

### 3.2. 为了找相邻的两篇文章，每一页都在重建整棵树

我原先以为“上一篇、下一篇”是一次很便宜的查询。翻到 [Nuxt Content 3.17.0 的实现](https://github.com/nuxt/content/blob/v3.17.0/src/runtime/internal/surround.ts)，才发现它先取出导航树，递归展开，再用 `findIndex` 找当前页，最后取前后两个元素。

**图 3　连着渲染 A、B、C 三篇文章，导航树要建几次？**

```mermaid
flowchart TD
  subgraph Before ["原版 · 每篇重新计算"]
    First["文章 A"] --> TreeA["建树并找 A"]
    Second["文章 B"] --> TreeB["建树并找 B"]
    Third["文章 C"] --> TreeC["建树并找 C"]
  end
  subgraph After ["优化后 · 同一个渲染线程"]
    Init["首次查询并建树"] --> Map["路径到上下篇的映射"]
    Map --> Lookup["A、B、C 各查一次表"]
  end
```

如果有 N 篇文档，每篇都扫一遍长度约为 N 的列表，仅这一项就有接近平方级的重复工作。三个线程各建一份表，初始化会重复三次，但文档数量翻倍时，建表次数不会跟着翻倍。下面是核心逻辑的简化版。

```typescript
type Page = { path: string; title: string; description?: string };
type Pair = [Page | null, Page | null];

let pending: Promise<Map<string, Pair>> | undefined;

async function neighbors(path: string, loadOrderedPages: () => Promise<Page[]>) {
	pending ??= loadOrderedPages().then((pages) => {
		const result = new Map<string, Pair>();
		for (const [i, page] of pages.entries()) {
			if (!result.has(page.path)) {
				result.set(page.path, [pages[i - 1] ?? null, pages[i + 1] ?? null]);
			}
		}
		return result;
	});
	return (await pending).get(path.replace(/\/$/, "")) ?? [null, null];
}
```

有两个细节决定结果能否复用。

- **缓存正在初始化的 Promise。** 首批四个请求一起进来时，如果等查询结束才写缓存，四个请求可能各建一份表。
- **保留原始导航语义。** 跳过目录占位符，父节点和子节点的 index 同路径时只计一次，重复路径取首次出现的位置。直接按文件名排序会改变读者看到的前后篇。

我把这段逻辑限定在预渲染阶段，开发服务和线上动态请求沿用原来的查询。每次构建结束时，索引就随进程释放。

### 3.3. 让 Vue 负责生成样板页，把剩下的工作缩小到一个 class

在一个 `/plan` 样本里，HTML 约 70 万个字符，左侧 `<aside>` 就占了 63 万个。这个站点默认展开整个分区。读者从 A 文章点到 B 文章，几百个目录项几乎原样保留，偏偏服务端每次都得再建一遍 Vue 组件树。

拿分区首页当样板有个好处。它已经有分区高亮，只需再点亮当前文章的链接，无须先熄灭另一篇文章。

**图 4　怎样复用这 63 万个字符，又不把上一篇的高亮带过来？**

```mermaid
flowchart TD
  Known{"命中链接和样式？"} -->|"是"| Patch["替换高亮 class"]
  Known -->|"否"| Full["Vue 渲染整棵侧栏"]
  Full --> Same{"仅高亮不同？"}
  Same -->|"是"| Record["记住样式供后页使用"]
  Same -->|"否"| Keep["保留原样，不缓存新规则"]
  Record --> Return(["输出本页侧栏"])
  Keep --> Return
  Patch --> Return
```

第一次见到某种样式时，这一页交付的仍是 Vue 的真实输出。只有后面的页面能用上刚才验证过的结果。具体做法分四步。

1. 分区首页照常走 Vue SSR，从 `app:rendered` 拿到侧栏里那段完整的导航 HTML，连同 Vue 片段标记一起保留。
2. 记录每个链接的路径、原始 class 及它在 HTML 里的起止位置。
3. 每种链接样式先让 Vue 真正渲染一页。只有 class 前后两段 HTML 和样板**逐字相同**，才记住这种样式的激活值。
4. 后续命中的页面用两次切片拼回导航，通过 [Vue](https://vuejs.org/guide/scaling-up/ssr.html) 的 `createStaticVNode` 输出。路径未命中、链接重复、片段结构不匹配，仍交给原组件。

```typescript
/** active 来自同一分区内已经过完整比对的 Vue 输出 */
const html = template.html.slice(0, link.start) + active + template.html.slice(link.end);
return () => createStaticVNode(html, 1);
```

离线核对了七个分区、十种样式组合，1,065 个正常子页都满足这个条件。这个数字衡量模板适用性，不能当作运行时命中次数。首批并发页面可能在模板就绪前就已经开始渲染。

这里有明确的使用边界。侧栏要对所有读者一致，激活态要能由路径决定。权限菜单、用户昵称、每页不同的计数都会影响缓存键。即使结构稳定，输出几百 KB 的 HTML 仍然需要复制、解析和写盘。这个方法省下的是组件树的重复执行。

## 4. 三轮实验，两次构建成功却不能上线

我用独立 Linux 云机固定了一份 1,073 个源文件的提交，保留原版完整的 `.output/public`。每次构建都记录外部计时、进程峰值常驻内存（RSS）、Nitro 的阶段日志，最后对照文件。下面四行是同一轮优化探索，各运行一次。

|  版本  | 整体构建  | Nitro 预渲染 | 峰值 RSS | 成功路由 | 404 |
| :----: | :-------: | :----------: | :------: | :------: | :-: |
|  原版  | 483.82 秒 |    388 秒    | 4.64 GiB |  3,314   | 103 |
| 第一版 | 193.55 秒 |    102 秒    | 4.58 GiB |  3,217   |  0  |
| 第二版 | 238.66 秒 |    126 秒    | 5.35 GiB |  3,320   | 103 |
| 第三版 | 210.04 秒 |    99 秒     | 4.95 GiB |  3,320   | 103 |

### 4.1. 第一版的零失败是怎么来的

有了内容库里的实际路径，我决定直接登记这些路径，关掉 `crawlLinks`，省去解析每份 HTML 的成本。Nuxt 和 Docus 还可以通过响应头让 Nitro 补生成 payload 和 raw 文件。

第一版 193.55 秒就跑完了，连失败路由都没了。我马上比了两份文件清单，发现旧版有 **52 个 HTML、51 个 payload** 没有出现在新版里。

其中 51 个是路径大小写别名，还有一个跳转页。比如 [大写 README](https://common.ruan-cat.com/plan/qq-bot/ops/README) 和 [小写 readme](https://common.ruan-cat.com/plan/qq-bot/ops/readme)，在 Linux 上可以是两个不同的静态文件。只按数据库里的规范路径建清单，会漏掉正文里仍在使用的写法。

继续检查正文，87 个页面中有 170 处链接仍然指向那些别名。关掉爬链以后，连错误的链接都不会被发现，自然也就没有了那 103 条报错。

**图 5　内容清单和爬虫各能找回哪些页面？**

```mermaid
flowchart TD
  subgraph Catalog ["内容库 · 按最终路径登记"]
    Rows["读取文档路径"] --> Canonical["规范路径 readme"]
    Rows --> Dotted["带点号的合法路径"]
  end
  subgraph Crawl ["原生爬虫 · 沿正文链接发现"]
    Links["解析页面链接"] --> Alias["历史别名 README"]
    Links --> Redirect["跳转入口"]
  end
  Canonical --> Queue["Nitro 路由队列"]
  Dotted --> Queue
  Alias --> Queue
  Redirect --> Queue
  Queue --> Files["分别写出静态文件"]
```

图里只画了能说明差别的入口。两边都会发现的同一路径，Nitro 只需要处理一次；大小写不同的路径则需要分别保留。

这次我保留了两个来源。数据库清单保证规范页面完整，原生爬链补上正文中实际存在的其他入口。两者还能互相补漏。Nitro 的爬虫会按扩展名过滤链接，像 [`candidate.archify`](https://common.ruan-cat.com/plan/2026-11-17-memorix-three-task-packages-review/candidate.archify) 这种带点的合法页面，显式登记以后才生成了 HTML 和 payload。

### 4.2. 第二版把 localFetch 分给三个线程

我希望尽可能保留 Nitro 的行为。路由规则、链接发现、错误收集和写盘继续由原来的主线程负责，只把最重的 `localFetch` 放进 [Node.js 工作线程](https://nodejs.org/api/worker_threads.html)。

**图 6　三个线程各自做什么，又把什么还给 Nitro？**

```mermaid
flowchart TD
  subgraph Main ["构建主线程"]
    Queue["Nitro 路由队列"] --> Pool["按路径和负载分配"]
    Collect["接收状态、响应头与正文"] --> Save["写文件并提取链接"]
    Save -->|"新路由"| Queue
  end
  subgraph Threads ["渲染线程池 · 各自持有模板和索引"]
    Alpha["线程 1 · Vue SSR"]
    Beta["线程 2 · Vue SSR"]
    Gamma["线程 3 · Vue SSR"]
  end
  Pool --> Alpha
  Pool --> Beta
  Pool --> Gamma
  Alpha --> Collect
  Beta --> Collect
  Gamma --> Collect
```

比如线程 2 刚生成 `/plan/qq-bot/ops/readme`，它手里已经有这篇文章的数据。稍后队列取到这页的 `_payload.json`，我就优先交给线程 2。这样既能把不同文章分开算，又能让同一篇文章的后续请求用上已有的缓存。

把这个想法落地，需要找到一个既能碰到预渲染器，又不会改到线上 Worker 的位置。Nitro 2.14.0 在 `prerender:init` 钩子里提供了临时渲染器。它打包完毕后还会从预定的入口加载 `localFetch` 和 `closePrerenderer`。这正好留出了插入调度器的位置。

下面是省略开关、导入和线程数校验后的接入代码。

```typescript
nitro.hooks.hook("prerender:init", (renderer) => {
	renderer.hooks.hook("rollup:before", (_, config) => {
		if (config.output.entryFileNames !== "index.mjs") {
			throw new Error("Nitro 预渲染入口已变化");
		}
		config.output = { ...config.output, entryFileNames: "renderer.mjs" };
	});
	renderer.hooks.hook("compiled", () =>
		copyFile(
			new URL("./docs-prerender/pool.mjs", import.meta.url),
			join(renderer.options.output.serverDir, "index.mjs"),
		),
	);
});
```

改的是这一次 Rollup 的输出配置。真实 SSR 服务端落在 `renderer.mjs`，临时 `index.mjs` 导出同名的两个函数。对外的 Cloudflare Worker 入口保持原样。这个接入点依赖具体版本，升级 Nitro 时要重新核对入口和响应约定。

线程池里有几个影响正确性的决定。

- 三个线程各加载一份服务端。七个分区入口广播给所有线程，保证每个线程都能拿到自己的侧栏样板。这里有意用少量重复渲染换取后续复用。
- 普通路由分给待处理请求较少的线程。把路径去掉 `/_payload.json` 后缀并转小写，作为分配线程的键。**发给渲染器的 URL 仍用原值**，不同大小写的静态文件也照常保留。
- 响应的状态码、状态文本和响应头传回主线程，正文用可转移的 `ArrayBuffer` 交回，避免再复制一整份大页面。
- 单项异常可能被并发队列收集后继续执行。线程池保留第一个异常，待 `closePrerenderer` 收完全部线程后再抛出。否则容易把线程崩溃当成普通漏页。

恢复爬链后，旧路径全部找回了，原有 103 条 404 也再次出现。可第二版依然没有通过。**1,120 个共同页面少了部分图标样式，日志里出现了 8,218 次图标加载失败。** 如果只比 `<main>` 和正文文本，我根本看不到 `<head>` 里的变化。

### 4.3. 第三版把图标装进构建产物

七个栏目图标的名字写在 TypeScript 数据里。检查生成的图标包，我发现自动扫描只收录了其中一个，其他六个依赖渲染时加载。第二版的错误日志没有留下底层异常，无法据此判断具体是网络还是线程初始化问题。更直接的解决办法是让这六个已知图标在构建时就准备好。

```typescript
import { docsSections } from "./app/utils/docs-sections";

export default defineNuxtConfig({
	icon: {
		clientBundle: {
			icons: docsSections.map(({ icon }) => icon.replace(/^i-(simple-icons|lucide)-/, "$1:")),
		},
	},
});
```

[Nuxt Icon](https://github.com/nuxt/icon) 在 SSR 和客户端都能利用这个包。第三版的图标失败和超时都降到了零，还补齐了原版四页缺少的样式。

我又用云端 Chromium 打开 `/plan` 和 `/skills`。每页选两种视口，各做一次禁用 JavaScript 的静态访问和一次启用 JavaScript 的水合检查。8 组检查全部通过，两页侧栏分别有 131 和 75 个图标，都拿到了样式，控制台没有出现水合警告。

### 4.4. 三个版本都能构建成功，凭什么选第三版？

同样是退出码 0，换成读者能看见的结果，三个版本就很好选了。

|       云机验收项       | 原版  | 第一版 |  第二版   |  第三版   |
| :--------------------: | :---: | :----: | :-------: | :-------: |
|       HTML 文件        | 1,123 | 1,074  |   1,126   | **1,126** |
|  相对原版丢失的 HTML   |   —   | **52** |     0     |   **0**   |
| 相对原版丢失的 payload |   —   | **51** |     0     |   **0**   |
|    图标加载失败次数    |   0   |   0    | **8,218** |   **0**   |
|    图标加载超时次数    |  24   |   24   |  **172**  |   **0**   |

第一版比第三版还快 16.49 秒，但会让旧链接失去目标。第二版与第三版的 HTML 数量完全相同，单看文件数也找不到缺失的图标。**先核对路径，再检查内容和样式，最后才有资格比较耗时。**

回到最初的云机基线，第三版整体用时减少 **56.6%**，预渲染用时减少 **74.5%**，峰值 RSS 增加了 0.31 GiB。两端的 Content 缓存命中都是零。第二版同时改了爬链和线程数，第三版又改变了图标加载方式，不能把全部收益记在某一个开关上。

## 5. 线上只有 74 秒，到底快了多少？

2026 年 12 月 15 日，我在 Cloudflare 的生产构建环境启用了这套方案。此时站点又多了一份技能文档。下面是连续四次生产构建的框架日志，时间单位为秒。

|       构建顺序       | Content 文件 | 成功路由 | Nitro 预渲染 | Nuxt 完整构建 |
| :------------------: | :----------: | :------: | :----------: | :-----------: |
| 优化前三次中的第一次 |    1,073     |  3,314   |     299      |      364      |
|        第二次        |    1,073     |  3,314   |     304      |      374      |
|        第三次        |    1,073     |  3,314   |     636      |      770      |
|      上线后首次      |    1,074     |  3,323   |    **74**    |    **136**    |

拿紧挨着的 636 秒算，可以写出 8.59 倍。但那次恰好慢得离谱，前两次只用了它一半左右。我选择三个样本的中位数作参照。

**图 7　把四段耗时从同一个零点画起，省下的时间集中在哪里？**

```mermaid
gantt
  dateFormat HH:mm:ss
  axisFormat %M:%S
  tickInterval 1minute
  section Nitro 预渲染
  历史中位数 304 秒 :renderBefore, 00:00:00, 304s
  上线后 74 秒 :renderAfter, 00:00:00, 74s
  section Nuxt 完整构建
  历史中位数 374 秒 :buildBefore, 00:00:00, 374s
  上线后 136 秒 :buildAfter, 00:00:00, 136s
```

横轴是从零开始的分、秒。分别看两组长条缩短了多少，再看两组缩短量之间只差了 8 秒。

- 预渲染从 304 秒降到 74 秒，少等 230 秒。耗时缩短 `(304 - 74) / 304 ≈ 75.7%`，按耗时倒数计算的速度达到原来的 `304 / 74 ≈ 4.11` 倍。
- Nuxt 完整构建从 374 秒降到 136 秒，少等 238 秒，耗时缩短 63.6%。预渲染这一项就解释了其中 230 秒的差额。

这也回答了一个容易被问到的问题。**三个线程怎么能跑出四倍的速度？** 原来每个请求都要重新做的查询、建树和组件渲染已经减少了。再加上不同构建机的波动，这组数据只能描述实际交付结果，不能用来推算三个线程的并行效率。

```log
Processed 2 collections and 1074 files in 22095.21ms (0 cached, 1074 parsed)
[docs] 已登记 1073 条文档路由
[docs] Nitro 预渲染线程数 3
Failed to prerender 103 routes
Prerendered 3323 routes in 1m 14s
Build complete in 2m 16s
```

如果关心的是推送后多久能看到新内容，还得看平台的计时。这次从创建任务到发布完成用了 **288.67 秒**。其中排队和初始化约 73 秒，执行构建命令约 138 秒，部署约 63 秒，其余还要克隆和安装依赖。以后即使能把预渲染缩到零秒，这次发布仍要等三分多钟。下一步就得分别看平台等待和静态资源上传了。

生产环境抽查了首页、七个分区、技能正文、payload、raw、大小写别名和带点号的文档，合计 14 个地址全部返回 200，提交响应头一致。把失败路径和状态码排序后再比较，103 条 404 与上一次生产构建完全相同。这些旧问题还在，不能把抽查成功说成全站没有坏链。

## 6. Vite 8 的 Environment API 还能再省多少？

做完生产验证，我又回头追问了一个问题。既然 [Vite 的 Environment API](https://vite.dev/guide/api-environment-frameworks.html#environments-during-build) 能编排多个环境，能否让它接手预渲染？

### 6.1. 先分清谁编译渲染器，谁执行渲染器

Vite 的 `createBuilder`、`builder.buildApp` 和插件的 `buildApp` 钩子都能参与生产构建。[Rollup 的 `generateBundle`](https://rollupjs.org/plugin-development/#generatebundle) 也能通过 `this.emitFile` 输出调度入口或静态资源。如果只想改进前面的入口接入方式，可以把复制线程池文件的步骤移到这个钩子里。

还有一个很容易漏看的选项。Nuxt 4.7.1 已提供实验性的 `server.builder: "vite"`，可以在 `nuxt generate` 时驱动 [静态页面生成](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/vite-server/src/prerender.ts)。但它仍要按路由调用构建好的 SSR 处理器，而且 [不支持本项目依赖的部分服务端能力](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/vite-server/src/index.ts#L204-L234)。切换过去会改变站点交付方式。

对这个版本更合适的实验，是保留 Nitro，只打开 Vite 的环境编排。根据 [Nuxt 的选项定义](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/schema/src/config/experimental.ts#L340-L359)，`parallelBuild` 默认开启，`viteEnvironmentApi` 还受兼容版本影响，另一个名字很诱人的 `nitroViteEnvironment` 则会被强制关闭。

**图 8　Vite 并行打包和 Nitro 并行渲染，分别发生在哪一步？**

```mermaid
flowchart TD
  subgraph Serial ["A · 正式版"]
    ClientA["编译客户端"] --> ServerA["编译 SSR 包"]
  end
  subgraph Parallel ["B · Environment API"]
    Builder["Vite buildApp"] --> ClientB["编译客户端"]
    Builder --> ServerB["编译 SSR 包"]
  end
  subgraph Render ["两组各自执行相同的预渲染流程"]
    Ready["打包完成"] --> Routes["Nitro 分发路由"]
    Routes --> Vue["三个线程逐页渲染"]
  end
  ServerA --> Ready
  ClientB --> Ready
  ServerB --> Ready
```

A、B 是分别运行的两次构建。B 组的 [并行逻辑](https://github.com/nuxt/nuxt/blob/v4.7.1/packages/vite/src/vite.ts#L134-L160) 让客户端和 SSR 两个包同时编译。下半段负责逐页执行 Vue 和生成数据的线程池，两组完全相同。

### 6.2. 只改一行，拿正式提交再跑一次

在同一台独立 Linux 云机上，A 组使用已上线的正式提交，B 组只在临时检出中加入以下配置。

```typescript
export default defineNuxtConfig({
	experimental: { viteEnvironmentApi: true, parallelBuild: true },
});
```

两组都用 Node.js 24.22.3、pnpm 12.28.0，串行执行，每组一次。每轮使用新的内容数据库，都解析 1,074 个文件，缓存命中为 0，都启用三个预渲染线程。

|      指标       |  A 正式版   | B 开启 Environment API |
| :-------------: | :---------: | :--------------------: |
| Vite 客户端打包 |   7.36 秒   |        9.62 秒         |
|  Vite SSR 打包  |   3.60 秒   |        10.30 秒        |
|     预渲染      |   124 秒    |         112 秒         |
|    整体耗时     |  239.81 秒  |       233.28 秒        |
|    峰值 RSS     |  5.85 GiB   |        5.14 GiB        |
| 成功路由 / 404  | 3,323 / 103 |      3,323 / 103       |

B 组日志里两个打包阶段确实重叠了，所以不能把两个耗时直接相加。最终少了 6.53 秒，约 2.7%。Content 解析和 Nitro 打包本身都有波动，一次实验不足以证明并行编译带来了稳定收益。

我最后没有上线 B 组，还有一个更具体的原因。两次构建的路径集合相同，严格对照却有三处变化。一篇文章的 HTML 和对应 payload 里，一段 JavaScript 的文本不变，高亮 span 从 111 个变成 26 个。另一份 payload 中，导航的七个显式 `undefined` 属性变成了缺省。后者序列化成 JSON 后相同，前者仍需要排查。这个对照也不足以证明高亮变化一定由 Environment API 引起。

## 7. 我现在怎样验收一次构建优化

最容易误读的结果，是两个构建都返回 0。Docus 的配置允许部分预渲染失败，第一版甚至可以靠少发现链接得到一个更好看的失败计数。现在我会在独立云机上保留旧产物，再用相同输入运行候选方案。

```bash
pnpm install --frozen-lockfile
unset DOCS_FAST_PRERENDER DOCS_PRERENDER_WORKERS
pnpm --filter @ruan-cat/common-docs run build
baseline=$(mktemp -d)
cp -a site/.output/public "$baseline/public"

DOCS_FAST_PRERENDER=1 DOCS_PRERENDER_WORKERS=3 \
  pnpm --filter @ruan-cat/common-docs run build
node site/test/compare-prerender.mjs "$baseline/public" site/.output/public
```

这里的两个环境变量和对照脚本是本项目自己实现的。上面是复查快速模式的流程，Environment API 的 A/B 则需要两组都打开快速模式。移植到其他站点时，我建议保留下面四层检查。

1. **先比路径集合。** 对 HTML、payload 和 raw 分别做差集，保留大小写和子目录。递归枚举时检查是否为普通文件，我就碰到过以 `.md` 结尾的目录。
2. **再比数据与页面。** 用 Nuxt 使用的 `devalue` 解码 payload，只去掉构建 ID 和预渲染时间。保留页面取数键、导航和上下篇。另查标题、跳转目标、正文链接及头部图标选择器。
3. **对差异做浏览器核验。** 在第一轮优化的原版与第三版对照里，3,311 个受检文件没有丢失，新增 6 个，严格比较仍标出了 4 个变化。它们来自两页 Shiki 样式规则顺序及对应 payload 哈希。我在 Chromium 中禁用页面脚本和外网，分别切换浅色、深色，逐个比较两页共 629 个代码 span 的文本、前景色、背景色、字体样式、字重和文本装饰，结果一致。这个结论只适用于这两页，不能替上一节 111 变 26 的另一次实验背书。
4. **上线后核对版本。** 用实际返回的提交和 Worker 版本响应头确认流量已经落到新产物，再看静态访问、浏览器水合、失败路由和平台阶段耗时。只拿到 200 也可能读到了上一版缓存。

如果再做一次，我会从第一天就保存完整产物。**最让我后怕的是，那一版最先跑进 200 秒的实现，也恰好是会让 170 处链接失去目标的实现。** 有了逐路径对照，我才敢把导航复用、SQL 索引和真正的多线程渲染一起放到生产环境。

74 秒是这次 1,074 份内容的实测结果。到 5,000 份内容时，完整侧栏仍然得写进每一份 HTML，线程也会各占一份内存。下一次我会先测量生成的总字节数、峰值内存和导航变化影响的页面范围，再决定是否值得做跨构建的增量渲染。
