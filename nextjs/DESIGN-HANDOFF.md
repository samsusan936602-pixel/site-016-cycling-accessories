# SITE-016 前端设计交接

> 更新：2026-09-24。首轮全站升级之后，已按用户要求完成首页宣传图与支付标识优化。本文描述当前实现；技术历史见 HANDOFF.md。

Codex 接手先读 [CODEX-HANDOFF.md](./CODEX-HANDOFF.md)，新对话使用 [CODEX-START-PROMPT.md](./CODEX-START-PROMPT.md)。新会话需重新检查 3216 服务和临时截图/验证工具是否可用。

## 1. 项目与运行状态

| 项目 | 当前值 |
|---|---|
| 站点 | Chainline Supply — Cycling Accessories |
| 路径 | `D:\site-factory\sites\site-016-cycling-accessories\nextjs\` |
| 预览 | `http://localhost:3216`，本轮最终留存生产服务 |
| 实际安装版本 | Next.js 16.3.1 / React 19.2.8 / Tailwind 4.3.3 / Zustand 5.0.14 / Framer Motion 11.18.2 |
| 产品与图片 | 180 产品，6 分类各 30；1150 张真实商品图，另有 2 张品牌宣传图与 6 个支付 SVG |
| 设计方向 | 精密骑行目录 × 编辑式产品陈列 |
| 构建 | 211/211 静态页面生成成功，含 180 个商品 SSG 页面 |

## 2. 品牌与 token

- 品牌主色固定：Slate `#1B2A41`、Sand `#F6F3EC`、Burnt Orange `#C75000`。
- `--accent-dim: #A04400` 用于小字、按钮填色等需要较高对比度的场景；`--accent` 用于品牌线条、节点与装饰。
- 基础背景：`--surface: #ECE8DD`、`--surface-light: #E2DCCD`、`--surface-elevated: #FCFAF5`。
- 正文 `--text: #1B2A41`；辅助正文和标签 `--text-secondary / --text-dim: #5A6472`。
- 深色区域辅助正文 `--slate-text-secondary: #B8C3D4`。不要将浅色主题的 text-secondary 放到 Slate 背景上。
- 字体固定 Syne + Archivo。标题用 Syne，正文、表单与操作用 Archivo。
- UI 圆角：6px / 10px。圆轮、链节点为签名几何，以 `clip-path: circle(...)` 或 SVG 表达。
- 缓动固定 `cubic-bezier(0.32, 0.72, 0, 1)`。所有 Motion transition 使用相同数组。
- `.site-container` 最大 1440px；`--gutter` 随视口变化。页面标题、正文、按钮、表单有共享 class。

### 字体连接方式：必须保持

```text
next/font Syne.variable    → --font-syne
next/font Archivo.variable → --font-archivo
globals.css --display-font → var(--font-syne), sans-serif
globals.css --body-font    → var(--font-archivo), sans-serif
Tailwind font-display / font-body → 对应 next/font 变量
```

旧代码的 `font-[var(--display-font)]` 在 Tailwind v4 有歧义，曾使 H1 实际渲染为 Segoe UI Black。当前 CSS 为遗留政策内容提供兼容 family 规则；新组件请用 `font-display` / `font-body`。浏览器已确认实际字体体系应用正常。

## 3. 五个签名元素

| 元素 | 当前实现 |
|---|---|
| `chainline-band` | 顶部 9px 工程刻度式链带；Hero 底部较明显链节分隔，40 节点 |
| `dock-nav` | 底部 Slate Dock，10px 容器/6px 项；手机保留图标和文字；Shop 为目录、分类、商品、搜索的单一当前区段，分类链接是快捷入口 |
| `lane-stripe` | 桌面编辑式目录右栏；手机改成序号/可伸缩名称/箭头，辅助计数在小屏隐藏 |
| `wheel-frame` | 圆轮轮廓、SKU、外圈线条；商品使用 contain，取消遮挡主体的十字辐条；触屏加购常显 |
| `elevation-path` | 抽象路线曲线，明确标注 illustrative；不带编造里程、海拔、速度或骑行成绩 |

## 4. 首页：8 区段

1. **Campaign Hero**：晨光公路骑行宣传背景 + Slate 阅读遮罩，保留原 H1 与 CTA；真实 Frame Bag 以独立小入口显示商品原图与价格。桌面入口位于右上方，手机使用专门取景和底部入口；小笔记本可见主 CTA。
2. **Store promises**：已有配置支持的免邮条件、7 天退货窗口、真实目录数量；每项链接对应政策或商城。
3. **The lanes**：左侧大标题、右侧六分类目录，数量从产品数组推导。
4. **FeaturedCarousel**：当前商品大图、说明区、价格、可操作前后箭头和横向选择栏。
5. **Ride guide**：本地生成的出发前骑行场景 + 三条纵向选购入口；图注为通用品牌文案，不声称对应某个真实商品。
6. **Standards**：深色横向编辑构图，传达核对适配与产品细节的方法。
7. **About / elevation**：品牌用途说明 + 无虚构数据的路线签名图形。
8. **Road picks**：显式选品；桌面非等宽、错位节奏；手机顺序展示。

