import { describe, expect, it } from "vitest";
import { inline } from "../src/lib/inline";
import { assertUnique, parseOfficial } from "../src/lib/official";
import { FLOW, LAYERS, PAGES, count } from "../src/lib/pages";
import { plain } from "../src/lib/template";

const page = (slug: string) => PAGES.find((p) => p.slug === slug)!;
const md = (extra = "", drop = "") => `---\n${["id: a", "sdlc: discover", "cat: Onboard", "prompt: 看看 {path}", "slots: { path: src }", "src: workflows", "title: 标题", "teaches: 说明"].filter((l) => !drop || !l.startsWith(drop)).join("\n")}\n${extra}\n---\n`;

describe("R-006 官方提示词校验", () => {
  it("合法内容通过", () => expect(parseOfficial(md()).id).toBe("a"));
  it("缺字段时报错", () => expect(() => parseOfficial(md("", "title"))).toThrow(/title/));
  it("枚举不对时报错", () => expect(() => parseOfficial(md("needs: nope"))).toThrow(/needs/));
  it("startN 越界时报错", () => expect(() => parseOfficial(md("startN: 9"))).toThrow(/startN/));
  it("占位符没有默认值时报错", () => expect(() => parseOfficial(md("", "slots"))).toThrow(/path/));
  it("枚举写成列表时报错", () => expect(() => parseOfficial(md("", "cat").replace("id: a", "id: a\ncat: [Onboard]"))).toThrow(/cat/));
  it("默认值为空时报错", () => expect(() => parseOfficial(md("slots: { path: null }", "slots"))).toThrow(/path/));
  it("带连字符的占位符没有默认值时报错", () => expect(() => parseOfficial(md().replace("{path}", "{repo-path}"))).toThrow(/repo-path/));
  it("编号重复时报错", () => expect(() => assertUnique(["a", "b", "a"])).toThrow(/a/));
});

describe("R-002 原有内容一条不少", () => {
  it("板块齐全且网址不重复", () => {
    const slugs = PAGES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect([...slugs].sort()).toEqual(["comet", "ecc", "framework-guide", "gstack", "harness", "hooks", "layers", "mattpocock", "official", "openspec", "plan-mode", "rules", "skills-top", "superpowers", "thinking"]);
  });
  it("L3 专题有七条可复制的实践，进阶链接指向对应条目", () => {
    expect(FLOW.L3).toContain("harness");
    const entries = page("harness").groups.flatMap(group => group.entries);
    expect(entries).toHaveLength(7);
    for (const entry of entries) expect(entry.code.length).toBeGreaterThan(0);
    const layers = page("layers").groups.flatMap(group => group.entries);
    for (const [id, target] of Object.entries({ p25: "examples", p53: "states", p62: "correction" })) {
      expect(layers.find(entry => entry.id === id)?.related?.href).toBe(`/harness#${target}`);
      expect(entries.map(entry => entry.id)).toContain(target);
    }
  });
  it("官方 52 条，新手 5 条", () => {
    expect(count(page("official"))).toBe(52);
    expect(page("official").groups.flatMap((g) => g.entries).filter((e) => e.tags.includes("start"))).toHaveLength(5);
  });
  it("五层各 20 条，都有出处和原文", () => {
    expect(page("layers").groups.map((g) => g.entries.length)).toEqual([20, 20, 20, 20, 20]);
    for (const e of page("layers").groups.flatMap((g) => g.entries)) {
      expect(e.link!.href).toMatch(/^https:\/\/(x|github)\.com\//);
      expect(e.quote!.trim().length).toBeGreaterThan(10);
    }
  });
  it("同一页里编号不重复，否则本机保存的改动会互相覆盖", () => {
    for (const p of PAGES) assertUnique(p.groups.flatMap((g) => g.entries.map((e) => e.id)));
  });
  it("每个板块都有筛选项", () => { for (const p of PAGES) expect(p.filters[0]!.options.length, p.slug).toBeGreaterThan(0); });
  it("每个筛选项都筛得出内容", () => {
    for (const p of PAGES) for (const f of p.filters) for (const o of f.options) {
      expect(p.groups.some((g) => g.entries.some((e) => e.tags.includes(o.value))), `${p.slug} ${o.value}`).toBe(true);
    }
  });
  it("首页五层台阶的每一层都指向存在的板块", () => {
    expect(Object.keys(FLOW)).toEqual(LAYERS.map((l) => l.id));
    for (const slug of Object.values(FLOW).flat()) expect(page(slug), slug).toBeDefined();
  });
});

it("说明里的官方文档链接能点，其余文字照常转义", () => {
  expect(inline("用 [MCP](/en/mcp) 和 `a<b>`")).toBe('用 <a href="https://code.claude.com/docs/en/mcp">MCP</a> 和 <code>a&lt;b&gt;</code>');
});

describe("R-004 思考提示词", () => {
  const p = page("thinking");
  it("四组都有内容，占位符全部有默认值", () => {
    expect(p.groups.map((g) => g.title)).toEqual(["学习", "思辨", "认识自己", "编码"]);
    for (const g of p.groups) {
      expect(g.entries.length).toBeGreaterThan(0);
      for (const e of g.entries) expect(plain(e.code), e.id).not.toMatch(/[{}]/);
    }
  });
  it("写明是本站编写，并链接到 AIHOT", () => {
    expect(p.intro).toMatch(/本站自己编写/);
    expect(p.link!.href).toBe("https://aihot.news/prompts");
  });
});
