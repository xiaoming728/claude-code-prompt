# AI 工程提示台（五层全栈实战工作台）

基于 **五层 AI Engineering（Prompt → Context → Harness → Loop → Graph）** 构建的中文 AI 编码实战工作台 SPA，涵盖官方 52 条 Prompt Library、五层工程 100 问、实战 Rules / Hooks / Top 10 Skills，以及 6 大主流开源框架选型（含 Matt Pocock Skills、Comet、Superpowers、OpenSpec、ECC、gstack）。

## 本地开发

```bash
npm install
npm run build:content   # 解析 content/prompts/*.md → public/prompts.json
npm run dev             # 启动 Vite dev server (http://localhost:5173)
```

## 构建、测试与自动部署

```bash
npm run typecheck       # TypeScript 类型检查
npm test                # Vitest 单元测试
npm run build           # build:content + vite build → dist/
npm run preview         # 本地预览 dist (http://localhost:4173)
```

已配置 `.github/workflows/deploy.yml`：推送 `main` 分支后自动运行类型检查、单元测试、构建并发布到 `gh-pages`。

## 目录结构

```text
content/prompts/                  52 条官方 Prompt Library 中文译文（权威源）
public/prompts.json               52 条官方提示词编译产物
public/engineering-prompts.json   五层 AI 工程 100 条全栈提示词（离线内置原文）
src/components/                   原生 Web Components（含五层工程手册与通用板块组件）
src/data/sections/                规划与自主模式、Rules、Hooks、Skills 精选、框架选型与 6 大开源框架
tests/unit/                       Vitest 单元测试
```