`lib/catalog.ts` 保存明确商品 ID 选品及目录排序。商品图片只能取对应商品自己的 images，不得将某商品图用作另一商品图。用户已授权本轮生成非商品的品牌宣传素材；这些素材只用于明确的宣传区域，不能放进商品数据、详情图库或冒充商品照片。

### 本轮宣传图与支付标识资源

- `/products/editorial/chainline-open-road.webp`：1642×958，184,818 bytes；Hero 使用 `preload` + `unoptimized`，保留手机竖向裁切需要的完整像素。不要直接改回 `sizes="100vw"` 的小尺寸自动优化输出，否则手机取景会变糊。
- `/products/editorial/chainline-before-the-ride.webp`：1173×1341，346,850 bytes；Guide 使用 Next Image 响应式加载。
- 支付图形：`/products/payment-marks/` 下六个未经改绘的品牌 SVG。共享 `PaymentIcons` 以统一 64px 宽、38:24 容器展示，480px 以下使用三列两行，6px 圆角；保留 SVG 自身品牌色，站点 UI token 未更改。
- 来源、完整生成提示词与许可：`docs/campaign-assets.md`、`docs/payment-icons-license.txt`。生成照片是品牌场景，不是实际路线记录或真实产品摄影。

已移除：首页 30+ brands、6,000+ km tested、13 partners、四季测试、价格匹配、创始故事和具体路线成绩等无依据宣传。

## 5. 其他页面与组件

### Shop / Search / ProductCard

- 目录页头、横向分类操作、结果数量、可访问排序控件。
- Shop 的分类与排序进入 URL；24 件一批，Load more 加载后续商品。全部 180 件可浏览。
- 移除无评价基础的 Top Rated 界面选项；保留价格排序，增加名称排序。
- 目录布局：小于 390px 单列，390px 起双列，1024px 起三列；没有四等分。
- ProductCard：图像链接与加购按钮分离，避免嵌套交互元素；多变体商品引导选择选项。
- 搜索可直接修改关键词，支持分类、清除与无结果恢复。
- Shop/Search 的 Suspense fallback 保留静态 H1。

### 商品详情

- 图片 contain；缩略图固定 72px、横向滚动、有可访问名称与选中状态。
- 顺序：标题/价格 → 简要描述 → 变体/数量/购买 → 配送和退货链接 → 详细说明/规格 → 同类推荐。
- 桌面购买区 sticky；手机自然文档流，配合底部 Dock 安全空间。
- `addItem(item, quantity = 1)` 正确传递所选数量；默认变体仍选第一个 available。
- 相关推荐为 3 件，使用同一 ProductCard。

### 数据呈现边界

`lib/product-presentation.ts` 是展示层防护：旧导入流程的 material/specs 曾按标题推断。当前只显示在产品描述中找到依据的规格值，排除 Universal/Standard 等泛化值；不再展示无依据的材质徽章。对已截断描述尽量按完整句子收口，替换旧自动生成的泛化营销描述。

原始 `lib/data/products.ts`、产品 ID、价格、变体、图片与 API 数据契约未改。数据源本身的材质、分类、完整描述仍需要独立核验，不能把 audit-deep 的结构全绿当成事实准确性认证。

### Cart / Checkout

- CartDrawer 保留顶部下拉形态；限制 85dvh，内容独立滚动，摘要固定；推荐商品改为紧凑横条。
- Modal：aria-modal、进入焦点、Tab 圈定、Esc 关闭、背景 inert、关闭后恢复触发焦点。
- Toast 具有 live region；抽屉打开时移至下方，避免遮挡操作内容。
- 三步游客结账：可见 label、autocomplete、字段错误、步骤焦点；姓名、邮箱、地址、州、ZIP、卡号、有效期、CVC 校验。
- 既有 standard/express 配置接入选择；AK/HI/军邮地址排除免邮和 express 条件。
- 完成后保留本次摘要，再清空购物车；卡号/CVC 不进入持久化购物车。
- 完成页不再声称已发送确认邮件。现有结账仍为本地前端流程，真实支付服务属于技术待办。

### 辅助页面

- About：真实目录事实和本地商品图。
- Contact：准备 mailto 草稿，用户通过邮箱应用发送；替代未调用发送服务却提示“已发送”的旧交互。
- FAQ：全文筛选、主题导航、语义完整的折叠问答；独立 server metadata/canonical。
- Login/Register/Account：统一编辑式页头、表单布局与错误提示；既有 Mock API 调用保留。
- 9 个政策页使用服务端 `PolicyDocument`：从实际 H2 自动生成锚点目录；桌面侧栏、手机折叠目录、易读正文行长。
- 残缺数字：标准 3–5/快递 1–2 天依据原 FAQ；退款 5–10 依据既有交接和完整条款；无完整依据的残缺期限改为处理流程/联系支持说明，未猜数字。
- 404/error 使用共享品牌排版；保持静态 H1 与现有 404 状态链。

