# prompt

能直接复制的中文 AI 编码提示词、规则和配置。线上地址：<https://prompt.xiaoming728.com>

页面上可以直接改提示词，复制得到的是改后的版本。改动只存在浏览器本机。

## 内容

| 位置 | 内容 |
| --- | --- |
| `content/official/*.md` | Claude Code 官方 Prompt Library 的中文译文，52 条 |
| `content/layers.json` | 五层 AI 工程提示词，100 条，附出处和原文摘录 |
| `content/thinking.yaml` | 本站自己写的通用思考提示词。选题受 [AIHOT Prompt 合集](https://aihot.news/prompts) 启发，没有转载原文 |
| `src/data/sections/*.ts` | 规划模式、Rules、Hooks、Skills 和各开源框架 |

`content/official` 在构建时校验：缺字段、枚举写错、占位符没有默认值、编号重复，构建都会失败。

不要把 AIHOT 的原文直接搬进来。它的[使用规则](https://aihot.news/terms)要求公开再分发前先取得书面授权。

## 开发

需要 Node.js 22.23.4 或更高版本。`.node-version` 写明 CI 和 Cloudflare 构建用的版本。

```bash
npm install
npm run dev       # 本地开发
npm run verify    # 类型检查、测试、构建
npm run preview   # 用 Wrangler 预览构建结果，和线上行为一致
```

站点用 Astro 生成纯静态页面，配色和字体风格取自 [mstack](https://github.com/xiaoming728/mstack) 的站点。

## 发布

Cloudflare Workers Builds 连接本仓库，`main` 有新提交就自动构建并上线。配置：

- Worker 名称：`prompt-site`，要和 `wrangler.jsonc` 一致
- 构建命令：`npm run build`
- 部署命令：`npx wrangler deploy`
- 生产分支：`main`

GitHub Actions 只做检查，不发布。手动发布用 `npm run deploy`，回退用 `npx wrangler rollback --name prompt-site`。
