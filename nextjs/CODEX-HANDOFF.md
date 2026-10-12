# SITE-016 — Codex 新会话接手总览

> 本文件是新会话入口。最近完成 2026-09-24 首页宣传图与支付标识优化，已重新构建并复验生产预览。最新实现、验收结果与两项已知旧问题见第 13 节；第 12 节是本轮优化之前的接手检查。

## 1. 阅读顺序

1. 项目 `AGENTS.md`：Next.js 16 的本机文档阅读要求。
2. 本文件：当前状态、文件地图、接手步骤与后续边界。
3. `DESIGN-HANDOFF.md`：当前设计系统、页面实现、签名元素与硬约束。
4. `HANDOFF.md`：优先阅读顶部“最新交接（2026-09-24）”；2026-09-23 和 2026-08 部分为历史记录。
5. 根据本轮任务读取具体源码；涉及 Next.js API 时先查 `node_modules/next/dist/docs/`。

新会话提示词：`CODEX-START-PROMPT.md`。
`PROMPT-DESIGN-UPGRADE.md` 是已经执行的首轮任务，不是待执行清单。

## 2. 项目定位

| 项目 | 值 |
|---|---|
| 站点 | SITE-016 / Chainline Supply / 骑行配件电商 |
| 工作目录 | `D:\site-factory\sites\site-016-cycling-accessories\nextjs\` |
| 端口 | 3216 |
| 预览地址 | `http://localhost:3216` |
| 最近核实的版本 | Next.js 16.3.1、React 19.2.8、Tailwind 4.3.3、Zustand 5.0.14、Framer Motion 11.18.2 |
| 产品 | 180 件，6 分类各 30；本地图片 1150 张 |
| 地区 | 美国境内；配送规则来自 `config/site.ts` 与政策页 |
| 当前设计 | 精密骑行目录 × 编辑式产品陈列 |

上次预览使用生产服务。进程可能随会话或机器状态结束；新会话必须实际检查，不能沿用“服务运行中”或旧 PID。

## 3. 已完成的工作

- 修复 Tailwind 扫描污染导致的 CSS 编译 500。
- 修复字体实际应用：Syne / Archivo 正常渲染，替代误用的系统字体。
- 升级首页真实商品 Hero、分类目录、大图轮播、选购指引、路线签名与错位选品。
- 调整底部 Dock、Header、Footer、Cookie、Toast 及移动布局。
- Shop/Search 支持清晰筛选、排序、24 件分批加载、无结果恢复；全部产品可浏览。
- 商品卡使用轮形展示；单变体快捷加购、多变体选择选项；详情图库固定 72px 缩略图并支持横向滚动。
- 修复选择数量 3 却只入车 1 的问题；完善购物车键盘、焦点、滚动和结账字段校验。
- 升级 About、Contact、FAQ、登录、注册、账户、404/error。
- 9 个政策页采用服务端目录与共享阅读版式；修复残缺数字，对无来源的期限采用非数字说明。
- 移除未经证实的品牌数、合作关系、测试公里数、创始故事、路线成绩等宣传。
- 商品展示层屏蔽缺乏描述依据的推断规格，原产品数据文件未批量重建。
- 修正验收脚本中的旧模拟赛车分类，保留 153 项结构检查与 36 个路由检查。
- 2026-09-24：首页 Hero 与 Ride guide 使用两张本地生成的品牌宣传图；真实商品图单独保留在商品入口、轮播及目录中。支付标识改为本地品牌 SVG，统一比例与响应式排列。

## 4. 功能状态与真正的待办

这些事项不是新一轮的自动执行授权，需结合用户给出的目标安排：

| 领域 | 当前实际状态 | 后续可能工作 |
|---|---|---|
| 购物车 | Zustand 本地持久化，数量、变体、增减、删除、抽屉工作正常 | 后端购物车/库存同步 |
| 结账 | 本地三步表单，校验、配送选择、摘要与清空购物车已复验 | 真实支付、订单、库存、税费与履约服务 |
| 认证 | 现有 `/api/auth/*` 为 Mock API | 真实账户、会话、密码流程 |
| 联系 | Prepare email → Open email app，生成 mailto 草稿 | 如需站内发送，接入真实邮件后端 |
| 公司资料 | 地址、电话等尚需业务方确认 | 同步核实 config、页面及 JSON-LD 的资料 |
| 商品数据 | 来自真实品牌的本地目录；旧生成器存在推断材质/规格、分类疑点和截断描述 | 依据原品牌资料逐条校对，再修改生成逻辑与派生数据 |
| 部署 | 本地生产构建通过 | 按明确部署目标接入环境、域名与服务 |

