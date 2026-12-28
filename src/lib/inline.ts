const ESCAPE: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

/** 转义后只认两种标记：反引号包起来的行内代码，和指向官方文档的链接。 */
export const inline = (text: string) => text.trim().replace(/[&<>"]/g, (c) => ESCAPE[c]!).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\[([^\]]+)\]\((\/en\/[^)\s]+)\)/g, '<a href="https://code.claude.com/docs$2">$1</a>');
