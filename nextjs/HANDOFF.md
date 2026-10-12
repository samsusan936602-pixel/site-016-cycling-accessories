# Site-016 Chainline Supply — 交接文档

> Codex 新会话入口：[CODEX-HANDOFF.md](./CODEX-HANDOFF.md)。可复制提示词：[CODEX-START-PROMPT.md](./CODEX-START-PROMPT.md)。服务进程需在新会话实际检查；下文运行状态和验收数字均注明其历史轮次。

## 项目概述

**站点**: Site-016 Chainline Supply — Cycling Accessories 独立站
**框架**: Next.js 16.3.1（Turbopack）+ React 19.2.8 + Tailwind 4.3.3 + Zustand 5.0.14 + Framer Motion 11.18.2
**目标市场**: 美国（仅美国境内发货）
**预览**: `http://localhost:3216`（端口 3216；2026-09-24 宣传图优化后已重新构建并留存本站生产服务）
**项目路径**: `D:\site-factory\sites\site-016-cycling-accessories\nextjs\`

---

## 快速启动

```powershell
# 查看占用 3216 的进程；确认属于本站后，再按其 PID 停止或切换。
Get-NetTCPConnection -LocalPort 3216 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Get-CimInstance Win32_Process -Filter "ProcessId = $($_.OwningProcess)" | Format-List ProcessId,CommandLine }
# 以下启动命令应在端口已空闲时运行。
Start-Process -FilePath "node" -ArgumentList "node_modules/next/dist/bin/next","dev","-p","3216" -WindowStyle Hidden -WorkingDirectory "D:\site-factory\sites\site-016-cycling-accessories\nextjs"
Start-Sleep -Seconds 30
node -e "const http=require('http');const req=http.get({hostname:'127.0.0.1',port:3216,path:'/',timeout:30000},res=>{console.log('HOME:',res.statusCode);process.exit(0)});req.on('timeout',()=>{console.log('TIMEOUT');req.destroy();process.exit(1)});req.on('error',e=>{console.log('ERROR:',e.message);process.exit(1)})"
```

> 注意：依赖以当前 package-lock.json 为准；不要复制旧 Next 15 目录覆盖 Next 16。通过 127.0.0.1 使用 dev 时，依赖 next.config.ts 的 allowedDevOrigins 回环地址配置。当前生产服务需先停止再启动 dev。

---

## 当前状态：前端升级与生产模式复验完成

### 最新交接（2026-09-24，宣传图与支付标识）

已按用户要求完成两张非商品宣传图的生成与接入：Hero 为晨光公路骑行场景，Ride guide 为出发前骑行场景。真实商品照片、产品数据及图片对应关系保留；Hero 的真实商品入口移到桌面右上方以避开背景主体。手机独立取景，Hero 直接服务约 180 KB 的高清 WebP，避免自动小图放大导致模糊。

六个支付标识使用 Active Merchant / Shopify 原始 SVG，统一尺寸、留白、6px 容器与移动端三列两行布局；Footer 和 Checkout 同步生效。本轮仅更新标识视觉，未接入真实支付。资源均保存在本地 `/products/editorial/` 与 `/products/payment-marks/`，生成提示词和许可见 `docs/campaign-assets.md`。

最终实测：每次代码修改后 tsc 0 错误、audit-format 153/153；本轮生产构建 **211/211**；audit-deep 0 问题；routes 36/36；render 12/12；110 次响应式、26 项常规交互、14 项购买旅程通过；22 页 + 3 个状态 axe 0 违规；覆盖范围内浏览器运行错误/外部页面资源为 0。新增 8 个本地资源 HTTP 200。生产服务 PID `5436`，build ID `7F8v-NRmoHp_ZTrRiYbTe`，下次操作前须重新确认。

已另行记录两项原有问题：项目旧 ESLint 的 FlatCompat 配置与 Next 16 不兼容；商城分类切换尚未完成便立即排序时存在旧分类被带回 URL 的竞态。本轮没有修改这两处源码。变更 TSX 用临时原生 Next 16 规则检查通过；常规浏览器回归加入等待分类完成的条件，保留所有原断言，并留存首次失败记录。详见 [CODEX-HANDOFF.md 第 13 节](./CODEX-HANDOFF.md#13-最新实现宣传图与支付标识2026-09-24)。

最新证据：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\campaign-20260924\evidence\`。三份交接已同步；原首轮及本轮开始时的接手记录继续作为历史保留。

### 接手复验（2026-09-24，未修改应用源码）

已按顺序读取四份交接并核对源码、安装版本、端口与实际浏览器表现。3216 的 PID `12416` 运行 `next start -p 3216`；响应首页与本项目构建 HTML 完全一致，build ID `s1GbQeJjnZH-LyzNWxLs0`。沿用已核实服务，未停止或切换，下次接手仍须重新查进程。

本轮实际执行：tsc 退出码 0；audit-format 153/153；audit-deep 0 问题/0 警告；routes 36/36；render 12/12；110 次响应式、26 项交互/数据、14 项购买旅程通过；22 页及 3 个购买状态 axe 0 违规，覆盖范围内浏览器运行错误与外部页面资源均为 0。180 产品、六分类各 30、1150 张本地图与交接一致。未发现覆盖范围内新增回归。

**本轮没有重跑生产构建；211/211 仍属于下方 2026-09-23 历史验收。** 认证、支付/订单、mailto 和待核验资料边界保持；补充确认结账税额使用固定 8% 前端估算。根 Git 忽略规则仍覆盖 `sites/`。本轮仅更新接手记录，下一轮工作目标由用户提供。

独立证据目录：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\takeover-20260924-132020\evidence\`。详细执行范围及证据索引见 [CODEX-HANDOFF.md 第 12 节](./CODEX-HANDOFF.md#12-接手核验2026-09-24本轮实际执行)。原历史证据未覆盖。

### 首轮设计升级交接（2026-09-23，历史记录）

用户确认“精密骑行目录 × 编辑式产品陈列”审计方案后，完成首页、目录、搜索、商品、购物车、结账、辅助页面、9 个政策页和共享组件升级。完整设计规则见 DESIGN-HANDOFF.md。

#### 本轮关键变更

- **编译修复**：Tailwind 改为 source(none) + 明确 app/components/lib TS/TSX 范围，解决非法候选类污染导致的 CSS 编译 500。
- **字体修复**：next/font 变量改为 --font-syne / --font-archivo；font-display / font-body 与 CSS alias 接通。旧 H1 实际为 Segoe UI Black 的问题已修复。
- **Next 16 开发访问**：allowedDevOrigins 允许 127.0.0.1；避免“HTML 200 但脚本被拦截、按钮无响应”的假正常状态。
- **首页**：真实商品主视觉、可见首屏 CTA、编辑式分类、商品大图轮播、差异化 Guide/Standards、无虚构成绩的海拔曲线、显式选品。
- **导航**：6/10px 底部 Dock；手机保留文字；目录、分类、商品、搜索统一高亮 Shop 区段，分类链接作为快捷入口；Cookie 条与 Dock 分层。
- **目录**：分类/排序 URL 同步；24 件一批 Load more；全 180 件可达；移动双列、桌面三列；SSR 初始显示商品。
- **ProductCard**：轮形产品图、弱化装饰、触屏常显操作、单变体 Quick Add / 多变体选择选项，交互不再嵌套在链接内。
- **商品详情**：72px 可滚动图库缩略图；购买操作前置；所选数量进入 addItem；同类推荐 3 件。
- **购物车**：顶部下拉 + 85dvh 上限 + 内容滚动 + 固定摘要；背景 inert、焦点圈定、Esc、焦点恢复；Toast live region。
- **结账**：完整 label、autocomplete、逐字段校验、步骤焦点、standard/express 选择与地区条件；提交后摘要保留，购物车清空，敏感输入不写入购物车持久化。
- **内容真实性**：移除未核实品牌数、测试公里数、合作关系、创始故事与路线成绩。Contact 改为真实 mailto 草稿，完成页去掉虚构“邮件已发送”。
- **展示数据防护**：lib/product-presentation.ts 仅展示描述支持的规格；隐藏旧导入推断的材质与泛化参数；源 products.ts / API 数据内容未修改。
- **政策/辅助页**：服务端 PolicyDocument 自动提取 H2 生成锚点目录；手机折叠目录；FAQ 搜索与 aria-expanded；FAQ 独立 canonical /faq；About、Contact、登录、注册、账户、404/error 统一版式。
- **残缺政策数字**：标准 3–5 / express 1–2 天来自旧 FAQ；退款 5–10 来自既有完整条款与交接。无依据的残缺期限改为处理流程或联系支持说明，未推测补数。
- **动效**：统一贝塞尔、延迟封顶、减少动效模式 CSS 可见兜底。SSR opacity:0 不再使减少动效模式下屏外内容永久隐藏。
- **验收脚本**：check-routes.cjs 的旧模拟赛车分类替换为六个实际骑行分类；与 audit-format.cjs 一起在失败时返回非零退出码。原有 153 项结构断言保留。

#### 本轮生产验证

| 项目 | 结果 |
|---|---|
| TypeScript | 0 错误 |
| next build | 211/211 静态页面，180 产品 SSG |
| audit-format | 153/153 PASS |
| audit-deep | 0 ISSUES / 0 WARNINGS |
| check-routes | 36/36 |
| render | 12/12，DOM H1=1，响应 HTML 静态 H1 完整 |
| 404 | 未知页面 404；不存在产品跳转 /404，最终 404 + noindex + H1 |
| 响应式 | 22 页 × 320/390/768/1366/1440 = 110 次通过 |
| 浏览器交互/数据 | 26 项通过，含六分类各 30、UI/API 排序、加载更多、搜索、FAQ、邮箱草稿、注册/登录、JSON-LD、sitemap |
| 购买旅程 | 14 项通过，含数量 3 入车、持久化、Modal 键盘、三步结账、完成摘要 |
| axe | 22 页 + 抽屉/结账 Shipping/Payment 三状态，0 违规 |
| 资源/控制台 | 抽查外部页面资源 0，浏览器错误 0 |

```powershell
node node_modules/typescript/bin/tsc --noEmit
node audit-format.cjs
node audit-deep.cjs
node check-routes.cjs
node "C:\Users\app\AppData\Local\Temp\opencode\check-render-final.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\final-browser.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\journey.cjs"
```

最后三项为本机项目外 Playwright/Chromium 工具，路径与依赖说明见 DESIGN-HANDOFF.md。JSON 结果、前后截图位于 `C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\evidence\`。

#### 重要边界与后续工作

- 认证 API 仍为原有 Mock，支付仍为本地前端流程；本轮通过的是交互回归，不代表真实支付接入完成。
- Contact 的 Prepare email → Open email app 是真实邮箱草稿流程，实际发送由用户邮箱应用完成。
- 公司地址、电话等资料仍需业务方确认；真实支付、认证后端、部署继续属于原技术待办。
- 产品原始导入数据仍有推断材质/规格及分类疑点。展示层已减少无依据声明，但后续应依据原始品牌资料独立校对，不能将结构审计视为事实认证。
- Zustand 沿用 apex-cart / apex-auth 与 Cookie 的旧存储 key，避免丢失原购物车/会话。重命名需要迁移策略。
- API 路由、既有 canonical/noindex、Organization/Store/Product JSON-LD、180 产品 sitemap 和动态 404 redirect 路径保留；新增 FAQ 自身 canonical。

### 2026-08 历史记录

> 下方为之前轮次的原始记录。涉及 Next 15、loading.tsx、旧 Hero/圆角/四列推荐、伪发送提示和图片加载策略的描述，均以本轮交接及实际代码为准。

### 第二轮复核（2026-08 全量复验）已修复项
- **GBK 双重编码乱码全清**：em-dash 破坏 "\u9225?"（30处，12文件）、"\u9225+GBK字符"（19处：--a/--f/--i 等组合，6文件）、"\uFFFD?"（0 残留）、"搂"→§（terms/refund）、"5—0"→"5–10 business days"（refund）、"搂搂 1—6"→"§§ 1–6"（terms）
- **canonical 全覆盖**：10 静态政策页 generateMetadata（已有）+ root layout alternates '/' + shop/contact/search 各加 server layout.tsx + product 页 generateMetadata；login/register/account/cart/checkout 5 功能页 layout.tsx 加 `robots: noindex`（输出 "noindex, nofollow"）
- **最低价统一 $3.99**：gnarwolf-chainguide-colored-bolt $3→$4.99（+变体）；camo-colored-bolts/axle-handle-multi-tool/6-bit-multi-tool 变体 $2.95-3→$3.99（8处）；regenerate-products.cjs 加 clampPrice ≥3.99 防重跑回退
- **API 审计全绿**：categories（6×30 计数和=180）、sort=price-low/high 全量有序、search q/category 组合、by-id 404、badcat 0、未知 slug 404
- **CLS 安全**：8 处 <img> 全部在固定尺寸容器（aspect-square / w-24 h-24 / w-12 h-12 / wheel-frame+skeleton）
- **SEO 20/20 全绿**：全部页面 h1=1、meta-desc、og、canonical 或 noindex 齐备
- dev server 重启多次（热重载竞态/编译缓存问题 → 重启清缓存）；当前 PID 视运行状态

### 路由清单（36路由，全部 HTTP 200）

| 路径 | 类型 | 说明 |
|------|------|------|
| `/` | 页面 | 首页（8区段：Scroll-Morph Hero + Trust Bar + Lane Stripes + FeaturedCarousel + Ride Guide + Brand Proof + Brand Story/Elevation + Rider Picks，0编造评价） |
| `/shop` | 页面 | 商城页（分类过滤 + 排序 + AnimatePresence切换动画 + staggered reveal） |
| `/shop?cat=xxx` | 页面 | 分类过滤（button onClick + router.push，无全页刷新） |
| `/product/[id]` | 页面 | 产品详情（generateStaticParams + notFound + SKU + Specs + variant选择 + 相关推荐） |
| `/cart` | 页面 | 购物车 |
| `/checkout` | 页面 | 3步结账（Contact→Shipping→Payment）+ guest checkout + 银行卡支付表单 |
| `/search` | 页面 | 实时搜索 + 分类过滤 |
| `/login` | 页面 | 登录 |
| `/register` | 页面 | 注册 |
| `/account` | 页面 | 账户 |
| `/about` | 页面 | 品牌故事（骑行语境，无虚构创始故事） |
| `/contact` | 页面 | 联系表单 |
| `/faq` | 页面 | FAQ（18题 + 6分类 + 手风琴交互） |
| `/terms` | 政策 | 29条（JAMS+FAA+集体诉讼放弃） |
| `/privacy` | 政策 | 19条（CCPA+CPRA+COPPA+CAN-SPAM+Do Not Sell+72h泄露+PCI） |
| `/shipping` | 政策 | 11条（PO Box+APO/FPO+HI/AK） |
| `/returns` | 政策 | 10条（7天窗口+换货+退货标签+高价值$500） |
| `/refund` | 政策 | 10条（原路退回+部分退款+换货差价+5-10工作日） |
| `/warranty` | 政策 | 10条（1年/30天+不可转让+claim流程） |
| `/accessibility` | 政策 | 8条（WCAG 2.1 AA + ADA） |
| `/cookie-policy` | 政策 | 8条（necessary-only + CCPA引用） |
| `/prop65` | 政策 | 9条（把套/座垫邻苯二甲酸酯+金属件+OEHHA链接，骑行行业语境） |
| `/api/products` | API | 产品列表（支持 id/sort/category/limit/q） |
| `/api/categories` | API | 分类列表（含产品计数） |
| `/api/search` | API | 全文搜索 |
| `/api/auth/{login,register,logout}` | API | Mock 认证 |
| `/sitemap.xml` | SEO | 动态 sitemap（chainlinesupply.com 域名） |
| `/robots.txt` | SEO | robots.txt |

### 性能/SEO 优化（全栈优化轮）
- **next/image 全替换**（8 处 <img> → Image fill/width-height）：webp/avif 自动格式 + 响应式 srcset + 懒加载；ProductCard 默认 lazy + `priority` prop，首页缩略图 i=0 priority，产品主图 priority
- **JSON-LD 静态注入**（原生 <script>，非 Script 组件）：root layout Organization + Store（含地址/电话/价格区间）；180 产品页 Product schema（image/sku/offers/brand/category，全链 chainlinesupply.com URL）
- **og:image**：public/og.png（1200×630，sharp 生成，Slate+Burnt Orange 品牌色 + 链节装饰）；root layout + 产品页 openGraph.images；生成脚本 gen-og.cjs 可重跑
- **路由边界**：app/loading.tsx（品牌骨架屏 6 卡）+ error.tsx（'use client' + reset + 客服邮箱）+ not-found.tsx（骑行语境 404，"This route isn't on the map"）
- **CartDrawer 交叉销售**：非空车时显示 "You might also need" 横条（同分类 4 个可用产品，排除已在车内，圆形图 + quick-add）
- **skip link**：root layout "#main-content" + globals.css .skip-link（键盘焦点可见）
- **API 错误处理**：products/categories/search/login/register 包 try/catch（400/500 统一）
- 搜索防抖不适用：全站搜索为客户端本地过滤 180 条，无网络请求
- audit-format.cjs 同步更新：card eager 检查 → next/image/lazy/onLoad/priority 检查（153 项）

### 产品数据
- **180 个真实产品**（6 分类 × 30，全部满额）
  - mounts-accessories: 30
  - bike-locks: 30
  - bike-bags: 30
  - pumps-tools: 30
  - care-maintenance: 30
  - components-bits: 30
- **1150张产品图片全部本地化到 `public/products/`**（零CDN依赖，HTTP 审计 1150/1150 OK；已压缩优化 334MB→172MB，0 张 >1MB，压缩脚本 compress-images.cjs 可重跑）
- products.ts 中 0 个 CDN引用，全部用 JSON.stringify 生成
- 全部含 SKU（CLS-XXX-0001 格式，3字母=分类前缀 MA/BL/BB/PT/CM/CB）
- 全部含 Materials（从标题推断，8种差异化材质）
- 全部含 Specs（6分类各自差异化specs字段，如 mounts=Compatibility/Mount Style/Fixation）
- 全部变体 material + size 分离
- 0 售空 / 0 Default Title / 0 图片跨产品复用 / reviewCount === reviews.length（全 0）
- 产品来源：muc-off(38), wolftoothcomponents(33), quadlockcase(20), seatylock(20), restrap(18), silca(16), rokform(12), peakdesign(7), litelok(6), crankbrothers(5), cycplus(4), invisiframe(1)
- 含低价商品（51个<$10，最便宜$3.99 零件类 — 原 $1-2 小件已提价至 $3.99-4.99）
- 价格范围：$3.99 - $169.99，中位数$19.95，无>$300
- 已过滤：整车/车架、骑行服装（骑行服/锁鞋/头盔/手套/袜子）、e-bike 套件、能量胶/营养品、Bundle、T-Shirt、Gift Wrap
- 描述已清理 Shopify "READ MORE" 截断标记（12处），regenerate 脚本含清理逻辑
- LiteLok/Seatylock 无 "lock" 字样的标题由 LOCK_BRAND_STORES 源店铺兜底归类 bike-locks

### 设计系统 — Slate Blue + Burnt Orange + Sand（与15站完全不同）
- **色调**: Slate Blue #1B2A41（主色）+ Burnt Orange #C75000（强调）+ Sand #F6F3EC（底色）+ Slate Light #2C3E5C
- **字体**: Syne (display, 几何现代感) + Archivo (body, 骑行实用感) — 均非 Inter/Roboto/Orbitron 常见池
- **Hero**: 滚动驱动文字变形（scroll morph，纯Framer Motion useScroll，非typewriter）— 15站独有
- **Header**: 底部停靠 Dock 导航（fixed bottom + glass-dark + 活跃项高亮 + 顶部 mini-bar 搜索/账户/购物车 + Chainline 签名链条款）— 15站独有
- **ProductCard**: 圆形产品图（车轮隐喻）+ 辐条装饰环 + 齿比徽章 + skeleton z-0 + img z-10 + loading="eager" + imgRef complete 检查 — 15站独有
- **CartDrawer**: 顶部下拉带（从页顶 pull-down band 滑出，水平商品条）— 15站独有（区别于015全屏覆盖、014右侧滑入）
- **Categories**: Lane Stripes（赛道/骑行道式横排大条，编号01-06 + 计数 + 悬停箭头）— 15站独有
- **Featured**: FeaturedCarousel（大图轮播 + 缩略图条 + 左右箭头）— 15站独有
- **Shop页**: AnimatePresence mode="wait" 切换分类动画 + staggered product reveal
- **签名视觉元素 1**: Chainline Band — SVG链节/链条装饰条（Header + Hero + Section分隔复用）
- **签名视觉元素 2**: Elevation Profile — SVG海拔剖面图（Brand Story 区段，RIDE TIME/CLIMB/DIST 数据点）
- **圆角**: 6px/10px（骑行机械零件感，与015锐利2-4px、014有机24-32px区分）
- **动画**: scroll morph + cubic-bezier(0.32, 0.72, 0, 1)
- **品牌故事**: 通用描述（"commuter lock 太重" 提问式开头），无虚构人名故事

### 购物车 & 结账
- **无需登录即可加购物车和结账**（游客完整流程）
- CartDrawer: 顶部下拉带 + spring 动画 + Zustand persist
- Checkout: 3步 (Contact→Shipping→Payment) + guest checkout
- **支付表单**: 持卡人姓名 + 卡号(自动格式化空格, 16位) + 有效期MM/YY + CVC
- **安全提示**: Lock图标 + "256-bit SSL encrypted checkout"
- **支付图标**: Visa/Mastercard/AMEX/Discover/PayPal/Apple Pay (6个SVG组件)
- ProductCard: quick-add 按钮 + Sold Out 状态 + h-full + flex-col + mt-auto
- Product Detail: variant选择 + 数量 + 相关推荐（同分类4产品）+ 价格联动
- Checkout 无任何 demo/no payment 文本

### Header 搜索功能
- 顶部 mini-bar：Search 图标按钮（放大镜）
- 点击展开搜索输入框（Framer Motion 动画下拉）
- 输入关键词回车 → 跳转 `/search?q=关键词`
- 搜索框 autoFocus

### 登录/注册/账户
- 登录: 完整表单 + loading状态 + 错误提示 + 成功跳转/account
- 注册: 完整表单 + 密码匹配验证 + 最少6字符 + 成功跳转
- 账户: 登录后显示dashboard；未登录显示sign in提示
- Auth store: Zustand + persist + login/register/logout API调用
- Header: User图标（未登录→/login，已登录→/account）

---

## 审计结果 — ALL PASS

### 产品审计（0 ISSUES, 0 WARNINGS）
- 每分类=30 ✅ (6×30 全满)
- 总数≥80 ✅ (180)
- 0售空 ✅（seatpost-clamp-purple 曾全售罄已修复为 first variant available）
- 0图片跨产品复用 ✅
- 无Default Title ✅
- 无Unsplash ✅
- **0 CDN引用 ✅（全部本地化，1150/1150在磁盘 + HTTP 200）**
- reviewCount===reviews.length ✅ (全0)
- 全SKU ✅
- 全Materials ✅
- 全Specs ✅（6分类各自差异化，seatpost clamp 修正为 'Seatpost Clamp'）
- 含低价商品 ✅ (51个<$10，最便宜$3.99)
- 无整车/服装/e-bike套件/营养品 ✅
- 无>$300产品 ✅ (Max $169.99)

### 排版格式审计（153/153 PASS）
- globals.css: CSS变量+命名class（chainline-band/elevation-path/lane-stripe/dock-nav/wheel-frame等）, @theme inline, prefers-reduced-motion, cubic-bezier ✅
- layout.tsx: Syne+Archivo, font variables, ToastProvider, Header/Footer/CartDrawer/CookieBanner ✅
- Header: 底部 Dock nav, 搜索展开, User图标, cart badge, chainline band, aria-label ✅
- Footer: 5列, PaymentIcons, Do Not Sell+Prop65+Cookie+Accessibility链接, 地址, MapPin/Phone/Mail图标 ✅
- ProductCard: skeleton z-0+img z-10, loading="eager", imgRef complete, h-full+flex-col+mt-auto, SKU badge, specs, quick-add, Sold Out, useToast ✅
- CartDrawer: AnimatePresence, 空状态, +/-, Remove, Checkout+Lock, Subtotal ✅
- CookieBanner: necessary-only单按钮, localStorage ✅
- 首页: 8 sections, FeaturedCarousel, Trust Bar, Lane Stripes, Ride Guide, Brand Proof, Brand Story+ElevationProfile, Rider Picks, RevealOnScroll, Chainline SVG ✅
- Shop: Suspense, useSearchParams, button+router.push, AnimatePresence, sort, pills, count, empty state, grid cols（无4列等分）✅
- Product: generateStaticParams, notFound, generateMetadata, variant findIndex available, gallery, quantity, related, spec-table, breadcrumb ✅
- Checkout: 3步, 持卡人+卡号+有效期+CVC, 格式化, Lock, SSL, PaymentIcons, 摘要, 0 demo文字 ✅
- config: returnsWindowDays=7, 6分类, navLinks, 地址, email(support@chainlinesupply.com), phone, freeThreshold=75 ✅
- products.ts: JSON.stringify, 0 CDN, Product/ProductVariant接口, reviews never[] ✅
- 响应式: shop sm:2/lg:3, footer 2→5, header hidden sm, home lg:3, checkout lg:3 ✅
- 配置: postcss.config.mjs, eslint.config.mjs, tsconfig @/*, 无output:export, next ^15（正则容差双空格）✅

### 政策页审计（全部对标顶级DTC站 + 骑行行业语境）
- Terms 29条: JAMS✅ FAA✅ ClassActionWaiver✅ ✅
- Privacy 19条: CCPA✅ CPRA✅ COPPA✅ CAN-SPAM✅ DoNotSell✅ PCI✅ Breach72h✅ ✅
- Shipping 11条: POBox✅ APO/FPO✅ HI/AK✅ ✅
- Returns 10条: 7day✅ Restock✅ Exchange✅ NonReturn✅ Label✅ ✅
- Refund 10条: Restock✅ Exchange✅ Label✅ ✅
- Warranty 10条: 1yr/30day✅ Label✅ ✅
- Cookie 8条: CCPA✅ CPRA✅ DoNotSell✅ ✅
- Prop65 9条: OEHHA✅（把套/座垫/车包 phthalates + 金属件 chromium 骑行语境）✅
- Accessibility 8条: WCAG✅ ✅
- 全部9页含物理地址: 500 Madison Ave, Suite 20, New York, NY 10022 ✅
- 全站无 rig/sim racing/T-slot/Fanatec/Thrustmaster/Apex 残留 ✅

**路由审计：36/36 HTTP 200 | TypeScript: tsc --noEmit 0 错误**

---

## 设计差异化声明（与已建15站对比）

| 维度 | SITE-015 (latest) | SITE-016 |
|------|-------------------|----------|
| Hero | 文字逐字动画（typewriter） | 滚动驱动文字变形（scroll morph） |
| 配色 | Carbon Black + Electric Blue | Slate Blue + Burnt Orange + Sand |
| 字体 | Orbitron + Barlow Condensed | Syne + Archivo |
| Header | 全屏菜单（full-screen overlay） | 底部停靠 Dock 导航 + 顶部 mini-bar |
| ProductCard | 规格表嵌入 | 圆形车轮图 + 辐条 + 齿比徽章 |
| CartDrawer | 全屏覆盖 | 顶部下拉带 + 水平商品条 |
| Categories | Telemetry Grid | Lane Stripes（赛道式大横条） |
| Featured | Pit Lane Grid | 大图轮播 + 缩略图条 |
| Shop切换 | AnimatePresence + staggered | AnimatePresence + staggered |
| 动画 | Typewriter + Telemetry Strip | Scroll Morph + Chainline Band |
| 签名 | Track Map Overlay + Telemetry Strip | Chainline Band（链节SVG）+ Elevation Profile（海拔剖面） |
| 图片 | 本地化 public/products/ | 本地化 public/products/ |
| 圆角 | Sharp 2-4px | 6px/10px |

### 反AI模式清单
1. ✅ 无 blue-purple gradient — slate blue + burnt orange 双色对比
2. ✅ 无 uniform card grids — lane stripes 横排 + 轮播
3. ✅ 无 centered-everything hero — 左对齐 + 滚动变形
4. ✅ 无 Inter/Roboto — Syne + Archivo
5. ✅ 无 opacity:0.8 hover — border-light + accent 过渡
6. ✅ 无 box-shadow:0 4px 6px — 自定义阴影 token
7. ✅ 非所有 section 相同 — sand/slate/白 交替
8. ✅ 无 border-radius:12px — 6px/10px
9. ✅ 无 stock photos — 全本地化产品图
10. ✅ 无 AI默认配色 — slate+burnt orange
11. ✅ 无编造评价/评分 — 首页 Rider Picks 为真实产品卡，无 REVIEWS 区段（015 反例已规避）
12. ✅ 无4列等分网格 — shop 为 sm:2/lg:3

---

## 关键约束（21条）

1. 不使用 Unsplash 占位图 — 产品图全部本地 `public/products/`
2. 不编造评价/评分/创始故事 — reviewCount === reviews.length（全 0）
3. 退货窗口 7 天（config/site.ts returnsWindowDays）
4. Footer 含 Do Not Sell + Prop 65 + Cookie Policy + Accessibility 链接
5. Terms 含 JAMS 仲裁 + FAA + 集体诉讼放弃
6. 所有政策页含物理地址：500 Madison Ave, Suite 20, New York, NY 10022
7. 政策页交叉引用
8. Header 为底部 Dock 导航（非全屏菜单/非普通顶部导航）
9. CartDrawer 为顶部下拉带（非居中弹窗/非右侧滑入/非全屏覆盖）
10. CookieBanner necessary-only 单按钮
11. Checkout 含银行卡支付表单（持卡人+卡号+有效期+CVC）
12. ProductCard h-full + flex-col + mt-auto
13. 变体默认选 find(v=>v.available)
14. 购物车和结账不需要登录
15. 不用 output: 'export'；有 postcss.config.mjs
16. 验证用 node http.get
17. 含 $3.99-$6.99 商品
18. 无社媒按钮
19. cubic-bezier(0.32, 0.72, 0, 1)
20. products.ts 必须 JSON.stringify 生成（不可手写转义）
21. 图片全本地化，0 CDN 0 跨产品复用

---

## 关键文件路径

```
sites/site-016-cycling-accessories/nextjs/
├── app/
│   ├── page.tsx                 # 首页（8区段：Scroll-Morph Hero + Lane Stripes + FeaturedCarousel + Ride Guide + Elevation Profile）
│   ├── layout.tsx               # 根布局（Syne + Archivo + metadataBase + alternates.canonical='/'）
│   ├── shop/layout.tsx          # server layout（canonical /shop）
│   ├── contact/layout.tsx       # server layout（canonical /contact）
│   ├── search/layout.tsx        # server layout（canonical /search）
│   ├── login|register|account|cart|checkout/layout.tsx  # server layout（robots noindex）
│   ├── globals.css              # 全局样式 + CSS变量 + @theme inline + 签名类（chainline-band/elevation-path/lane-stripe/dock-nav/wheel-frame/wheel-spoke）
│   ├── sitemap.ts / robots.ts / icon.svg
│   ├── product/[id]/
│   │   ├── page.tsx             # Server Component (generateStaticParams + notFound)
│   │   └── ProductDetailClient.tsx  # Client Component (variant选择 + 相关推荐)
│   ├── shop/page.tsx            # Suspense + useSearchParams + AnimatePresence
│   ├── cart/page.tsx
│   ├── checkout/page.tsx        # 3步 + guest checkout + 银行卡支付表单
│   ├── search/page.tsx          # Suspense
│   ├── login/register/account/
│   ├── about/contact/faq/
│   ├── privacy/terms/refund/returns/shipping/warranty/
│   ├── accessibility/cookie-policy/prop65/
│   └── api/
│       ├── products/route.ts
│       ├── categories/route.ts
│       ├── search/route.ts
│       └── auth/{login,register,logout}/route.ts
├── components/
│   ├── layout/{Header,Footer,CookieBanner}.tsx  # Header=底部Dock+mini-bar+chainline band
│   ├── product/ProductCard.tsx  # 圆形车轮图 + skeleton z-0 + img z-10 + eager + 齿比徽章
│   ├── cart/CartDrawer.tsx      # 顶部下拉带 + 水平商品条
│   ├── animations/{RevealOnScroll,MagneticButton}.tsx
│   ├── ui/{Toast,button,PaymentIcons}.tsx
│   └── Reveal.tsx               # 兼容 shim
├── lib/
│   ├── data/products.ts         # 180产品（本地图片路径，JSON.stringify安全转义，290KB）
│   ├── store/{cart,ui,auth}.ts  # Zustand + persist
│   ├── format.ts / utils.ts
├── public/
│   └── products/                # 1150张本地化产品图片
├── config/site.ts               # Chainline Supply 品牌配置 + 6分类 + 导航 + returnsWindowDays=7
├── fetch-products.cjs           # 产品抓取脚本（13源Shopify，断点续传）
├── regenerate-products.cjs      # 产品处理+生成脚本（JSON.stringify，严格黑名单，LOCK_BRAND_STORES兜底）
├── download-images.cjs          # 图片下载+本地化脚本（12并发+3次指数退避）
├── compress-images.cjs          # 图片压缩脚本（MAX_WIDTH=1600, q82, MIN_SIZE env 过滤，alpha PNG flatten 白底）
├── download-missing.cjs         # 缺失图片补下载脚本（已换 chainlinesupply 路径）
├── gen-image-urls.cjs           # 从 products.ts 生成下载清单
├── check-routes.cjs             # 路由检查脚本（端口3216）
├── audit-deep.cjs               # 深度产品审计脚本（骑行scope检查）
├── audit-policies.cjs           # 政策页审计脚本
├── audit-format.cjs             # 排版格式审计脚本（151项，016签名类检查）
├── raw-products.json            # 原始抓取数据（3193产品，15.8MB）
├── image-urls.json              # 图片URL清单（1150条）
├── package.json                 # name=chainline-supply，dev/start 均 -p 3216（无BOM）
├── postcss.config.mjs / eslint.config.mjs
└── SITE-PLAN.md                 # 差异化声明 + 反AI清单 + 8区段规划
```

---



---

## 第三轮复核（2026-08-19）

### 本轮修复
1. **prop65 ⚠ 符号 GBK 损坏修复** — '鈿?WARNING' → '⚠ WARNING'（app/prop65/page.tsx），全站编码扫描干净（60 文件）
2. **动态路由 404 状态码修复** — 全局 loading.tsx 触发流式渲染致 notFound() 返回 200（Next 已知行为，issue #93253）；已删除 app/loading.tsx（本地数据渲染 <100ms，骨架无实益），静态 404（/nonexistent-page）与动态 404（/product/nonexistent）均返回真实 404
3. **not-found.tsx 加 noindex** — metadata robots: { index: false, follow: false } + title '404 — Page Not Found'（soft-404 双保险）
4. **shop/search Suspense fallback 含静态 h1 + 品牌骨架** — prod 模式流式渲染时初始 HTML 完整（原 fallback 为裸 'Loading...'，初始 HTML 无 h1 无内容）
5. **生产模式验证** — next build + next start 跑通，全量审计在生产模式复验通过

### Next 16 升级（2026-08-19，next 16.3.1 + Turbopack）
- 原 bug #93253（动态 404 初始 HTML 无 h1）已修复：product/[id]/page.tsx 对不存在 id 改用 redirect('/404')（307 → /404 静态品牌 404 页，最终状态 404 + 完整 h1 + noindex）；Next 16 下 notFound() 仍走 RSC 下发，故弃用
- 版本要求已满足：Node 24 ✓（≥20.9）、TS 5.5 ✓（≥5.1）、React 19.2.8 ✓（≥19.2）
- 无 middleware（无 proxy 迁移）、无 webpack 配置（Turbopack 默认直接可用）、params/searchParams 均已 await
- next.config.ts 无需改动（outputFileTracingRoot + images.formats 兼容）；eslint-config-next 同步 16.3.1
- audit-format.cjs 更新：package.json next ^15 → ^16 检查、tsconfig @/* 检查放宽（多行格式）
- dev 模式（Turbopack）与生产模式均验证通过

### 生产模式启动
```powershell
node node_modules/next/dist/bin/next build
Start-Process node -ArgumentList "node_modules/next/dist/bin/next","start","-p","3216" -WorkingDirectory "D:\site-factory\sites\site-016-cycling-accessories\nextjs" -WindowStyle Hidden
```

### 第三轮复核全量结果（生产模式）
- audit-format 153/153 PASS
- audit-deep 0 FAIL / audit-policies 0 FAIL / check-routes 36/36
- API 全过（categories 6x30 / sort 有序 / search / 404）
- SEO 20/20、canonical/noindex 12/12、JSON-LD 合法（Organization+Store+Product）
- 编码干净（60 文件）、图片 1150 完整 0 缺失 0 孤儿、proxy 10/10
- tsc 0 错误、render 全页 h1:1


## 待优化（后续在 Codex 进行）

1. **公司资料补充** — 替换 config/site.ts 中的占位信息（500 Madison Ave 地址为占位）
2. **支付功能** — 当前结账有银行卡表单但无支付处理，需接入 Stripe/PayPal
3. **用户认证** — Mock API，需接入真实后端
4. **产品评价** — 数据结构已预留，但无实际评价数据
5. **AWS 部署** — 需提供 AWS 凭证 + 域名 + deploy-config.json
6. **Google Search Console** — 提交 sitemap（https://chainlinesupply.com/sitemap.xml）
7. **图片体积已压缩** — 334MB→172MB（-48%），0 张 >1MB；如需进一步优化可 webp 化（重跑 compress-images.cjs 或新脚本）
8. **noindex 页面** — login/register/account/cart/checkout 已 noindex（功能性页面不进索引）；若后续接入真实认证/支付可改为可索引
9. **robots.txt/sitemap 提交** — GSC 提交前确认 robots.txt 允许 Googlebot 访问（默认允许）
