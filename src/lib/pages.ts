import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { harness } from "../data/harness";
import { cometContent } from "../data/sections/comet";
import { eccContent } from "../data/sections/ecc";
import { frameworkGuideContent } from "../data/sections/framework-guide";
import { gstackContent } from "../data/sections/gstack";
import { hooksContent } from "../data/sections/hooks";
import { mattpocockContent } from "../data/sections/mattpocock";
import { openspecContent } from "../data/sections/openspec";
import { planModeContent } from "../data/sections/plan-mode";
import { rulesContent } from "../data/sections/rules";
import { skillsTopContent } from "../data/sections/skills-top";
import { superpowersContent } from "../data/sections/superpowers";
import type { SectionCommand, SectionContent } from "../types";
import { CATS, loadOfficial, NEEDS, PASTES, PHASES, ROLES, SOURCES } from "./official";
import { braces, brackets, type Part } from "./template";

export interface Link { text: string; href: string }
export interface Entry {
  related?: Link;
  id: string; title: string; code: Part[]; tags: string[];
  before?: string; note?: string; next?: string; badges?: string[]; start?: number; link?: Link; quote?: string;
}
export interface Group { title: string; desc?: string; entries: Entry[] }
export interface Filter { label: string; options: { value: string; text: string }[] }
export interface Page {
  slug: string; nav: string; summary: string; heading: string[]; intro: string; principle?: string; link?: Link; filters: Filter[]; groups: Group[];
}

export interface Layer { id: string; name: string; zh: string; desc: string }
interface LayerItem { index: number; layer: string; stage: string; source: string; srcBadge: string; srcMeta: string; srcUrl: string; title: string; prompt: string; why: string; original: string }
interface ThinkingItem { id: string; title: string; prompt: string; slots: Record<string, string>; note: string; ref?: string }

const read = (file: string) => readFileSync(join(process.cwd(), "content", file), "utf8");
const options = (table: Record<string, string>, keys: string[]) => keys.map((value) => ({ value, text: table[value]! }));

const handbook = JSON.parse(read("layers.json")) as { layers: Layer[]; items: LayerItem[] };
export const LAYERS = handbook.layers;

function official(): Page {
  const list = loadOfficial();
  const pairs = [...new Set(list.map((p) => `${p.sdlc} ${p.cat}`))];
  const order = Object.keys(PHASES);
  pairs.sort((a, b) => order.indexOf(a.split(" ")[0]!) - order.indexOf(b.split(" ")[0]!));
  const usedCats = Object.keys(CATS).filter((c) => list.some((p) => p.cat === c));
  const usedRoles = Object.keys(ROLES).filter((r) => list.some((p) => p.roles?.includes(r as keyof typeof ROLES)));
  return {
    slug: "official", nav: "官方提示词", heading: ["官方提示词，", "中文版。"],
    summary: "Claude Code 官方 Prompt Library 的中文译文，从读懂仓库到处理线上故障。",
    intro: "整理自 Claude Code 官方 Prompt Library。点高亮的部分可以直接改，改完再复制。",
    link: { text: "查看官方原文", href: "https://code.claude.com/docs/en/prompt-library" },
    filters: [
      { label: "环节", options: [{ value: "start", text: "新手先试" }, ...options(CATS, usedCats)] },
      { label: "全部角色", options: usedRoles.map((r) => ({ value: `role-${r}`, text: ROLES[r as keyof typeof ROLES] })) },
    ],
    groups: pairs.map((pair) => {
      const [sdlc, cat] = pair.split(" ") as [keyof typeof PHASES, keyof typeof CATS];
      return {
        title: PHASES[sdlc] === CATS[cat] ? CATS[cat] : `${PHASES[sdlc]} · ${CATS[cat]}`,
        entries: list.filter((p) => p.sdlc === sdlc && p.cat === cat).map((p) => ({
          id: p.id, title: p.title, code: braces(p.prompt.trim(), p.slots), note: p.teaches,
          tags: [p.cat, ...(p.startN ? ["start"] : []), ...(p.roles ?? []).map((r) => `role-${r}`)],
          ...(p.startN && { badges: [`新手先试 ${p.startN}`], start: p.startN }),
          link: { text: SOURCES[p.src].name, href: SOURCES[p.src].url },
          ...(p.next && { next: p.next }),
          ...((p.paste || p.needs) && { before: [p.paste && `${PASTES[p.paste]}。`, p.needs && `需要：${NEEDS[p.needs]}。`].filter(Boolean).join(" ") }),
        })),
      };
    }),
  };
}

function layers(): Page {
  const related: Record<number, string> = {
    25: "examples", 53: "states", 62: "correction",
  };
  const stages = [...new Set(handbook.items.map((i) => i.stage))];
  return {
    slug: "layers", nav: "五层工程", heading: ["五层工程，", "一百条。"],
    summary: "从单条指令到多代理编排，每层 20 条，附 X 原帖和 GitHub 仓库出处。",
    intro: "按 Prompt、Context、Harness、Loop、Graph 分五层，每层 20 条，附原文摘录和出处。点高亮的部分可以直接改，改完再复制。",
    link: { text: "L3 专题 · 让错误写法无法出现", href: "/harness" },
    filters: [
      { label: "层级", options: LAYERS.map((l) => ({ value: l.id, text: `${l.id} ${l.zh}` })) },
      { label: "全部环节", options: stages.map((s) => ({ value: s, text: s })) },
      { label: "全部来源", options: [{ value: "x", text: "X 原帖" }, { value: "github", text: "GitHub 仓库" }] },
    ],
    groups: LAYERS.map((l) => ({
      title: `${l.id} ${l.zh}`, desc: l.desc,
      entries: handbook.items.filter((i) => i.layer === l.id).map((i) => ({
        id: `p${i.index}`, title: i.title, code: brackets(i.prompt), note: i.why, tags: [i.layer, i.stage, i.source],
        badges: [`#${i.index}`, i.stage, i.srcBadge], quote: i.original, link: { text: i.srcMeta, href: i.srcUrl },
        related: practiceLink(related[i.index]),
      })),
    })),
  };
}

