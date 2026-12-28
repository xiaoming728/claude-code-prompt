const ESCAPE: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** 转义后只认一种标记：反引号包起来的行内代码。 */
export const inline = (text: string) => text.trim().replace(/[&<>"]/g, (c) => ESCAPE[c]!).replace(/`([^`]+)`/g, "<code>$1</code>");
