export interface Slot { name: string; value: string }
export type Part = string | Slot;

export const BRACES = /\{([^{}\s]+)\}/g;

/** {name} 形式：只有给了默认值的才算可填项，其余花括号（比如 JSON）原样保留。 */
export function braces(text: string, slots: Record<string, string> = {}): Part[] {
  return split(text, BRACES, (name) => (Object.hasOwn(slots, name) ? { name, value: slots[name]! } : null));
}

/** [说明] 形式：说明本身就是默认值。 */
export function brackets(text: string): Part[] {
  return split(text, /\[([^\]\n]{1,40})\]/g, (name) => ({ name, value: name }));
}

function split(text: string, pattern: RegExp, slot: (name: string) => Slot | null): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const found = slot(m[1]!);
    if (!found) continue;
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(found);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export const plain = (parts: Part[]) => parts.map((p) => (typeof p === "string" ? p : p.value)).join("");

/** 从改后的文字里找回每个可填项的值；固定文字也被改过时返回 null。 */
export function recover(parts: Part[], text: string): string[] | null {
  const source = parts.map((p) => (typeof p === "string" ? p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : "([\\s\\S]*?)")).join("");
  return text.match(new RegExp(`^${source}$`))?.slice(1) ?? null;
}
