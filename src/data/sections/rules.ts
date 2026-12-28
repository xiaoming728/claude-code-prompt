import type { SectionContent } from '../../types.js';

export const rulesContent: SectionContent = {
  id: 'rules',
  label: '精选 Rules',
  repoUrl: 'https://code.claude.com/docs/en/memory',
  intro:
    '属于 L2 Context Engineering（上下文工程）。这里收录经过 5 个月跨项目实战筛选、已完全脱敏的 5 条高杠杆规则片段，可直接粘贴到全局 `~/.claude/CLAUDE.md` 或仓库 `AGENTS.md` 中。原则是“宁缺毋滥”：只写反复踩坑且模型真的会遵守的硬约束。',
  principle:
    '规则不是写得越多越好——过长的 CLAUDE.md 会稀释注意力。每条规则必须回答“什么场景触发 + 明确禁令/动作 + 如何验证”，过期即删。',
  groupLabels: { install: '分层放置位置', skills: '精选通用规则（一键复制）', usage: '日常维护方式' },
  install: [
    {
      name: '分层放置位置约定',
      description: '通用工作流与红线放全局用户目录；技术栈与构建命令放仓库根目录；模块特有规矩下沉到子目录 CLAUDE.md 按需加载。',
      example: '~/.claude/CLAUDE.md          # 全局通用规则（跨项目）\n<repo>/CLAUDE.md             # 仓库构建、测试、目录地图\n<repo>/frontend/CLAUDE.md    # 模块局部约束（按需加载）',
    },
  ],
  skills: [
    {
      name: 'Rule 1 · 交付契约（先取证再下结论）',
      description: '根治 AI “凭记忆编造”和“只跑单测就宣称修好”的通病，强制所有结论带文件行号或真实命令输出。',
      example: `## 交付契约
- 先取证再下结论：结论指到 \`文件:行\`、命令输出或来源链接；未核实的标"未验证"，不编造。
- 动手前用一句话明确"最终产物 + 完成标准"；理解偏差返工代价高时先澄清再动手。
- 停止条件：完成标准必须在真实路径上验证过（UI 在真实浏览器测、部署看真实日志/接口）；只做了 typecheck/单测/无头截图时，必须写明"替代验证通过，未在真实路径验证"。
- 同一问题第二次被报告时，停止补丁式修改，先定位根因。`,
    },
    {
      name: 'Rule 2 · 按任务规模选流程（防过度工程）',
      description: '防止小改也走重流程、大改又直接裸写，把开发节奏分层固化。',
      example: `## 按任务规模选流程
- 简单（配置、问答、一次性脚本、小改动）：直接做。
- 中等（目标清楚、范围有限的功能或修复）：先 /grill-me 澄清边界 → 实现 → 对照结论审 diff 并跑测试。
- 复杂（跨模块、多轮迭代、需严格验收）：先出规格与计划 → 隔离 worktree 实施 → 独立会话验收。
- 超大/方向模糊：先画决策地图逐个收敛，只做规划不做实现。`,
    },
    {
      name: 'Rule 3 · 思维快捷键（自动触发高质量思考）',
      description: '点名方法论 + 触发条件即可激活模型的严谨推理，无需写长篇分步废话。',
      example: `## 思维快捷键
- 第一性原理：要求"继续优化现有方案"时，先回到真实目标和最小必要解。
- 奥卡姆剃刀：交付前删掉所有非必要抽象；效果相近时选复杂度更低的。
- 对抗性审查：做 review 时优先找能推翻核心假设的反例，而不是为方案找理由。
- 根因分析（5 Whys）：修 bug 必须追到根因，只能修症状时明确说明。
- 契约优先：测试预期值必须来自需求/业务契约，不能拿系统当前返回值当正确答案。`,
    },
    {
      name: 'Rule 4 · Git 主分支与发版红线',
      description: '不可逆操作（单向门）的硬约束，防止 Agent 误把未验证改动直接推上生产分支。',
      example: `## Git 分支与发版红线
- 禁止自主提交或推送 \`master\` 分支：任何对 \`master\` 的 commit / merge / rebase / push 必须先获明确确认。
- 确认前先用 \`git ls-remote --symref origin HEAD\` 核实远端默认分支（main vs master），不凭猜测操作。
- 合入发版分支前必须完成变更核对、构建/测试验证与回滚检查。`,
    },
    {
      name: 'Rule 5 · Worktree 与临时目录规范',
      description: '防止并行开发和临时脚本把工作区上级目录弄脏，任务结束顺手清理。',
      example: `## Worktree 与临时目录位置
- 手工 \`git worktree add\`、临时运行日志与构建暂存一律放在当前仓库的 \`.worktrees/\` 下，并确认已被 \`.gitignore\` 或 \`.git/info/exclude\` 忽略。
- 不在仓库上级目录新建同级临时文件夹；任务结束后删掉自己建的 worktree 和临时目录。`,
    },
  ],
  usage: [
    {
      name: '纠正即设防（Compounding Rule 更新）',
      description: '能自动检查的错误交给工具。只有需要判断的例外才写进规则。',
      example: `针对「{mistake}」，找出根因，优先通过接口或类型排除错误写法，其次用自动检查拦截。用错误示例和合法例外验证效果。
复用前先核实范例是否仍被推荐，别照搬临时补丁。只有必须人工判断时才更新 {file}，写清适用范围，不把局部纠正扩大成全局禁令。`,
      slots: { mistake: '修改接口未同步更新前端类型', file: 'CLAUDE.md' },
    },
  ],
};