`audit-deep` 全绿证明它覆盖的结构检查通过，不等于产品事实、公司资料、真实支付或认证服务已全部核实。

## 5. 文件地图

以下路径相对项目工作目录：

| 路径 | 用途 |
|---|---|
| `app/page.tsx` | 8 区段首页，含 FeaturedCarousel / ElevationProfile |
| `app/globals.css` | token、字体桥接、共享组件样式、签名元素、响应式与减少动效兜底 |
| `app/layout.tsx` | next/font、根 metadata、Organization/Store JSON-LD、全站组件 |
| `components/layout/Header.tsx` | 顶部工具栏、搜索、底部 Dock |
| `components/layout/Footer.tsx` / `CookieBanner.tsx` | 页尾和必要 Cookie 提示 |
| `components/product/ProductCard.tsx` | 轮形商品卡、快捷加购/选项入口 |
| `app/shop/page.tsx` / `app/search/page.tsx` | 筛选、排序、搜索、分批加载、静态 H1 fallback |
| `app/product/[id]/page.tsx` | 产品 SSG、metadata、JSON-LD、动态不存在产品的 redirect |
| `app/product/[id]/ProductDetailClient.tsx` | 图库、变体、数量、购买、相关产品 |
| `components/cart/CartDrawer.tsx` / `app/cart/page.tsx` | 顶部下拉购物车与购物车页面 |
| `app/checkout/page.tsx` | 三步游客结账、本地校验与摘要 |
| `lib/store/cart.ts` / `auth.ts` | 持久化购物车与账户状态 |
| `lib/catalog.ts` | 显式选品 ID、分类名称与目录排序 |
| `lib/product-presentation.ts` | 规格展示依据过滤、描述呈现 |
| `components/ui/FormField.tsx` / `Toast.tsx` | 表单标签/错误与 live region 通知 |
| `components/layout/PolicyDocument.tsx` | 从实际 H2 生成服务端政策锚点目录 |
| `components/animations/` | RevealOnScroll / MagneticButton |
| `config/site.ts` | 品牌、联系方式、配送费率、退货窗口、导航配置 |
| `lib/data/products.ts` / `raw-products.json` | 派生目录与原始抓取资料 |
| `regenerate-products.cjs` | 产品生成流程；数据校对时与输出一起检查 |
| `app/api/` | products / categories / search / Mock auth |
| `app/sitemap.ts` / `app/robots.ts` | 搜索引擎入口 |
| `audit-format.cjs` / `audit-deep.cjs` / `check-routes.cjs` | 本地结构、数据与 HTTP 回归 |

### 设计任务可用技能

本轮涉及设计时，可直接读取本地技能文件；按需使用，不必在每次接手时重跑整套设计审计：

- 主技能：`D:\site-factory\.agents\skills\redesign-existing-projects\SKILL.md`
- 反模板：`D:\site-factory\.agents\skills\design-taste-frontend\SKILL.md`
- 视觉标准：`D:\site-factory\.agents\skills\high-end-visual-design\SKILL.md`
- 无障碍：`D:\site-factory\.agents\skills\frontend-design-skills\accessibility\SKILL.md`
- 排版：`D:\site-factory\.agents\skills\frontend-design-skills\web-typography\SKILL.md`

技能的通用建议服从本站固定配色、字体、资源和签名元素约束。

## 6. 必须维持的约束

1. 零编造评价、评分、用户数、销量、合作关系、测试成绩或品牌故事。
2. 产品图片只使用本地 `/products/`；不得跨产品错配或引入 CDN/远程图片资源。
3. 品牌：Slate `#1B2A41` / Sand `#F6F3EC` / Burnt Orange `#C75000`；Syne + Archivo。
4. 保持并强化 `chainline-band` / `dock-nav` / `lane-stripe` / `wheel-frame` / `elevation-path`。
5. 禁四等分网格；UI 圆角 6/10px；缓动统一 `cubic-bezier(0.32, 0.72, 0, 1)`。圆轮与链节点属于签名几何。
6. 不新增 `loading.tsx`；页面 Suspense fallback 保留静态 H1；动态 404 继续核验状态码与初始 HTML。
7. 维护 API、canonical、noindex、JSON-LD、sitemap、购物车/结账行为与可访问性。
8. 本轮不涉及数据时，不批量重写 products.ts；数据任务必须有来源依据并核验图片、SKU、变体和价格。
9. 每次代码改动后执行 tsc + audit-format；涉及页面、交互、SEO 或数据的改动补充对应回归。

