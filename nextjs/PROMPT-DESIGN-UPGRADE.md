# SITE-016 前端设计优化升级 — 新对话提示词

> **历史任务，已完成。** 此文件保留首轮升级要求供溯源。后续 Codex 新会话请使用 [CODEX-START-PROMPT.md](./CODEX-START-PROMPT.md)，先读 [CODEX-HANDOFF.md](./CODEX-HANDOFF.md) 获取当前状态。

> 复制下方 ``` 代码块内全部内容，粘贴到新对话框开头。

```
任务：对 SITE-016（Chainline Supply 骑行配件电商站）进行前端设计优化升级。

## 第一步：读取交接文档（必读，含全部上下文）
1. D:\site-factory\sites\site-016-cycling-accessories\nextjs\DESIGN-HANDOFF.md（设计交接：品牌、token、签名元素、组件、页面结构、约束、验证命令、已知坑）
2. D:\site-factory\sites\site-016-cycling-accessories\nextjs\HANDOFF.md（技术交接）

## 项目
- 路径：D:\site-factory\sites\site-016-cycling-accessories\nextjs\
- 端口：3216
- 栈：Next.js 16.3.1（Turbopack）+ React 19.2.8 + Tailwind v4 + Zustand 5 + Framer Motion 11
- 数据：180 产品 / 1150 本地图（真实骑行品牌数据，非占位）

## 技能（项目已装，按需启用）
- redesign-existing-projects：审计现有设计 + 升级不破坏功能（主技能，先用它做全站设计审计）
- design-taste-frontend：反 AI 模板检查
- high-end-visual-design：高端视觉标准
- frontend-super：CSS 2026 / Motion/GSAP/Lenis / View Transitions / 评分 0-100
- web-typography / color-theory / accessibility / ui-design：分项复核

## 工作流程
1. 先跑 dev server（3216）+ 通读 DESIGN-HANDOFF.md
2. 用 redesign-existing-projects 做设计审计：识别 AI 模板痕迹、层级/排版/动效/响应式短板，输出问题清单（按优先级排序）
3. 向我汇报审计结论 + 升级方案，我确认后再动手（不要直接大改）
4. 实施：按确认的方案逐页升级，每次改动后 tsc + audit-format 必须全绿
5. 完工：全量复验（tsc / audit-format 153 / audit-deep / check-routes 36 / render 12 页 h1）+ 更新 HANDOFF.md 与 DESIGN-HANDOFF.md

## 绝对约束（违反=重做）
- 零编造内容（评价/评分/用户数/故事）
- 零 CDN/外链资源；图片仅本地 /products/
- 品牌色/字体体系不变（Slate #1B2A41 + Sand #F6F3EC + Burnt Orange #C75000；Syne + Archivo）
- 签名元素（chainline-band / dock-nav / lane-stripe / wheel-frame / elevation-path）强化但不删除
- 禁 4 列等分网格；缓动统一 cubic-bezier(0.32,0.72,0,1)；圆角仅 6/10px
- 不引 loading.tsx（Next 16 吞 404 状态码）；Suspense fallback 必须含静态 h1
- 不破坏：API 路由 / canonical / noindex / JSON-LD / sitemap / 购物车与结账功能

## 目标
从"已实现完整功能 + 有品牌语言"升级到"高端作品集级"。保功能，提质感。做完汇报改动清单 + 验证结果。
```
