import type { SectionContent } from '../../types.js';

export const mattpocockContent: SectionContent = {
  id: 'mattpocock',
  label: 'Matt Pocock Skills',
  repoUrl: 'https://github.com/mattpocock/skills',
  intro:
    'Matt Pocock（Total TypeScript 作者）开源的「Skills For Real Engineers」（338k+ Stars）。与接管全流程的重型框架不同，它主打小而可组合的工程技能包，把软件工程基本功（需求拷问、领域建模、深模块设计、TDD、系统排障、双轴代码审查）封装为可独立调用的 Skill，把架构控制权牢牢留在工程师手里。支持 Claude Code、Codex、GitHub Copilot、Gemini CLI 与 Cursor。',
  principle:
    '不让重型流程框架夺走你的控制权：通过「User-invoked 编排技能 + Model-invoked 纪律技能」两层拆分，解决 AI 编码四大失效模式——理解偏差、术语啰嗦、缺少反馈循环、代码库熵增。',
  install: [
    {
      name: 'Claude Code 插件安装（自动更新）',
      description: '通过官方插件市场安装，默认随上游仓库自动更新，开箱即用全部工程与效率技能。',
      example: 'claude plugin install mattpocock-skills@claude-plugins-official',
    },
    {
      name: 'Codex 插件安装',
      description: '添加 mattpocock/skills 市场并启用插件，启动时自动同步最新版本。',
      example: 'codex plugin marketplace add mattpocock/skills && codex plugin add mattpocock-skills@mattpocock',
    },
    {
      name: '通用 skills.sh 安装（可本地魔改）',
      description: '将可编辑的 SKILL.md 副本安装到指定 Agent（cursor / opencode / windsurf 等），适合按团队习惯二次定制。',
      example: 'npx skills@latest add mattpocock/skills -a {agent}',
      slots: { agent: 'cursor' },
    },
    {
      name: '仓库一次性初始化',
      description: '每个仓库首次接入时运行一次，配置 Issue Tracker、Triage 标签与领域文档存放位置。',
      example: '/setup-matt-pocock-skills',
    },
  ],
  skills: [
    {
      name: '/grill-me 与 /grill-with-docs',
      description: '最核心的需求拷问技能：沿设计树逐支追问直到消灭所有模糊假设；with-docs 版还会同步提炼领域词汇表（GLOSSARY.md）与架构决策记录（ADR）。',
      example: '/grill-with-docs {topic}',
      slots: { topic: '重构订单状态机并支持部分退款' },
    },
    {
      name: '/to-spec 与 /to-tickets',
      description: '把已对齐的对话零损耗沉淀为规格文档，再拆成带阻塞依赖边（blocking edges）的垂直切片任务卡（tracer-bullet tickets）。',
      example: '/to-spec',
    },
    {
      name: '/implement 与 /implement-spec',
      description: '按规格或任务图落地代码：在预设接缝处自动驱动 /tdd，并在提交前以 /code-review 收口；implement-spec 支持多子代理并发推进就绪任务。',
      example: '/implement-spec {spec}',
      slots: { spec: 'specs/refund-flow.md' },
    },
    {
      name: '/diagnosing-bugs',
      description: '面向疑难 Bug 与性能回退的纪律化排障循环：先建必红复现回路 → 最小化 → 提假设 → 插桩取证 → 修复 → 固化回归测试。',
      example: '/diagnosing-bugs {symptom}',
      slots: { symptom: '并发提交偶发重复扣款' },
    },
    {
      name: '/code-review',
      description: '并行双轴代码审查：子代理 A 查编码规范与代码坏味道（Standards），子代理 B 逐条核对是否忠实满足原始需求规格（Spec），互不污染。',
      example: '/code-review {base}',
      slots: { base: 'origin/main' },
    },
    {
      name: '/improve-codebase-architecture',
      description: '定期巡检代码库寻找“深模块（deep modules）”重构机会，生成可视化 HTML 报告并对选定候选做深度拷问。',
      example: '/improve-codebase-architecture',
    },
    {
      name: '/wayfinder',
      description: '面对单会话装不下的超大/方向模糊任务，在 Issue Tracker 上绘制决策地图，逐个解决决策 Ticket，只规划不盲写。',
      example: '/wayfinder {initiative}',
      slots: { initiative: '多租户权限体系迁移' },
    },
    {
      name: '/tdd · /prototype · /research · /handoff',
      description: '四大高频模型自动调用技能：红绿重构垂直切片（tdd）、一次性原型验证（prototype）、一手源后台调研（research）与跨会话无损交接（handoff）。',
      example: '/ask-matt 我现在卡在 {situation}，该用哪个技能？',
      slots: { situation: '需求还模糊但要先验证交互' },
    },
  ],
  usage: [
    {
      name: '中等需求标准四连招',
      description: '需求澄清与领域对齐 → 沉淀规格 → TDD 实施 → 双轴代码审查，兼顾速度与架构质量。',
      example: '/grill-with-docs {feature} → /to-spec → /implement → /code-review',
      slots: { feature: '新增团队角色权限管理' },
    },
    {
      name: '会话结束反向体检开发环境',
      description: '用 /retro 复盘本次会话中的摩擦点，按严重度给出导航、自动化检查、CLAUDE.md 与工具链改进建议。',
      example: '/retro',
    },
  ],
};
