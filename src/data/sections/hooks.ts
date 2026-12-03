import type { SectionContent } from '../../types.js';

export const hooksContent: SectionContent = {
  id: 'hooks',
  label: '确定性 Hooks',
  repoUrl: 'https://code.claude.com/docs/en/hooks',
  intro:
    '属于 L3 Harness Engineering（运行环境与脚手架工程）。Rules 靠模型自觉遵守，总会偶发漏网；Hooks 是运行在工具调用前后的确定性脚本，100% 拦截高危操作与低级失误。这里精选 5 个最实用、跨项目可复用的门禁配方。',
  principle:
    '能用确定性脚本守住的红线，绝不只靠提示词祈祷。Hook 的退出码 `2` 会阻断工具执行并把 stderr 错误原因直接喂回给模型自行修正。',
  groupLabels: { install: '配置文件位置', skills: '确定性门禁配方（一键复制）', usage: '生效验证' },
  install: [
    {
      name: 'Claude Code Hook 配置文件位置',
      description: '个人全局门禁放在 `~/.claude/settings.json`，团队仓库门禁放在 `.claude/settings.json` 并提交到 Git。',
      example: '~/.claude/settings.json        # 全局 Hook（所有项目生效）\n.claude/settings.json          # 项目级 Hook（随仓库共享）',
    },
  ],
  skills: [
    {
      name: 'Hook 1 · 拦截危险 Git 命令（PreToolUse）',
      description: '在 Bash 工具执行前拦截 `git push --force`、`git reset --hard`、`git clean -fd`、`git branch -D`，防止不可逆丢代码。',
      example: `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const c=d.tool_input?.command||'';if(/git\\s+(push\\s+.*(-f|--force)|reset\\s+--hard|clean\\s+-[a-z]*f|branch\\s+-D)/.test(c)){console.error('BLOCKED: 危险 Git 命令需人工确认');process.exit(2);}\\""
          }
        ]
      }
    ]
  }
}`,
    },
    {
      name: 'Hook 2 · 编辑 TS/TSX 后自动触发类型检查（PostToolUse）',
      description: '每次 Write/Edit 修改 TypeScript 文件后自动跑 `tsc --noEmit`，把类型错误立刻反馈给 Agent，消灭“最后一起爆红”。',
      example: `{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const p=d.tool_input?.file_path||'';if(/\\.tsx?$/.test(p)){require('child_process').execSync('npm run typecheck',{stdio:'inherit'});}\\""
          }
        ]
      }
    ]
  }
}`,
    },
    {
      name: 'Hook 3 · 提交前密钥防泄露扫描（Git pre-commit + gitleaks）',
      description: '用 gitleaks 拦截误提交的 API Key、私钥、数据库密码，是公开仓库与团队协作的底线护栏。',
      example: `# .git/hooks/pre-commit (或接入 husky / lint-staged)
#!/usr/bin/env sh
gitleaks protect --staged --redact --verbose`,
    },
    {
      name: 'Hook 4 · 保护敏感文件禁止 Agent 直接覆盖（PreToolUse）',
      description: '阻止 Agent 误改 `.env`、生产配置或锁文件，避免凭据损坏或依赖漂移。',
      example: `{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const p=d.tool_input?.file_path||'';if(/(^|[\\\\/])\\.env(\\.|$)/.test(p)){console.error('BLOCKED: 禁止直接修改 .env 文件');process.exit(2);}\\""
          }
        ]
      }
    ]
  }
}`,
    },
    {
      name: 'Hook 5 · Husky + lint-staged 提交门禁（格式 / 类型 / 测试）',
      description: '把 Prettier、typecheck 与单元测试绑定到 Git commit 阶段，无论人类还是 Agent 提交都过同一道安检。',
      example: `# package.json
{
  "lint-staged": {
    "*.{ts,tsx}": ["prettier --write", "bash -c 'npm run typecheck'"]
  }
}`,
    },
  ],
  usage: [
    {
      name: '快速验证 Hook 是否真正拦截',
      description: '配置完 Hook 后不要只看 JSON 语法，必须用一次无害的触发测试确认它真的能返回退出码 2 并阻断执行。',
      example: 'echo \'{"tool_input":{"command":"git reset --hard HEAD"}}\' | node -e "const d=JSON.parse(require(\'fs\').readFileSync(0,\'utf8\'));console.log(/reset\\s+--hard/.test(d.tool_input.command))"',
    },
  ],
};
