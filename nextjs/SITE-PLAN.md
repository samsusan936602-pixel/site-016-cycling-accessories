# SITE-016 — Chainline Supply | Cycling Accessories

## 品牌定位

- **品牌名称**: Chainline Supply
- **域名**: chainlinesupply.com
- **目标受众**: 18-55岁通勤/公路/砾石骑行者，$50K+ 年收入，日常骑行 + 装备升级爱好者
- **品牌调性关键词**: Precision, Ride-ready, Weatherproof, Pocket-engineered, Commuter-first
- **竞品参考**: restrap.com, quadlockcase.com, muc-off.com, silca.cc
- **核心定位**: "Ride Further. Carry Less Worry." — 不卖整车/车架/头盔/骑行服，只做配件：支架、锁具、车包、气筒工具、护理、小配件

---

## 分类定义（6分类，每分类目标30产品）

| # | slug | name | description | 目标数 |
|---|------|------|-------------|--------|
| 1 | mounts-accessories | Mounts & Device Holders | 手机/码表/运动相机支架：车把、把立、座管夹持 | 30 |
| 2 | bike-locks | Locks & Security | U锁、折叠锁、座位锁、防盗螺丝 | 30 |
| 3 | bike-bags | Bags & Storage | 座管包、车把卷、车架包、工具卷 | 30 |
| 4 | pumps-tools | Pumps & Repair Tools | 打气筒（落地/迷你）、补胎套件、组合工具、扭矩扳手 | 30 |
| 5 | care-maintenance | Care & Protection | 清洁剂、链条油、车架保护膜、防锈 | 30 |
| 6 | components-bits | Components & Spares | 齿盘、把套、脚踏、气嘴、螺栓垫片 | 30 |

**分类逻辑**: 按骑行使用场景分 — 上车前（装载）→ 停车时（防盗）→ 路上（储物）→ 故障时（工具）→ 保养（护理）→ 升级（小件）。

---

## 产品抓取计划

**Shopify源**（已验证13个 /products.json 全部 200）:
1. quadlockcase.com — 手机支架
2. rokform.com — 手机/工具支架
3. peakdesign.com — 相机/手机座、包
4. litelok.com — U锁/折叠锁
5. seatylock.com — 座位锁
6. restrap.com — 车包
7. silca.cc — 打气筒/工具/护理
8. cycplus.com — 电动气筒/工具
9. crankbrothers.com — 脚踏/工具/气筒
10. wolftoothcomponents.com — 齿盘/把套/气嘴/螺栓
11. muc-off.com — 清洁/润滑/护理
12. invisiframe.co.uk — 车架保护膜
13. gripgrab.com — 把套/手套类（过滤衣物）

**多源策略**: 13个Shopify源 + webfetch补充
**每分类目标**: 30产品（cap 30）
**过滤规则**:
- 售空产品（variants.every(!available)）
- 国际布局变体（UK/DE/Nordic/FR/ND/ISO）
- 非品类黑名单：整车、车架、前叉、轮组、头盔、骑行服/鞋/手套（衣物）、电动套件/电机/电池、完整变速套件
- 图片<2张优先过滤
- material从标题组合推断

---

## 设计系统

### 配色: Slate Blue + Burnt Orange（15站未用过）
- **Ink / Deep Slate Blue**: #1B2A41（深区背景）
- **Slate Blue**: #3E5C76（中调蓝，卡片/图标）
- **Burnt Orange**: #C75000（信号色，CTA/强调）
- **Cement / Sand**: #F6F3EC（亮区背景）
- **Surface**: #ECE8DD（亮卡片面）
- **Text Primary**: #1B2A41
- **Text Secondary**: #5A6472
- **Border**: #D8D2C4
- **Success**: #2E7D4F

### 字体: Syne + Archivo（28种已用池外，已验证 Google Fonts 200）
- **Display**: Syne（几何先锋感，速度与精确）
- **Body**: Archivo（中立grotesque，可读性强）

### 品牌风格关键词
Asphalt / Route-map / Odometer / Precision Engineering / Weatherproof Kit

---

## 差异化声明（与已有15站对比，重点 vs SITE-015）

