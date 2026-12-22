/*
 * Blog post `content` is usually HTML. A few older posts were written in a
 * light markdown style (blank-line paragraphs, **bold**, "- " bullets,
 * [text](url) links) and were being injected raw, so they rendered as one
 * unformatted block with literal asterisks. This converts that style to HTML
 * and passes real HTML through untouched.
 */
function inline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
}

export function blogContentToHtml(content: string): string {
  if (content.trimStart().startsWith("<")) return content;

  const out: string[] = [];
  for (const block of content.trim().split(/\n\s*\n/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 1 && /^\*\*[^*]+\*\*$/.test(lines[0])) {
      out.push(`<h2>${lines[0].slice(2, -2)}</h2>`);
      continue;
    }
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) out.push(`<p>${inline(para.join("<br/>"))}</p>`);
      para = [];
    };
    const flushList = () => {
      if (list.length) out.push(`<ul>${list.map((li) => `<li>${inline(li)}</li>`).join("")}</ul>`);
      list = [];
    };
    for (const line of lines) {
      if (line.startsWith("- ")) {
        flushPara();
        list.push(line.slice(2));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  }
  return out.join("\n");
}
