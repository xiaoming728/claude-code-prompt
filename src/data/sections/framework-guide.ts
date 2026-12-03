import type { SectionContent } from '../../types.js';

export const frameworkGuideContent: SectionContent = {
  id: 'framework-guide',
  label: '框架选型对比',
  repoUrl: 'https://github.com/xiaoming728/claude-code-prompt',
  intro:
    '开源社区的 AI 编码框架（Matt Pocock Skills、Comet、Superpowers、OpenSpec、ECC、gstack）看似都在做“规划、编码、审查、测试”，但各自的设计哲学与适用边界截然不同。不要全部叠在一起用——按你的项目复杂度选一套主力即可。',
  principle:
    '选型铁律：小改动直接对话；中等需求用轻组合（Matt Pocock / Superpowers）；跨模块强门禁交付上状态机（Comet）；缺安全与钩子脚手架看 ECC；一人公司缺全职能角色看 gstack。',
  groupLabels: { skills: '六大框架定位对比', usage: '推荐黄金组合' },
  install: [],
  skills: [
    {
      name: 'Matt Pocock Skills（338k★ · 轻组合 / 工程师控盘）',
      description: '最适合日常中大型编码：小而锋利的独立技能（/grill-with-docs、/tdd、/diagnosing-bugs、/code-review），不接管流程、随时可插拔，强烈推荐作为全栈工程师常驻底座。',
      example: '适用：日常功能开发、疑难排障、代码架构深化、不想被重流程绑架的资深开发者',
    },
    {
      name: 'Superpowers（331k★ · 强纪律方法论）',
      description: '把头脑风暴、写计划、Git Worktree 隔离、子代理双段审查（规格+质量）和完成前取证固化成严格工作流，适合需要“防 AI 偷懒”的团队。',
      example: '适用：希望 Agent 严格按 Brainstorm → Plan → Subagent → Verify 走完闭环',
    },
    {
      name: 'Comet（Native + Classic · 强状态机与 Hook 门禁）',
      description: '融合规格管理与阶段守门（Shape → Build → Verify → Archive），用 Hook Router 在非 Build 阶段硬性拦截代码写入，并内置项目记忆与上下文按需投递。',
      example: '适用：跨模块复杂需求、多轮迭代、需要严格验收隔离与断点恢复的工程团队',
    },
    {
      name: 'OpenSpec（规格驱动 SDD）',
      description: '专注“做什么”的生命周期管理（proposal / design / delta spec / archive），把变更意图清晰留在 Git 里，适合多人协作需要留痕的项目。',
      example: '适用：已有固定开发习惯，只想补齐「规格先于代码」文档契约的团队',
    },
    {
      name: 'ECC（Harness 性能与安全脚手架）',
      description: '打包了 agents、hooks、rules、安全扫描（AgentShield）与持续学习机制，主打开箱即用的运行环境优化。',
      example: '适用：想快速参考成熟的 Hook / 安全扫描 / Profile 分层配置',
    },
    {
      name: 'gstack（虚拟工程团队角色集）',
      description: '把 CEO 战略评审、设计评审、QA 真实浏览器巡检、性能基准与发布串成 40+ 个角色命令，主打“一人跑出完整团队产出”。',
      example: '适用：独立开发者、创业团队需要补齐产品/设计/QA/安全多视角评审',
    },
  ],
  usage: [
    {
      name: '推荐的黄金组合（不冲突、低噪音）',
      description: '日常主力用 Matt Pocock Skills（负责思考、排障、TDD、双轴审查）；跨模块大需求切到 Comet（负责强阶段门禁与独立验收）；全局配 3–5 条自己的 Rules + 危险命令 Hooks 托底。',
      example: '小改动：直接对话\n中等需求：/grill-me → /tdd → /code-review\n复杂需求：/grill-with-docs → /comet（Shape → Build → Verify → Archive）',
    },
  ],
};
