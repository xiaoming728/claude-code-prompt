import type { SectionContent } from '../../types.js';

export const cometContent: SectionContent = {
  id: 'comet',
  label: 'Comet',
  repoUrl: 'https://github.com/rpamis/comet',
  intro:
    'Comet（@rpamis/comet）是一套面向复杂工程需求的强状态机工作流框架，现支持 Native（Shape → Build → Verify → Archive）与 Classic（Open → Design → Build → Verify → Archive）双轨流程。它通过统一的 Hook Router 在非 Build 阶段硬性拦截代码写入，保证规格对齐、独立只读验收与断点可恢复，并内置 `comet task` 上下文按需投递与项目记忆（`comet knowledge` / `comet memory`）能力，避免长上下文漂移与跳过门禁。',
  principle:
    '一个需求只由一个 workflow/change 管理，非 Build 阶段由 Hook Router 确定性拦截普通实现写入；验收与实施严格隔离，发现问题必须先回到 Build 再改代码。',
  install: [
    {
      name: 'npm install -g @rpamis/comet',
      description: '全局安装 Comet 命令行工具，供后续在项目中运行 comet init 等命令。',
      example: 'npm install -g @rpamis/comet',
    },
    {
      name: 'npx skills add rpamis/comet',
      description: '为使用通用 skills CLI 的平台（如 OpenClaw、Hermes）安装 Comet 技能包。',
      example: 'npx skills add rpamis/comet',
    },
    {
      name: 'comet init',
      description: '在项目中初始化 Comet 工作流，交互式选择目标 AI 平台、安装范围（项目级或全局）、技能语言，以及是否同时安装 OpenSpec、Superpowers、CodeGraph 等依赖。',
      example: 'comet init [path] [--yes] [--scope <scope>] [--language <lang>]',
    },
    {
      name: 'comet update',
      description: '在 npm 包升级后刷新已部署的技能文件，保持 slash 命令为最新版本。',
      example: 'comet update [path] [--scope <scope>] [--language <lang>]',
    },
  ],
  skills: [
    {
      name: '/comet',
      description:
        '五阶段工作流的主入口，自动检测当前 change 所处阶段并分发到对应子命令；可在命令后附带一段自然语言描述表明意图（如是否为 bug 修复），辅助判断是否命中 hotfix/tweak 预设路径或创建新 change。',
      example: '/comet {description}',
      slots: { description: '修复登录页在暗色模式下提交按钮不可点击的问题' },
    },
    {
      name: '/comet-open',
      description: '阶段 1（开启）：通过 OpenSpec 提出并探索需求，创建 proposal、design、tasks 三件套。',
      example: '/comet-open',
    },
    {
      name: '/comet-design',
      description: '阶段 2（深度设计）：通过 Superpowers 的 brainstorming 产出 Design Doc 和 delta spec。',
      example: '/comet-design',
    },
    {
      name: '/comet-build',
      description: '阶段 3（计划与构建）：制定实施计划并落地代码、提交，由 Superpowers 驱动执行。',
      example: '/comet-build',
    },
    {
      name: '/comet-verify',
      description: '阶段 4（验证与收尾）：验证实现是否符合设计，生成验证报告并处理开发分支。',
      example: '/comet-verify',
    },
    {
      name: '/comet-archive',
      description: '阶段 5（归档）：按 OpenSpec delta 语义把 change 的规格变更合并进主 spec 并归档。',
      example: '/comet-archive',
    },
    {
      name: '/comet-hotfix',
      description: '预设路径：跳过 brainstorming，直接走 open → build → verify → archive，适用于不涉及新能力设计的 bug 修复。',
      example: '/comet-hotfix',
    },
    {
      name: '/comet-tweak',
      description: '预设路径：跳过 brainstorming 与完整计划，适用于文案、配置、文档等局部小改动。',
      example: '/comet-tweak',
    },
  ],
  usage: [
    {
      name: 'comet status',
      description: '查看当前项目中活跃的 change 及推荐的下一步操作。',
      example: 'comet status [path] [--json]',
    },
    {
      name: 'comet dashboard',
      description: '启动本地只读可视化仪表盘，浏览工作流状态。',
      example: 'comet dashboard [path] [--port <port>] [--no-open]',
    },
    {
      name: 'comet doctor',
      description: '诊断本地 Comet 安装是否存在问题。',
      example: 'comet doctor [path] [--scope <scope>]',
    },
    {
      name: 'comet uninstall',
      description: '安全移除 Comet 安装的技能文件、rules 和 hooks。',
      example: 'comet uninstall [path] [--force] [--scope <scope>]',
    },
  ],
};
