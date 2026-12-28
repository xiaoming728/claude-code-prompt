# 提示词站改版：Astro 架构、mstack 视觉、Cloudflare 自动部署

状态：已定稿　基线：main@99a7fec　更新：2026-12-28

## 目标与边界

- 问题：用户不喜欢现有界面；现有站点是单页应用，挂在 GitHub Pages 上。
- 做成什么样：视觉与 mstack.xiaoming728.com 一致的 Astro 静态站，挂在 prompt.xiaoming728.com，main 有新提交就自动上线。
- 给谁用：用 Claude Code、Codex、Cursor 写代码，想直接复制提示词的人。
- 完成标准：R-001 至 R-006 验收通过，并在线上地址走通一次搜索、编辑、复制、刷新。
- 不做：多语言、登录、后台、浅色主题（mstack 只有纯黑一种）；不改原有提示词和板块的文字内容。

## 功能地图

地图：新建（仓库还没有功能地图，交付时问用户要不要建）

| 子功能 | 功能文件 | 处理 | 需求 | 用户入口和看到的结果 |
| --- | --- | --- | --- | --- |
| `home` | site.md | 修改 | R-001 | 打开首页 → 可直接改和复制的提示词窗口、五层台阶、全部板块、GitHub star |
| `browse-prompts` | site.md | 修改 | R-002 | 进入任一板块页 → 搜索、筛选、看到条数 |
| `edit-copy` | site.md | 修改 | R-003 | 改高亮处 → 点复制 → 剪贴板是改后的文字，刷新后还在 |
| `thinking` | site.md | 新增 | R-004 | 打开 /thinking → 四组思考提示词，可跳到 AIHOT |
| `content-check` | site.md | 沿用 | R-006 | 改 `content/official` 后构建 → 内容写错时构建失败并指出是哪一条 |
| `deploy` | site.md | 修改 | R-005 | 推送 main → Cloudflare 自动构建并上线 |

## 需求表

| 编号 | 类型 | 处理 | 需求 | 验收 |
| --- | --- | --- | --- | --- |
| R-001 | 界面 | 修改 | 沿用 mstack 的配色和字体风格，首页结构是本站自己的；导航、首屏、页尾都能去 GitHub 点 star | 桌面 1440 和手机 390 宽都没有横向滚动和文字溢出；开启「减少动态效果」时内容完整可见 |
| R-002 | 界面 | 修改 | 原有 13 个板块的内容一条不少，各有独立网址，可搜索和筛选 | 官方 52 条、五层 100 条、11 个板块全部渲染；搜不到时有提示并能一键清空 |
| R-003 | 界面 | 修改 | 提示词可原地编辑、复制、重置，改动存在本机 | 复制得到改后的文字；刷新后保留；重置后恢复原文；按后退回来或在别的标签页改过时，显示最新内容 |
| R-004 | 界面 | 新增 | 补充通用思考提示词，注明与 AIHOT 的关系并链接过去 | 四组都有内容；页面写明是本站所写；链接能打开 |
| R-005 | 非界面 | 修改 | 用 Cloudflare Worker 静态资源托管，合入 main 自动发布 | 线上域名返回 200；不存在的网址返回 404 页和 404 状态码 |
| R-006 | 非界面 | 沿用 | 构建时校验官方提示词的字段、枚举和占位符 | 缺字段、枚举错误、占位符没有默认值、编号重复时构建失败 |

## 规则与权限

- 数据只存在浏览器 localStorage；浏览器禁用存储时，编辑和复制照常可用，只是不保存。
- 剪贴板不可用时选中文字，提示用户自己复制。
- 不复制 AIHOT 原文。

## 决策表

