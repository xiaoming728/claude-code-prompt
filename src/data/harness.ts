import type { Page } from "../lib/pages";
import { brackets } from "../lib/template";

const practices = [
  {
    id: "correction", topic: "纠错", title: "让同类错误下次被自动发现",
    prompt: `针对[修改接口后遗漏前端类型更新]，先复现错误，找出它通过现有检查的原因。
能用现有类型或接口消除错误写法，就从那里修。否则选能拦住它的最小检查，例如编译、Lint、契约测试或运行时断言。报错要指出该改哪里。
用一个错误示例和一个合法例外验证检查，报告修复前后的结果。只有仍需人工判断的部分才写入对应目录的规则，注明适用范围。`,
  },
  {
    id: "examples", topic: "设计", title: "找出容易被照搬的旧写法",
    prompt: `只读检查[订单模块]中仍被引用的旧接口、临时补丁和互相矛盾的实现。对照当前契约、调用方和测试，确认哪些写法仍值得复用。
按被复制的可能性和后果排序，列出位置、实际引用数、推荐范例和最小治理建议。证据不足时标明疑点，别把出现次数当成推荐依据。`,
  },
  {
    id: "api", topic: "设计", title: "让接口排除非法组合",
    prompt: `检查[文件上传接口]有哪些约束只能靠调用方记住，例如参数互斥、操作顺序或资源释放。给出一个能通过编译却违反契约的调用。
优先用现有类型、构造函数或封装消除这种写法。列出受影响的调用方、必须保留的合法用法和迁移成本。用正反两个调用示例说明方案能保证什么。`,
  },
  {
    id: "imports", topic: "设计", title: "用依赖检查守住模块边界",
    prompt: `根据[业务层与数据访问层]的职责和架构约定，列出允许和禁止的依赖方向。对照实际导入关系，区分违规引用和有依据的例外。
复用已有构建、Lint 或架构测试检查明确的禁用关系。记录存量违规的具体位置，禁止新增。用一次合法导入和一次违规导入验证，报错中给出正确入口。`,
  },
  {
    id: "comments", topic: "纠错", title: "核实临时补丁的理由",
    prompt: `只读审查[本次变更]中的注释、文档和规则。找出为绕过检查、增加等待或保留兼容分支给出的理由，逐项对照接口契约、复现记录或测试。
指出哪些属于真实业务例外，哪些把局部纠正扩大成全局禁令。对能通过代码保证的约束，给出替代做法。保留仍有价值的设计原因。`,
  },
  {
    id: "states", topic: "验证", title: "用最短操作序列找出状态错误",
    prompt: `从用户视角梳理[订单取消与退款]的初始状态、终态、操作和系统事件。按业务契约列出禁止的转换、始终成立的条件，以及什么前提下必须最终完成。
尝试重复点击、事件乱序、并发、超时和恢复。对每个失败给出最短复现步骤、预期与实际状态。将已确认的问题写成回归测试，确认测试确实触发了目标状态。`,
  },
  {
    id: "evidence", topic: "验证", title: "找出实现错了也会通过的测试",
    prompt: `将[本次任务]的验收条件逐项对应到测试和真实操作证据。注明每个预期结果的独立依据。
为关键条件构造一个错误实现，判断现有检查能否发现。区分没执行、只验证能运行、断言与实现同源、真实路径未覆盖。
按风险列出最值得补的验证和可合并的重复检查，说明每项能发现哪种独有错误。`,
  },
];

export const harness: Page = {
  slug: "harness", nav: "纠错与验证", heading: ["让错误写法", "无法出现。"],
  summary: "从一次纠错出发，用接口、检查和真实操作防止问题重现。",
  intro: "这 7 条提示词由本站根据 Lauren Tan 在 AI Engineer CODE 2026 的演讲《All Code Is Slop (Except Mine)》编写。优先让接口排除错误，再用检查发现遗漏。需要人判断的部分才写进规则。",
  link: { text: "查看英文字幕与幻灯片", href: "https://shared.btbytes.com/2026/all-code-is-slop-except-mine.html" },
  filters: [{ label: "用途", options: ["纠错", "设计", "验证"].map(value => ({ value, text: value })) }],
  groups: [{
    title: "L3 · Harness Engineering",
    entries: practices.map(({ id, title, prompt, topic }) => ({
      id, title, code: brackets(prompt), tags: [topic],
      link: id === "correction" ? {
        text: "观看 Lauren Tan 讲解如何防止错误复发（08:54）",
        href: "https://www.youtube.com/watch?v=O_zcc6Xl12g&t=534s",
      } : undefined,
    })),
  }],
};