## 7. 接手与启动

先读文档和源码，再查看端口，不要直接结束未知进程。PowerShell 示例：

```powershell
Get-NetTCPConnection -LocalPort 3216 -State Listen -ErrorAction SilentlyContinue | ForEach-Object {
  Get-CimInstance Win32_Process -Filter "ProcessId = $($_.OwningProcess)" | Format-List ProcessId,CommandLine
}
```

确认端口空闲，或确认并停止本站原服务后，在项目工作目录启动开发服务：

```powershell
node node_modules/next/dist/bin/next dev -p 3216
```

生产验证按顺序运行，构建时先停止本站服务：

```powershell
node node_modules/next/dist/bin/next build
node node_modules/next/dist/bin/next start -p 3216
```

Codex 终端工具应设置正确 workdir。预览不仅检查 HTTP 200，还应实际点击筛选/搜索/购物车，确认客户端 JS 正常执行。

## 8. 高优先级踩坑记录

- **Tailwind**：保持 `source(none)` 和明确 `@source` 范围；新增源码目录时补精确路径，别恢复全工作区扫描。
- **字体**：next/font 变量为 `--font-syne` / `--font-archivo`。新组件用 `font-display` / `font-body`，别恢复有歧义的 font-[var(...)]。
- **开发源**：保留 `allowedDevOrigins: ['127.0.0.1']`；否则可能 HTML 正常、JS 资源被 Next 16 拦截。
- **减少动效**：保留 `.reveal-on-scroll` 的 CSS 可见兜底，确保屏外内容不被 SSR opacity:0 隐藏。
- **Grid + 横向滚动**：子项 `min-width: 0`；FAQ 的 320px 溢出曾由此引起。
- **404**：不存在产品使用 `redirect('/404')`；最终须为 404 + noindex + 静态 H1。
- **产品 JSON**：使用 `JSON.stringify` 生成；解析数组结束位置取第一个 `\n];`，不要误碰后面的 categories。
- **存储兼容**：`apex-cart` / `apex-auth` / `apex-cookie-consent` 是现有 key，改名需兼顾已有数据。
- **Git**：根 `D:\site-factory\.gitignore` 的 `sites/` 规则会忽略本站。已用 git check-ignore 核实；git status 为空不能证明改动受版本控制保护。备份、提交或调整忽略规则按用户要求执行。
- **临时工具**：浏览器脚本、依赖和截图在 Temp，不保证跨机器/清理后可用。先确认存在，缺失则恢复等价检查，不把历史结果当成本次执行结果。

## 9. 首轮完整验收基线（2026-09-23，历史）

以下为上一轮真实执行结果，新会话需要区分历史基线与本轮结果：

| 检查 | 基线 |
|---|---|
| TypeScript | 0 错误 |
| Production build | 211/211 静态页面，含 180 个产品 SSG |
| audit-format | 153/153 |
| audit-deep | 0 ISSUES / 0 WARNINGS |
| check-routes | 36/36，已使用六个骑行分类 |
| render | 12/12，DOM H1=1，响应 HTML 有静态 H1，含静态/动态 404 |
| 响应式 | 22 页 × 320/390/768/1366/1440px = 110 次通过 |
| 交互/数据 | 26 项通过 |
| 购物/结账旅程 | 14 项通过 |
| axe 自动检查 | 22 页 + 3 个关键状态，0 违规 |
| 浏览器资源/错误 | 抽查外部页面资源 0、运行错误 0 |

项目内命令，在项目工作目录执行：

```powershell
node node_modules/typescript/bin/tsc --noEmit
node audit-format.cjs
node audit-deep.cjs
node check-routes.cjs
```

本机浏览器验证入口：

```powershell
node "C:\Users\app\AppData\Local\Temp\opencode\check-render-final.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\final-browser.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\journey.cjs"
```

不要使用 `npx tsc`。验收失败需定位原因，不能删断言或改预期掩盖回归。