| 编号 | 状态 | 决策或问题 | 依据 |
| --- | --- | --- | --- |
| D-001 | 已定 | 改用 Astro，视觉与部署照 mstack | 用户 2026-12-28 要求 |
| D-002 | 待定 | R-004 不搬 AIHOT 全文，改为自写并链接。拿到书面授权后可换成全文 | https://aihot.news/terms 第 4 条：公开镜像、批量公开再分发须先取得书面授权；其网页也拒绝程序读取 |
| D-003 | 待定 | 去掉浅色主题，影响 R-001 | mstack 只有纯黑一种 |
| D-004 | 已定 | 每个板块一个静态网址，不再是单页应用 | 可以分享、可被搜索引擎收录，内容不依赖脚本 |
| D-006 | 已定 | 首页不照搬 mstack，去掉倾斜卡片、联动连线图和掉落方块；加 GitHub star 入口 | 用户 2026-12-28 要求 |
| D-007 | 已定 | 导航右侧和 mstack 同序：博客、★ GitHub、下拉菜单；手机上和 mstack 一样收起博客，页脚仍有 | 用户 2026-12-28 要求 |
| D-005 | 已定 | 停止发布 GitHub Pages，旧的 gh-pages 分支和旧网址保留不动 | 删除分支属于删数据，需用户同意 |

## 技术设计

- 红线：不改 `content/official`、`content/layers.json` 和 `src/data/sections` 的文字。
- 改法：所有来源在构建时统一成 `Page → Group → Entry`，一个组件渲染；交互只有一个小脚本。
- 接口与数据：localStorage 键为 `prompt:v1:<板块>:<条目>`，值是改后的纯文本。

```text
content/
├── official/            [修改] 由 content/prompts 改名，内容不动
├── layers.json          [修改] 由 public/engineering-prompts.json 移来，内容不动
└── thinking.yaml        [新增] 自写的思考提示词
src/
├── lib/template.ts      [新增] 把模板拆成文字和可填项，并从改后的文字还原
├── lib/official.ts      [新增] 读取并校验官方提示词
├── lib/pages.ts         [新增] 全部板块的统一数据
├── lib/library.ts       [新增] 搜索、筛选、编辑、复制
├── lib/burst.ts         [新增] 复制成功时的星星，取自 mstack
├── components/          [修改] Layout、Entry
├── pages/               [新增] 首页、板块页、404
└── styles/site.css      [新增] 基础样式取自 mstack，首页和板块页自写
wrangler.jsonc           [新增] Worker 与域名
.github/workflows/ci.yml [新增] 只检查不发布，替代 deploy.yml
```

## 实现地图

- R-001 → 首页与板块页 → `Layout.astro`、`site.css`、`index.astro` → T-002
- R-002 → 板块页 → `pages.ts` 汇总数据 → `[page].astro` 渲染 → `library.ts` 筛选 → T-001 T-002
- R-003 → 条目卡片 → `Entry.astro` → `library.ts` → localStorage → T-002
- R-004 → /thinking → `thinking.yaml` → T-001
- R-005 → 推送 main → Cloudflare Workers Builds → `wrangler.jsonc` → T-003
- R-006 → 构建 → `official.ts` 校验失败就抛错 → T-001

## 任务表

| 编号 | 覆盖 | 前置 | 任务与产物 | 可写范围 | 验收命令与预期 | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| T-001 | R-002 R-004 R-006 | 无 | 数据层与测试 | content、src/lib、tests | `npm test` 全部通过 | 完成 |
| T-002 | R-001 R-002 R-003 | T-001 | 页面、样式、交互 | src、public | `npm run verify` 通过，真实浏览器走通 | 完成 |
| T-003 | R-005 | T-002 | 部署配置、CI、README、上线 | wrangler.jsonc、.github、README.md | 线上域名 200，错误网址 404 | 进行中 |

## 风险与上线

- 无 DDL。首次发布会在 Cloudflare 新建 Worker `prompt-site` 和域名 prompt.xiaoming728.com（上线前查过，该域名没有任何 DNS 记录）。
- 回退：`npx wrangler rollback --name prompt-site`，或在 Cloudflare 后台选旧版本。