## 6. 动效与响应式

- 以现有 Framer Motion + CSS 完成，无新增前端动效依赖。
- `RevealOnScroll`：小位移、一次入场、延迟上限 240ms。
- 减少动效模式同时使用 JS 分支和 `.reveal-on-scroll` CSS 可见兜底。**仅设置 animation-duration 不够**，SSR 的 opacity:0 必须显式恢复。
- 商品列表 SSR 初始可见，避免等待 hydration 才显示产品。
- MagneticButton 已改为统一贝塞尔补间，细指针设备启用；减少动效时静态。
- 实测宽度：320 / 390 / 768 / 1366 / 1440px。注意横向滚动控件所在的 Grid 子项必须 `min-width: 0`。

## 7. 构建与开发坑

1. `globals.css` 使用 `@import "tailwindcss" source(none)`，再显式 `@source` app/components/lib 的 TS/TSX。不要恢复整个工作区自动扫描：曾生成含非法控制字符的候选类，导致 dev HTTP 500。
2. Next 16.3.1 默认阻止其他 dev origin 的脚本。`next.config.ts` 配置 `allowedDevOrigins: ['127.0.0.1']`，用于回环地址浏览器验证。只看 HTTP 200 无法证明 JS 已加载。
3. 改 Next 相关代码前读本机 `node_modules/next/dist/docs/`。
4. 不新增 `loading.tsx`；动态不存在产品继续 `redirect('/404')`，最终 HTTP 404 + noindex + H1。
5. 产品 JSON 大文件仍使用 `indexOf('= [') + 2` 和第一个 `\n];` 解析。
6. `node node_modules/typescript/bin/tsc --noEmit`，不要用 `npx tsc`。
7. 当前 3216 是生产服务，编辑后需切换 dev 或重新 build/start 才能预览最新代码。

## 8. 验证结果与命令

2026-09-24 宣传图与支付标识优化后的最终生产验证（已重新执行）：

| 检查 | 结果 |
|---|---|
| tsc --noEmit | 0 错误 |
| next build | 成功，211/211 |
| audit-format | 153/153，0 FAIL |
| audit-deep | 180 产品，0 ISSUES / 0 WARNINGS |
| check-routes | 36/36，实际六个骑行分类 |
| render | 12/12；DOM H1=1，响应 HTML 有静态 H1，含静态/动态 404 |
| 响应式 | 22 页 × 5 宽度 = 110 次，无横向溢出 |
| 浏览器交互/数据 | 26 项常规顺序操作通过；快速筛选/排序的旧竞态另见 CODEX-HANDOFF 第 13 节 |
| 购物/结账旅程 | 14 项通过 |
| axe 自动检查 | 22 页 + 抽屉/Shipping/Payment 三个状态，0 违规 |
| 资源/运行 | 抽查外部页面资源 0，浏览器运行错误 0 |

```powershell
node node_modules/typescript/bin/tsc --noEmit
node audit-format.cjs
node audit-deep.cjs
node check-routes.cjs
node node_modules/next/dist/bin/next build
```

浏览器工具安装在项目外的临时目录，本机 Chromium/Playwright 可运行：

```powershell
node "C:\Users\app\AppData\Local\Temp\opencode\check-render-final.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\final-browser.cjs"
node "C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\journey.cjs"
```

本轮证据目录：`C:\Users\app\AppData\Local\Temp\opencode\site016-design-audit\campaign-20260924\evidence\`。
包含 `render-final.json`、`final-browser.json`、`journey.json`、桌面/移动全页截图。临时工具依赖不在应用 package.json；迁移机器需重新配置 Playwright 与 Chromium 路径。

本轮使用 `campaign-20260924/` 内脚本副本；原始脚本及首轮证据未覆盖。副本对 All accessories → 排序增加 URL 和 180 件结果的等待，原有断言完整保留。项目旧 ESLint 配置仍有 Next 16 兼容错误；两份修改 TSX 已用原生规则补充检查。详见 CODEX-HANDOFF 第 13 节。

## 9. 后续硬约束

- 零新增虚构评价、评分、销量、用户数、测试成绩、合作关系、创始故事。
- 图片仅使用本地 `/products/`，保持商品与图片对应；所有 UI 资源本地提供。
- 品牌色、字体、五个签名 class 持续保留；禁四等分布局；6/10px UI 圆角；统一缓动。
- 变更后 tsc + audit-format 必须通过；153 项为结构基线，另需浏览器检查实际字体、操作与布局。
- API、canonical、功能页 noindex、JSON-LD、sitemap、购物车、结账与 404 链纳入回归。

相关文件：`HANDOFF.md`、`config/site.ts`、`lib/catalog.ts`、`lib/product-presentation.ts`。
