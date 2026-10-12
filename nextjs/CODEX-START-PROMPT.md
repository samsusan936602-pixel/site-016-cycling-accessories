# SITE-016 — Codex 全新对话提示词

> 在 Codex 打开 `D:\site-factory` 工作区。复制下面代码块，作为新对话第一条消息；之后再提供本轮具体任务。

```text
请接手 SITE-016：Chainline Supply 骑行配件电商站。

项目路径：D:\site-factory\sites\site-016-cycling-accessories\nextjs\
预览端口：3216

这是已有项目的后续接手，首轮前端设计升级已经完成。本次先读取上下文、核验环境并恢复预览；我会随后提供下一轮具体工作目标。

一、必读文件，按顺序读取
1. D:\site-factory\sites\site-016-cycling-accessories\nextjs\AGENTS.md
2. D:\site-factory\sites\site-016-cycling-accessories\nextjs\CODEX-HANDOFF.md
3. D:\site-factory\sites\site-016-cycling-accessories\nextjs\DESIGN-HANDOFF.md
4. D:\site-factory\sites\site-016-cycling-accessories\nextjs\HANDOFF.md

HANDOFF.md 顶部“最新交接”描述当前实现，下方 2026-08 内容为历史记录。PROMPT-DESIGN-UPGRADE.md 是已执行的旧任务，不要将它当作新的待办。涉及 Next.js API 前，阅读项目 node_modules/next/dist/docs/ 中对应的本机文档。

二、当前项目
- Next.js 16.3.1（Turbopack）、React 19.2.8、Tailwind 4.3.3、Zustand 5.0.14、Framer Motion 11.18.2。
- 180 产品，6 分类各 30，1150 张本地图；数据来自真实品牌，但旧导入材质/规格和部分分类仍需来源核验。
- 设计方向：精密骑行目录 × 编辑式产品陈列。
- 已升级首页、导航、商城/搜索、商品详情、购物车/结账、辅助页及 9 个政策页。
- 认证是 Mock API；结账是本地前端流程，真实支付/订单后端待接入。
- Contact 生成 mailto 草稿，由用户邮箱应用发送。

三、接手步骤
1. 读取文档和相关源码，检查实际文件状态。
2. 检查 3216 监听进程及命令行，确认属于本站后再停止或切换；服务可能已随旧会话结束。
3. 在项目目录启动所需服务：开发用 node node_modules/next/dist/bin/next dev -p 3216；生产须先 build 再 start。
4. 打开首页及关键购买页面，核验实际渲染和客户端交互，不以 HTTP 200 代替功能检查。
5. 简要汇报接手状态和差异，向我确认下一轮目标。

四、硬约束
- 零编造评价、评分、销量、用户数、测试成绩、合作关系、创始故事。
- 产品图片仅本地 /products/，保持产品与图片对应；不引入 CDN/远程图片资源。
- 固定品牌：Slate #1B2A41、Sand #F6F3EC、Burnt Orange #C75000；Syne + Archivo。
- 保持 chainline-band / dock-nav / lane-stripe / wheel-frame / elevation-path。
- 禁四等分网格；UI 圆角仅 6/10px；缓动统一 cubic-bezier(0.32, 0.72, 0, 1)。
- 不新增 loading.tsx；页面 Suspense fallback 必须有静态 H1；保持真实 404 + noindex + H1。
- 维护 API、canonical、noindex、JSON-LD、sitemap、购物车和结账流程。
- 保持 Tailwind source(none) + 精确 @source；字体用 font-display / font-body；保留 allowedDevOrigins 的回环地址配置和减少动效 CSS 可见兜底。
- 根 .gitignore 忽略 sites/，git status 为空不代表本站已被 Git 跟踪或备份。

五、后续改动验证
每次代码改动后在项目目录运行：
node node_modules/typescript/bin/tsc --noEmit
node audit-format.cjs

完成一轮工作后按改动范围运行 audit-deep、check-routes、生产构建、浏览器交互/响应式/无障碍和 render 检查，再更新交接文档。不要使用 npx tsc。

上一轮基线：tsc 0 错误；audit-format 153/153；audit-deep 0 问题；routes 36/36；render 12/12；build 211/211；110 次响应式检查、26 项交互/数据检查、14 项购买旅程检查通过；自动无障碍检查 0 违规。

浏览器脚本、最新截图和 JSON 证据路径见 CODEX-HANDOFF.md。临时目录可能被清理，先核对可用性；区分“历史通过”与“本轮已验证”。

收到具体目标后按目标推进。如果继续做较大设计调整，先给基于当前截图的审计与方案，待我确认后实施。完成后报告改动、实际验证结果及未完成事项，并更新 HANDOFF.md / DESIGN-HANDOFF.md / CODEX-HANDOFF.md。
```
