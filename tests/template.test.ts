import { describe, expect, it } from "vitest";
import { braces, brackets, plain, recover } from "../src/lib/template";

describe("R-003 模板与还原", () => {
  const parts = braces("解释 {path} 的 (流程)，写成 {format}。", { path: "a.ts", format: "HTML" });
  it("拆出可填项，拼回去是默认文字", () => {
    expect(parts.filter((p) => typeof p !== "string")).toHaveLength(2);
    expect(plain(parts)).toBe("解释 a.ts 的 (流程)，写成 HTML。");
  });
  it("没有默认值的花括号原样保留", () => expect(plain(braces('{ "a": {b} }'))).toBe('{ "a": {b} }'));
  it("方括号里的说明就是默认值", () => expect(brackets("给 [功能] 写测试")).toEqual(["给 ", { name: "功能", value: "功能" }, " 写测试"]));
  it("只改可填项时能还原，包括清空和换行", () => {
    expect(recover(parts, "解释 b.ts 的 (流程)，写成 图\n表。")).toEqual(["b.ts", "图\n表"]);
    expect(recover(parts, "解释  的 (流程)，写成 。")).toEqual(["", ""]);
  });
  it("固定文字被改过时返回 null", () => expect(recover(parts, "随便写")).toBeNull());
});
