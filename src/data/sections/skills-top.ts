import type { SectionContent } from '../../types.js';

export const skillsTopContent: SectionContent = {
  id: 'skills-top',
  label: '高频 Skills 精选',
  repoUrl: 'https://github.com/obra/superpowers',
  intro:
    '装 100 个 Skill 只会撑爆上下文并互相冲突。这里是从 5 个月真实研发记录中筛选出的 Top 10 通用工程 Skill（跨越 L1–L5 五层），覆盖澄清、调研、排障、TDD、防过度设计、代码审查与交付验收，全部跨技术栈复用。',
  principle:
    '宁可用熟 10 个高杠杆通用 Skill，也不要囤积 100 个从不触发的装饰技能。每个 Skill 应该解决一个高频且代价高昂的工程失败模式。',
  groupLabels: { install: '获取方式', skills: 'Top 10 高频通用 Skill', usage: '定期瘦身' },
  install: [
    {
      name: '核心组合来源',
      description: 'Top 10 精选主要来自 Superpowers（331k★）、Matt Pocock Skills（338k★）与 Ponytail（反过度工程）三大高口碑开源库。',
      example: 'claude plugin install mattpocock-skills@claude-plugins-official\n# Superpowers 与其他按需通过 npx skills add 单独拉取',
    },
  ],
  skills: [
    {
      name: '1. /grill-me（L1 Prompt · 需求拷问）',
      description: '中等及以上需求动手前必跑：让 Agent 沿设计树逐项追问，直到剩余问题不再改变架构方向或验收结果。',
      example: '/grill-me 我打算实现 {goal}，请逐个拷问我把边界和风险理清',
      slots: { goal: '多端配置同步机制' },
    },
    {
      name: '2. /grill-with-docs（L2 Context · 领域建模）',
      description: '在需求拷问的同时沉淀共享术语表（GLOSSARY.md）和 ADR，让后续所有会话用统一业务语言沟通。',
      example: '/grill-with-docs {domain}',
      slots: { domain: '计费与订阅状态机' },
    },
    {
      name: '3. /research（L2 Context · 一手源调研）',
      description: '派发后台只读子代理查官方文档、源码与一手规范，把带引用的调研结论写入仓库 Markdown，不污染主会话上下文。',
      example: '/research 调研 {topic}，只引用官方文档与源码，输出带引用的结论文件',
      slots: { topic: 'Vite 6 与 Playwright 组件测试最佳实践' },
    },
    {
      name: '4. /ponytail（L1/L2 · 反过度工程）',
      description: '懒惰资深工程师模式：强制用最小改动完整解决问题，交付前删掉一切“为了未来可能用到”的冗余抽象。',
      example: '/ponytail 用最简单、改动最小且不引入新依赖的方案解决 {task}',
      slots: { task: '表单草稿本地防丢失' },
    },
    {
      name: '5. /tdd（L3 Harness · 红绿重构）',
      description: '强制先写失败测试并亲眼看到红灯，再写刚好变绿的最小实现，最后重构，杜绝 AI 写出永远为真的假测试。',
      example: '/tdd 按垂直切片实现 {feature}',
      slots: { feature: '优惠券叠加计算引擎' },
    },
    {
      name: '6. /verification-before-completion（L3 Harness · 完成前取证）',
      description: '禁止凭记忆宣称“已修复/测试通过”，要求在最后一次编辑后重新运行真实命令并核对退出码。',
      example: '宣称完成前先执行 verification-before-completion：重跑 typecheck、测试与构建并贴出真实输出。',
    },
    {
      name: '7. /diagnosing-bugs（L4 Loop · 纪律排障循环）',
      description: '面对疑难 Bug 或性能回退时，严格走「必红复现 → 最小化 → 提假设 → 插桩取证 → 修复 → 回归测试」闭环。',
      example: '/diagnosing-bugs 排查 {bug}',
      slots: { bug: '生产环境偶发 WebSocket 断连不重连' },
    },
    {
      name: '8. /code-review（L5 Graph · 双轴并行审查）',
      description: '并行派发两个子代理分别从「代码规范/安全」与「需求规格符合度」双轴审查分支 diff，避免自我合理化。',
      example: '/code-review {base}',
      slots: { base: 'origin/main' },
    },
    {
      name: '9. /wayfinder（L5 Graph · 超大任务决策地图）',
      description: '单会话装不下、方向还模糊的大重构或新平台，先画决策地图逐个消除未知数，再分批落回常规开发流。',
      example: '/wayfinder {project}',
      slots: { project: '单体应用拆分为前后端独立部署' },
    },
    {
      name: '10. /handoff（L2 Context · 无损会话交接）',
      description: '长对话即将压缩或切换工具/机器前，把当前状态、已排除假设与下一步精确命令压缩成交接文档。',
      example: '/handoff 生成交接文档，方便我在全新会话或另一台机器继续推进',
    },
  ],
  usage: [
    {
      name: '定期做 Skill 体检瘦身',
      description: '每月盘点一次已安装的 Skills，删掉超过 30 天没触发过或职责重叠的技能，保持工具描述清爽。',
      example: '列出我当前全局与项目级已安装的全部 Skills 及其行数，标出职责重叠和长期未用的条目供我清理。',
    },
  ],
};
