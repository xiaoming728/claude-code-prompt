import { burst } from "./burst";
import { type Part, plain, recover } from "./template";

const PREFIX = "prompt:v1:";
// 隐私模式或禁用存储时读写会抛错：编辑和复制照常可用，只是不保存。
const stored = (key: string) => { try { return localStorage.getItem(PREFIX + key); } catch { return undefined; } };
const store = (key: string, text: string | null) => {
  try { text === null ? localStorage.removeItem(PREFIX + key) : localStorage.setItem(PREFIX + key, text); } catch {}
};

export function editable(li: HTMLElement) {
  const code = li.querySelector<HTMLElement>("pre code");
  if (!code) return;
  const key = li.dataset.key!;
  const parts = JSON.parse(li.dataset.parts!) as Part[];
  const original = plain(parts);
  const reset = li.querySelector<HTMLButtonElement>("[data-reset]")!;
  const copy = li.querySelector<HTMLButtonElement>("[data-copy]")!;
  const label = copy.querySelector("span")!;

  // 末尾是换行时，浏览器要多一个换行才放得下光标。读取时去掉它，写入时补上，用户输入的换行就不会丢。
  const current = () => code.innerText.replace(/\n$/, "");
  const show = (text: string) => {
    const values = recover(parts, text);
    if (!values) code.textContent = text;
    else code.replaceChildren(...parts.map((p) => {
      if (typeof p === "string") return p;
      const mark = document.createElement("mark");
      mark.textContent = values.shift()!;
      return mark;
    }));
    if (text.endsWith("\n")) code.append("\n");
    reset.hidden = text === original;
  };

  const edited = () => code.dispatchEvent(new Event("edited", { bubbles: true }));
  // 同一条提示词会出现在首页、板块页和别的标签页。存储里的内容变了就跟着更新，否则接着编辑会用旧内容盖掉新改动。
  const sync = () => {
    const saved = stored(key);
    if (saved === undefined || (saved ?? original) === current()) return;
    show(saved ?? original);
    edited();
  };
  sync();
  // 按后退回来时，浏览器直接恢复旧页面，不会重新加载，也收不到 storage 事件。
  addEventListener("pageshow", (e) => { if (e.persisted) sync(); });
  addEventListener("storage", (e) => { if (e.key === null || e.key === PREFIX + key) sync(); });

  code.addEventListener("input", () => {
    const text = current();
    store(key, text === original ? null : text);
    reset.hidden = text === original;
    edited();
  });
  reset.addEventListener("click", () => {
    store(key, null);
    show(original);
    edited();
    copy.focus();
  });

  let timer = 0;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(current());
      label.textContent = "已复制";
      burst(copy);
    } catch {
      getSelection()!.selectAllChildren(code);
      label.textContent = "已选中，请手动复制";
    }
    clearTimeout(timer);
    timer = window.setTimeout(() => (label.textContent = "复制"), 2000);
  });
}

function filters(form: HTMLFormElement, items: HTMLElement[]) {
  const search = form.querySelector<HTMLInputElement>("[type=search]")!;
  const output = form.querySelector("output")!;
  const empty = document.querySelector<HTMLElement>(".empty")!;
  const shelves = [...document.querySelectorAll<HTMLElement>(".shelf")];
  const radios = [...form.querySelectorAll<HTMLInputElement>("[type=radio]")];
  const selects = [...form.querySelectorAll("select")];
  const index = items.map((li) => {
    const tags = JSON.parse(li.dataset.tags!) as string[];
    const fixed = [...li.querySelectorAll("h3, .before, .notes")].map((el) => el.textContent);
    return { li, tags, code: li.querySelector("pre code"), fixed: [li.id, ...tags, ...fixed].join(" ").toLowerCase() };
  });
  // 「新手先试」按推荐顺序排，其余按环节排。
  const first = (s: HTMLElement) => Math.min(...[...s.querySelectorAll<HTMLElement>("[data-start]")].map((li) => Number(li.dataset.start)));
  const beginner = [...shelves].sort((a, b) => first(a) - first(b));
  let ordered = shelves;

  const apply = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const chip = radios.find((r) => r.checked)!.value;
    const wanted = [chip, ...selects.map((s) => s.value)].filter(Boolean);
    let shown = 0;
    for (const { li, tags, code, fixed } of index) {
      const text = `${fixed} ${code?.textContent?.toLowerCase() ?? ""}`;
      li.hidden = !(wanted.every((t) => tags.includes(t)) && words.every((w) => text.includes(w)));
      if (!li.hidden) shown++;
    }
    for (const s of shelves) s.hidden = !s.querySelector(".entry:not([hidden])");
    const order = chip === "start" ? beginner : shelves;
    if (order !== ordered) empty.before(...(ordered = order));
    output.textContent = shown === items.length ? `${shown} 条` : `${shown} / ${items.length} 条`;
    empty.hidden = shown > 0;
    const query = new URLSearchParams();
    if (search.value.trim()) query.set("q", search.value.trim());
    if (chip) query.set("t", chip);
    history.replaceState(null, "", `${location.pathname}${query.size ? `?${query}` : ""}${location.hash}`);
  };

  const query = new URLSearchParams(location.search);
  search.value = query.get("q") ?? "";
  (radios.find((r) => r.value === query.get("t")) ?? radios[0]!).checked = true;
  form.addEventListener("input", apply);
  form.addEventListener("submit", (e) => e.preventDefault());
  document.querySelector("[data-clear]")!.addEventListener("click", () => {
    search.value = "";
    radios[0]!.checked = true;
    for (const s of selects) s.value = "";
    apply();
    search.focus();
  });
  apply();
}

function bulk(items: HTMLElement[]) {
  const all = document.querySelector<HTMLButtonElement>("[data-reset-all]")!;
  const changed = () => items.flatMap((li) => [...li.querySelectorAll<HTMLButtonElement>("[data-reset]:not([hidden])")]);
  const refresh = () => (all.hidden = changed().length === 0);
  document.addEventListener("edited", refresh);
  all.addEventListener("click", () => {
    const list = changed();
    if (!confirm(`把这一页改过的 ${list.length} 条恢复成原文？改动会被删除，不能撤回。`)) return;
    for (const button of list) button.click();
  });
  refresh();

  const expand = document.querySelector<HTMLButtonElement>("[data-expand]");
  expand?.addEventListener("click", () => {
    const quotes = [...document.querySelectorAll<HTMLDetailsElement>(".notes details")];
    const open = !quotes.every((d) => d.open);
    for (const d of quotes) d.open = open;
    expand.textContent = open ? "收起全部原文" : "展开全部原文";
  });
}

export function start() {
  const items = [...document.querySelectorAll<HTMLElement>(".entry")];
  const form = document.querySelector<HTMLFormElement>(".bar-tools");
  for (const li of items) editable(li);
  if (form) filters(form, items);
  bulk(items);
}
