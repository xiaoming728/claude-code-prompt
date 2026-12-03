import type { SectionContent } from '../../types.js';

export const planModeContent: SectionContent = {
  id: 'plan-mode',
  label: '规划与自主模式',
  repoUrl: 'https://code.claude.com/docs/en/permission-modes',
  intro:
    '从「只读规划（Plan Mode）」到「长任务自主循环（/goal、/loop、/batch）」，这是 Claude Code 最核心的四大运行模式。Plan Mode 把“先对齐方案再动手”变成权限级硬约束；/goal、/loop 与 /batch 则把验证循环和并行代码迁移变成内置原语。',
  principle:
    '先在只读模式把方案和验收标准定死，再放行自主执行：小改用默认模式，跨文件改动先 /plan，有明确验收条件的长任务交给 /goal 或 /batch 并行推进。',
  install: [
    {
      name: '.claude/settings.json（默认先规划）',
      description: '把规划模式设为项目默认权限模式，每次新开会话先只读探索、出计划，经你批准再放行写入。',
      example: '{\n  "permissions": {\n    "defaultMode": "plan"\n  }\n}',
    },
    {
      name: 'claude --permission-mode plan',
      description: '单次启动直接进入只读规划模式，无需修改项目配置。',
      example: 'claude --permission-mode plan',
    },
  ],
  skills: [
    {
      name: 'Shift+Tab / /plan（规划模式）',
      description: '循环切换默认模式 → 接受编辑 → 规划模式；或用 /plan 为单条提问临时开启只读探索与方案审批。',
      example: '/plan 规划一下如何实现 {change}，列出改动文件与验收标准，先不要动手',
      slots: { change: '给列表页加服务端分页与排序' },
    },
    {
      name: '/goal（长任务目标自主循环）',
      description: '定义清晰结果、范围与可机检的验收条件，Agent 每轮执行后自检条件是否满足，直到达标或触及停止条件才停机。',
      example: '/goal 完成 {target}，验收标准：{criteria}；全部通过前持续迭代修复',
      slots: { target: '全仓 ESLint 9 升级', criteria: 'npm run typecheck && npm test && npm run build 全绿' },
    },
    {
      name: '/loop（周期巡检与持续闭环）',
      description: '按固定间隔重复运行检查与修复任务（如盯 CI、盯部署日志、周期性回归巡检），替代人肉刷屏催办。',
      example: '/loop 5m 检查当前 PR 的 CI 状态，如出现失败则拉日志定位并修复',
    },
    {
      name: '/batch（多 Worktree 并行迁移）',
      description: '先交互式制定分片计划，再自动拉起多个隔离 Git Worktree 子代理并行执行机械迁移，各自验证通过后汇总。',
      example: '/batch 把全仓 {old} 迁移为 {new}，每个模块独立跑单测验证',
      slots: { old: '旧版 fetch 封装', new: '强类型 lib/api.ts 客户端' },
    },
    {
      name: 'Ctrl+G（在编辑器中直接修改计划）',
      description: 'Claude 输出计划后，用 Ctrl+G 在本地编辑器里直接删改计划文本，再让它严格按你改好的版本落地。',
    },
  ],
  usage: [
    {
      name: '跨文件重构标准起手式',
      description: '先在只读模式下摸清影响面并确认边界，避免 Agent 直接改乱十几个文件。',
      example: '规划一下如何重构 {target} 以实现 {goal}。列出改动文件、潜在回归点与回滚方式，我确认后再动手。',
      slots: { target: '支付模块', goal: '支持多币种与幂等回调' },
    },
    {
      name: '排查疑难 Bug 前先锁根因再改代码',
      description: '用只读模式先拿证据与最小复现，确认根因后再切编辑模式动手。',
      example: '{issue}。先只读排查并给出带文件行号的根因证据和最小修复方案，不要现在就改代码。',
      slots: { issue: '登录接口偶发返回 500' },
    },
  ],
};