## 10. 截图与验证证据

当前宣传图优化的证据目录：
`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\campaign-20260924\evidence\`

首轮历史证据目录：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\evidence\`。本轮已独立留档，没有覆盖首轮文件。

- 最近重新渲染：`preview-home-desktop.png`、`preview-home-mobile.png`、对应 `-full.png`。
- 完整验收截图：`final-home-desktop-full.png`、`final-home-mobile-full.png`。
- 验证结果：`final-browser.json`、`journey.json`、`render-final.json`。
- `audit.json`、无 final/preview 前缀的初始截图为升级前证据；`after-*` 含阶段性截图，不能替代最新视图。
- 当前重新渲染工具：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\campaign-20260924\preview.cjs`。会滚动触发 reveal，等待图片 decode，再截图到本轮目录。

## 11. 新会话的首次回复

先完成阅读和接手检查，简要报告：实际运行状态、最近基线、发现的差异、当前任务边界。若用户尚未给出后续目标，询问下一轮要处理的具体事项；不要把首轮已完成升级自动重做。

## 12. 接手核验（2026-09-24，本轮实际执行）

- 已按顺序阅读四份交接，检查首页、商品目录/搜索、商品详情、购物车、结账、Mock 认证及 Contact 的相关源码；应用源码未修改。
- 3216 实测监听 PID 为 `12416`，命令为 `node node_modules/next/dist/bin/next start -p 3216`。响应首页与本项目 `.next/server/app/index.html` 字节一致，build ID 为 `s1GbQeJjnZH-LyzNWxLs0`，静态脚本均匹配本地构建。沿用该服务，未停止或切换；下次仍须重新核对 PID。
- 已核实安装版本与第 2 节一致；180 产品、六分类各 30、1150 个独立本地图片引用，磁盘文件 1150 个，无缺失或远程产品图引用。
- 已打开并查看首页桌面/移动端、商城和商品详情，实际执行筛选、搜索、数量入车、购物车键盘与持久化、三步本地结账等交互。

| 本轮执行项 | 实际结果 |
|---|---|
| TypeScript | `node node_modules/typescript/bin/tsc --noEmit`，退出码 0 |
| audit-format | 153/153，0 FAIL |
| audit-deep | 0 ISSUES / 0 WARNINGS（结构审计） |
| check-routes | 36/36 |
| render | 12/12；静态 H1、功能页 noindex、静态/动态最终 404 通过 |
| 响应式 | 22 页 × 5 宽度 = 110 次通过；H1 使用 Syne |
| 交互/数据 | 26 项通过，含 API、canonical、JSON-LD、180 商品 sitemap、Mock 认证及 mailto 草稿 |
| 购买旅程 | 14 项通过，含数量 3 入车、焦点圈定、Esc、表单校验及完成后清空购物车/保留摘要 |
| axe | 22 页 + 3 个购买状态，0 违规 |
| 资源/运行 | 脚本覆盖范围内外部页面资源 0、浏览器运行错误 0 |
| 生产构建 | **本轮未重跑**；211/211 仍为 2026-09-23 的历史验收结果 |

未发现上述覆盖范围内的新回归。现有边界仍在：认证 Mock、支付/订单为本地流程、Contact 仅准备 mailto；结账税额源码为固定 8% 估算，真实税务计算未接入。产品源数据仍有旧推断规格/材质和分类疑点；公司资料仍待核验。`git check-ignore -v package.json` 再次确认根 `.gitignore:35:sites/` 生效，未提交或调整 Git 忽略规则。

