import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { BRACES } from "./template";

export const PHASES = { discover: "发现", design: "设计", build: "构建", ship: "发布", operate: "运维" };
export const CATS = {
  Onboard: "入门", Understand: "理解代码", Plan: "规划", Prototype: "原型", Implement: "实现", Test: "测试", Refactor: "重构", Review: "审查",
  Steer: "纠偏", Git: "Git", Release: "发布", Debug: "调试", Incident: "故障响应", Data: "数据分析", Automate: "自动化",
};
export const ROLES = {
  understand: "理解", plan: "计划", prototype: "原型", build: "构建", test: "测试", refactor: "重构", review: "审查", steer: "纠偏", debug: "调试", git: "Git",
  release: "发布", data: "数据", automate: "自动化", pm: "产品", design: "设计", docs: "文档", marketing: "市场", security: "安全", ops: "运维",
};
export const NEEDS = {
  tracker: "你的任务跟踪工具（已接入 claude.ai connector 或 MCP server）",
  gh: "已认证的 gh CLI，或已接入的 GitHub connector",
  browser: "能渲染并截图的工具：Claude Desktop 应用内置，或安装 Chrome 扩展 / Playwright MCP",
  db: "你的数据仓库或日志存储（已接入 MCP）",
};
export const PASTES = {
  mockup: "先把草图粘贴、拖进输入框，或用 @ 引用",
  design: "先把设计稿粘贴、拖进输入框，或用 @ 引用",
  screenshot: "先把截图粘贴、拖进输入框，或用 @ 引用",
  plan: "先把计划输出粘贴到提示词里",
  error: "先把错误输出粘贴到提示词里",
  csv: "先把文件拖进输入框，或把路径换成你自己的 @ 引用",
};
export const SOURCES = {
  workflows: { name: "常用工作流", url: "https://code.claude.com/docs/en/common-workflows" },
  teams: { name: "Anthropic 团队实践", url: "https://claude.com/blog/how-anthropic-teams-use-claude-code" },
  legal: { name: "Anthropic 法务实践", url: "https://claude.com/blog/how-anthropic-uses-claude-legal" },
  cybersecurity: { name: "Anthropic 安全实践", url: "https://claude.com/blog/how-anthropic-uses-claude-cybersecurity" },
  "best-practices": { name: "最佳实践", url: "https://code.claude.com/docs/en/best-practices" },
  ebook: { name: "规模化 Agentic Coding 指南", url: "https://resources.anthropic.com/hubfs/Scaling%20agentic%20coding%20across%20your%20organization.pdf" },
};

export interface Official {
  id: string; sdlc: keyof typeof PHASES; cat: keyof typeof CATS; prompt: string; src: keyof typeof SOURCES; title: string; teaches: string;
  roles?: (keyof typeof ROLES)[]; slots?: Record<string, string>; startN?: number; needs?: keyof typeof NEEDS; paste?: keyof typeof PASTES; next?: string;
}

export function parseOfficial(md: string): Official {
  const head = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (!head) throw new Error("缺少 frontmatter");
  const p = parse(head) as Official;
  for (const key of ["id", "sdlc", "cat", "prompt", "src", "title", "teaches"] as const) {
    if (!p[key]) throw new Error(`${p.id ?? "?"}: 缺少字段 ${key}`);
    if (typeof p[key] !== "string") throw new Error(`${p.id}: ${key} 必须是文字`);
  }
  const known = (field: string, value: unknown, table: object) => {
    if (value !== undefined && !(typeof value === "string" && Object.hasOwn(table, value))) throw new Error(`${p.id}: ${field} 的值 ${value} 不在允许范围内`);
  };
  known("sdlc", p.sdlc, PHASES);
  known("cat", p.cat, CATS);
  known("src", p.src, SOURCES);
  known("needs", p.needs, NEEDS);
  known("paste", p.paste, PASTES);
  for (const r of p.roles ?? []) known("roles", r, ROLES);
  if (p.startN !== undefined && !(Number.isInteger(p.startN) && p.startN >= 1 && p.startN <= 5)) throw new Error(`${p.id}: startN 必须是 1 到 5 的整数`);
  for (const [, name] of p.prompt.matchAll(BRACES)) if (typeof (Object.hasOwn(p.slots ?? {}, name!) && p.slots![name!]) !== "string") throw new Error(`${p.id}: 占位符 {${name}} 没有默认值`);
  return p;
}

export function loadOfficial(dir = join(process.cwd(), "content/official")): Official[] {
  const list = readdirSync(dir).filter((f) => f.endsWith(".md")).sort().map((f) => parseOfficial(readFileSync(join(dir, f), "utf8")));
  assertUnique(list.map((p) => p.id));
  return list;
}

export function assertUnique(ids: string[]) {
  const twice = ids.find((id, i) => ids.indexOf(id) !== i);
  if (twice) throw new Error(`编号重复：${twice}`);
}