| 维度 | SITE-015 (latest) | SITE-016 |
|------|-------------------|----------|
| Hero | Typewriter（文字逐字动画） | **Scroll-driven morph**（CSS scroll-driven：标题随滚动缩放/位移+公路弧线SVG） |
| 配色 | Carbon Black + Electric Blue（暗底） | **Slate Blue + Burnt Orange + 米色亮底**（亮暗交替） |
| 字体 | Orbitron + Barlow Condensed | **Syne + Archivo** |
| Header | 全屏菜单（full-screen overlay） | **底部停靠 Dock**（bottom dock nav + 顶部mini-bar搜索） |
| ProductCard | 规格表嵌入（spec-table） | **圆形图片**（车轮隐喻 + 辐条分隔 + 齿比序号徽章） |
| CartDrawer | 全屏覆盖 + 底部摘要条 | **顶部下拉带**（top pull-down band，水平商品条） |
| Categories | Telemetry Grid | **Lane Stripes 车道条纹**（横条纹卡 + 里程编号） |
| Featured | Pit Lane Grid | **轮播 + 缩略图**（thumbnail carousel） |
| Shop展示 | Pit Lane Grid | **大图+详情交替行**（editorial，左右交替） |
| 动画 | Typewriter + glow | **Scroll-driven + 3D tilt** |
| 签名 | Track Map Overlay + Telemetry Strip | **Chainline SVG + Elevation Profile** |
| 图片 | 本地化 public/products/ | 本地化 public/products/ |
| 圆角 | Sharp 2-4px | **4-10px 中等**（区别于014有机24-32、015锐利2-4） |

### 反AI模式清单
1. ✅ 无 blue-purple gradient — slate blue + burnt orange + sand
2. ✅ 无 uniform card grids — 交替editorial行 + 轮播
3. ✅ 无 centered-everything hero — scroll-morph + 左对齐
4. ✅ 无 Inter/Roboto — Syne + Archivo
5. ✅ 无 opacity:0.8 hover — border-light + translate
6. ✅ 无 box-shadow:0 4px 6px — 自定义 soft shadow
7. ✅ 非所有 section 相同 — sand/dark交替
8. ✅ 无 border-radius:12px — 4-10px
9. ✅ 无 stock photos — 全本地化产品图
10. ✅ 无 AI默认配色 — slate+orange

---

## 2个签名视觉元素

### 签名元素 1: Chainline SVG
- SVG链条纹样（链节圆环序列）作 section 分隔带/卡片边框装饰
- Burnt Orange 主链节 + Slate Blue 链节交替
- 出现在 Hero、Lane Stripes、Footer 顶部

### 签名元素 2: Elevation Profile
- SVG海拔剖面图（渐变填充曲线 + 里程刻度）
- scroll 时 dashoffset 绘制动画（Framer Motion useScroll）
- 出现在 Brand Story section 与 Checkout 底部装饰

---

## 首页8区段规划

| # | 区段 | 布局 | 内容 |
|---|------|------|------|
| 1 | Hero | Scroll-driven morph | "RIDE FURTHER. CARRY LESS WORRY." 大标题 + 滚动缩放 + 公路弧线SVG + Chainline边框 |
| 2 | Trust Bar | 4信号 | Free Shipping Over $75 / 7-Day Returns / Ride Experts / Price Match |
| 3 | Categories | Lane Stripes | 6分类横条纹卡，每卡含里程编号+icon |
| 4 | Featured | 轮播+缩略图 | 4产品横向滚动，缩略图条导航 |
| 5 | Ride Guide | 3步 | "Pack the Bike → Lock It Down → Fix It Anywhere" 装备清单 |
| 6 | Brand Proof | 3认证 | 材料标准 / Weatherproof测试 / 里程测试 |
| 7 | Brand Story | 左文右海拔图 | "Built for the daily ride" + Elevation Profile动画 |
| 8 | Rider Picks | 3产品卡 | 真实产品推荐（0编造评分） |

---

## 功能清单

### 必须实现
- Header底部Dock导航 + 顶部mini-bar搜索（Search图标+展开输入框 → /search）
- Header User图标（未登录→/login，已登录→/account）
- ProductCard圆形图片 + skeleton z-0 + img z-10 + loading="eager"
- CartDrawer顶部下拉带（top pull-down + 水平商品条 + 小计 + Checkout）
- Shop分类切换 button + router.push + AnimatePresence
- Checkout 3步（Contact→Shipping→Payment）+ 银行卡表单（持卡人+卡号+有效期+CVC）
- 登录/注册/账户页
- 6个SVG支付图标
- CookieBanner necessary-only

### 不实现
- 社媒按钮
- 虚构评价/创始故事
- 真实支付处理（需用户提供Stripe凭证）

---

## 技术约束
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 字体: next/font/google（Syne + Archivo，已验证）
- Header: 底部停靠（bottom dock，非sticky/fixed顶部）
- products.ts: JSON.stringify生成
- 产品图: 全部本地化 public/products/
- cubic-bezier(0.32, 0.72, 0, 1)
- package.json: ^15.5.0
- postcss.config.mjs
- 不用 output: 'export'

---

## 公司信息（占位）
- 地址: 500 Madison Ave, Suite 20, New York, NY 10022
- 邮箱: support@chainlinesupply.com
- 电话: 1-800-CHAINLN
- returnsWindowDays: 7
