import { burst } from "./motion.js";
import { type Part, plain, recover } from "./template";

const PREFIX = "prompt:v1:";
// 隐私模式或禁用存储时读写会抛错：编辑和复制照常可用，只是不保存。
const stored = (key: string) => { try { return localStorage.getItem(PREFIX + key); } catch { return null; } };
const store = (key: string, text: string | null) => {
  try { text === null ? localStorage.removeItem(PREFIX + key) : localStorage.setItem(PREFIX + key, text); } catch {}
};

function editable(li: HTMLElement) {
  const code = li.querySelector<HTMLElement>("pre code");
  if (!code) return;
  const key = li.dataset.key!;
  const parts = JSON.parse(li.dataset.parts!) as Part[];
  const original = plain(parts);
  const reset = li.querySelector<HTMLButtonElement>("[data-reset]")!;
  const copy = li.querySelector<HTMLButtonElement>("[data-copy]")!;
  const label = copy.querySelector("span")!;

  const show = (text: string) => {
    const values = recover(parts, text);
    if (!values) code.textContent = text;
    else code.replaceChildren(...parts.map((p) => {
      if (typeof p === "string") return p;
      const mark = document.createElement("mark");
      mark.textContent = values.shift()!;
      return mark;
    }));
    reset.hidden = text === original;
  };

  const saved = stored(key);
  if (saved !== null) show(saved);

  // 浏览器会在末尾补一个换行用来放光标，不算用户输入。
  const current = () => code.innerText.replace(/\n$/, "");
  code.addEventListener("input", () => {
    const text = current();
    store(key, text === original ? null : text);
    reset.hidden = text === original;
  });
  reset.addEventListener("click", () => { store(key, null); show(original); copy.focus(); });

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
  const index = items.map((li) => ({ li, tags: JSON.parse(li.dataset.tags!) as string[], text: `${li.id} ${li.textContent}`.toLowerCase() }));

  const apply = () => {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const chip = radios.find((r) => r.checked)!.value;
    const wanted = [chip, ...selects.map((s) => s.value)].filter(Boolean);
    let shown = 0;
    for (const { li, tags, text } of index) {
      li.hidden = !(wanted.every((t) => tags.includes(t)) && words.every((w) => text.includes(w)));
      if (!li.hidden) shown++;
    }
    for (const s of shelves) s.hidden = !s.querySelector(".entry:not([hidden])");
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

export function start() {
  const items = [...document.querySelectorAll<HTMLElement>(".entry")];
  const form = document.querySelector<HTMLFormElement>(".bar-tools");
  if (form) filters(form, items);
  for (const li of items) editable(li);
}