本轮证据独立保存，未覆盖第 10 节的历史证据：
`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\takeover-20260924-132020\evidence\`

- `command-results.json`：本轮 tsc、格式、数据和路由命令结果。
- `render-final.json`、`final-browser.json`、`journey.json`：本轮浏览器结果。
- `home-desktop-current.png`、`home-mobile-current.png`：含初访 Cookie 的当前首页截图。
- `final-home-*-full.png`、`final--shop-desktop.png`、`final--product-saddle-pack-2-5l-desktop.png`、`after-drawer-mobile.png`、`after-checkout-*-mobile.png`：本轮页面与购买状态截图。

浏览器脚本使用原有工具的独立副本；仅重定位 render 脚本的依赖/输出路径，断言未修改。此接手检查之后的宣传图优化见下一节。

## 13. 最新实现：宣传图与支付标识（2026-09-24）

### 本轮改动

- `app/page.tsx`、`app/globals.css`：Hero 使用晨光海岸公路骑行宣传图，Slate 遮罩保证文本可读；保留真实 Frame bag 小入口，桌面放在右上方以避开骑行主体。手机单独调整取景位置，主 CTA 仍在首屏可见。
- Ride guide 使用同系列的出发前骑行场景，移除旧图片对应的商品链接/商品说明，改为通用编辑式图注。生成场景不与商品 SKU、品牌、价格绑定，不作为真实商品照片。
- `components/ui/PaymentIcons.tsx`：六种支付标识使用 Active Merchant / Shopify Payment Icons 原始 SVG。统一比例与 6px 容器；桌面六枚一行，480px 以下三枚两行。Footer 与 Checkout 共用组件，无新增支付能力。
- 图片和标识全部本地提供：两张宣传图位于 `/products/editorial/`，六个 SVG 位于 `/products/payment-marks/`。原目录仍是 180 产品、6 分类各 30、1150 张真实商品图；产品数据没有修改。
- Hero 原图是已压缩的 1642×958 WebP（184,818 bytes）。使用 `preload` + `unoptimized` 直接服务该文件，避免手机竖向 cover 裁切时 Next 按视口宽度选择小图而放大变糊。Guide 为 1173×1341 WebP（346,850 bytes），仍使用响应式图片优化。
- 完整生成提示词、来源、文件位置及支付标识许可见 `docs/campaign-assets.md`、`docs/payment-icons-license.txt`。

### 本轮最终生产复验

| 检查 | 实际结果 |
|---|---|
| 每次代码修改后的 tsc / audit-format | 均通过；最终 tsc 0 错误、153/153 |
| Production build | **本轮重新执行并通过 211/211** |
| audit-deep / routes / render | 0 问题 / 36/36 / 12/12 |
| 响应式 / 常规交互 / 购买旅程 | 110 / 26 / 14 项通过 |
| axe | 22 页 + 3 个关键购买状态，0 违规 |
| 页面资源与浏览器运行错误 | 覆盖范围内均为 0 |
| 新增本地资源 HTTP | 8/8 返回 200；SVG 无脚本或外部引用 |
| 手机 Hero 图片 | 实测直接加载本地 WebP，naturalWidth=1642、naturalHeight=958 |
| 变更 TSX 的补充 lint | 使用 Next 16 原生 core-web-vitals 配置通过；项目旧配置的问题见下 |

最终留存生产服务：PID `5436`，`node node_modules/next/dist/bin/next start -p 3216`；build ID `7F8v-NRmoHp_ZTrRiYbTe`。下次接手必须重新核对进程，不直接沿用 PID。

最新证据：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\campaign-20260924\evidence\`。包含 `production-build-final.log`、`routes.log`、`audit-deep.log`、`render-final.json`、`final-browser.json`、`journey.json`、`preview-home-desktop.png`、`preview-home-mobile.png` 和全页/购买旅程截图。本轮修改前的六个文件另存于其上级目录的 `before-campaign.zip`；这不是整个项目的 Git 备份。

### 本轮发现但未修改的旧问题

1. `eslint.config.mjs`（2026-08-10 旧配置）使用 `FlatCompat` 加载已是 flat config 的 Next 16 配置，直接运行 ESLint 会报循环结构序列化错误。本轮未修改项目 lint 配置；以临时原生 `core-web-vitals` 配置检查了两份变更 TSX，没有关闭规则。
2. Shop 快速连续操作存在旧导航竞态（该源文件仍为 2026-09-23 版本）：从 `components-bits` 分类点击 All accessories 后，若不等分类切换完成立即排序，排序读取旧 `currentCat`，URL 回到 `cat=components-bits&sort=price-low`，实际共 30 件、Load more 后 30 件。已实际复现，未改商城逻辑。常规回归在 All accessories 后明确等待 URL 无 `cat` 且计数为 180，再排序/加载；保留全部原断言及 48 件预期。修改的是本轮临时脚本副本，首次失败记录保存为 `browser-first-run.json`。此通过结果不代表快速连续操作竞态已修复。

Mock 认证、本地结账/固定估税、mailto、公司与商品资料核验、Git 忽略等既有边界继续保留。