function practiceLink(id?: string): Link | undefined {
  if (!id) return;
  const practice = harness.groups[0]!.entries.find(entry => entry.id === id)!;
  return { text: `进阶实践 · ${practice.title}`, href: `/harness#${id}` };
}

function thinking(): Page {
  const data = parse(read("thinking.yaml")) as { source: string; groups: { title: string; desc: string; items: ThinkingItem[] }[] };
  return {
    slug: "thinking", nav: "思考提示词", heading: ["想清楚，", "再动手。"],
    summary: "学习、思辨、认识自己和编码，不写代码时也用得上。",
    intro: "点高亮的部分可以直接改，改完再复制。这一页由本站自己编写，选题参考 AIHOT「Prompt 合集」，没有转载原文。",
    link: { text: "去 AIHOT 看原版合集", href: data.source },
    filters: [{ label: "主题", options: data.groups.map((g) => ({ value: g.title, text: g.title })) }],
    groups: data.groups.map((g) => ({
      title: g.title, desc: g.desc,
      entries: g.items.map((i) => ({
        id: i.id, title: i.title, code: braces(i.prompt.trim(), i.slots), note: i.note, tags: [g.title],
        ...(i.ref && { link: { text: "去 AIHOT 看同主题原版", href: i.ref } }),
      })),
    })),
  };
}

function section(c: SectionContent, heading: string[], summary: string): Page {
  const kinds = (["install", "skills", "usage"] as const).filter((k) => c[k].length);
  const entry = (kind: string) => (cmd: SectionCommand): Entry => ({ id: `${kind}-${cmd.name}`, title: cmd.name, before: cmd.description, code: braces(cmd.example ?? "", cmd.slots), tags: [kind] });
  const labels = { install: "安装", skills: "Skill 命令", usage: "使用", ...c.groupLabels };
  return {
    slug: c.id, nav: c.label, heading, summary, intro: c.intro,
    filters: [{ label: "分类", options: kinds.map((k) => ({ value: k, text: labels[k] })) }],
    ...(c.principle && { principle: c.principle }),
    link: { text: c.repoUrl.replace("https://", ""), href: c.repoUrl },
    groups: kinds.map((k) => ({ title: labels[k], entries: c[k].map(entry(k)) })),
  };
}

export const SHELVES: { title: string; pages: Page[] }[] = [
  { title: "提示词", pages: [official(), layers(), thinking()] },
  {
    title: "配置",
    pages: [
      section(planModeContent, ["先规划，", "再放手。"], "Plan Mode、/goal、/loop 和 /batch 各自该在什么时候用。"),
      section(rulesContent, ["少写几条，", "条条管用。"], "可以直接放进 CLAUDE.md 或 AGENTS.md 的规则。"),
      section(hooksContent, ["让脚本", "守红线。"], "在工具调用前后运行的脚本，拦住危险命令和低级失误。"),
      harness,
      section(skillsTopContent, ["用熟十个，", "就够了。"], "十个高频工程 Skill，另附安装和定期清理的方法。"),
    ],
  },
  {
    title: "框架",
    pages: [
      section(frameworkGuideContent, ["六个框架，", "选一个。"], "六个开源框架分别适合什么项目，怎么搭配。"),
      section(mattpocockContent, ["Matt Pocock", "Skills"], "小而独立的工程技能，不接管你的流程。"),
      section(cometContent, ["Comet"], "用状态机和 Hook 门禁管住复杂需求。"),
      section(superpowersContent, ["Superpowers"], "头脑风暴、计划、测试和审查连成一套方法。"),
      section(openspecContent, ["OpenSpec"], "先写规格再写代码，变更意图留在 Git 里。"),
      section(eccContent, ["ECC"], "打包好的 agents、hooks、rules 和安全扫描。"),
      section(gstackContent, ["gstack"], "把产品、设计、测试和发布角色做成命令。"),
    ],
  },
];
export const PAGES = SHELVES.flatMap((s) => s.pages);
export const count = (p: Page) => p.groups.reduce((n, g) => n + g.entries.length, 0);
/** 能直接复制的条数；只有说明、没有示例的条目不算。 */
export const TOTAL = PAGES.flatMap((p) => p.groups.flatMap((g) => g.entries)).filter((e) => e.code.length).length;

export const REPO = "https://github.com/xiaoming728/claude-code-prompt";
export const BLOG = "https://xiaoming728.com";

/** 首页五层台阶：每一层对应哪些板块。 */
export const FLOW: Record<string, string[]> = {
  L1: ["official", "thinking"],
  L2: ["rules", "openspec"],
  L3: ["harness", "hooks", "skills-top", "ecc"],
  L4: ["plan-mode", "superpowers"],
  L5: ["comet", "gstack"],
};
