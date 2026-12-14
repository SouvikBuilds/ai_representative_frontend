// Tiny, safe markdown renderer for AI replies (no HTML injection).
// Supports: paragraphs, headings, bullet/numbered lists, **bold**, *italic*, `code`, [links](url), bare URLs & emails.

const INLINE_SRC =
  /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)\s]+\)|https?:\/\/[^\s)]+[^\s).,!?;:'"]|[\w.+-]+@[\w-]+\.[\w.-]+[a-z])/.source;

const linkCls =
  "text-violet-300 underline decoration-violet-400/40 underline-offset-[3px] hover:decoration-violet-300 hover:text-violet-200 transition-colors break-words";

function renderInline(text, keyBase) {
  const out = [];
  let last = 0;
  let m;
  let i = 0;
  const re = new RegExp(INLINE_SRC, "gi"); // fresh per call: recursion-safe
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith("**")) {
      out.push(<strong key={key} className="font-semibold text-white">{renderInline(tok.slice(2, -2), key)}</strong>);
    } else if (tok.startsWith("`")) {
      out.push(
        <code key={key} className="rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-aqua">
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith("[")) {
      const [, label, href] = tok.match(/\[([^\]]+)\]\(([^)]+)\)/);
      out.push(<a key={key} href={href} target="_blank" rel="noreferrer" className={linkCls}>{label}</a>);
    } else if (/^https?:\/\//i.test(tok)) {
      out.push(
        <a key={key} href={tok} target="_blank" rel="noreferrer" className={linkCls}>
          {tok.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </a>,
      );
    } else if (tok.includes("@")) {
      out.push(<a key={key} href={`mailto:${tok}`} className={linkCls}>{tok}</a>);
    } else if (tok.startsWith("*")) {
      out.push(<em key={key} className="italic text-zinc-200">{tok.slice(1, -1)}</em>);
    } else {
      out.push(tok);
    }
    last = m.index + tok.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ text }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks = [];
  let list = null;
  let para = [];

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ") });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^(\d+)[.)]\s+(.*)$/);
    const heading = line.match(/^#{1,6}\s+(.*)$/);

    if (!line) {
      flushPara();
      flushList();
    } else if (heading) {
      flushPara();
      flushList();
      blocks.push({ type: "h", text: heading[1] });
    } else if (bullet || numbered) {
      flushPara();
      const type = bullet ? "ul" : "ol";
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push(bullet ? bullet[1] : numbered[2]);
    } else if (/^\|.*\|$/.test(line)) {
      // tables: degrade to readable rows, skip separator rows
      if (/^\|[\s:|-]+\|$/.test(line)) continue;
      flushList();
      para.push(line.slice(1, -1).split("|").map((c) => c.trim()).filter(Boolean).join(" · "));
      flushPara();
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        if (b.type === "h")
          return <p key={i} className="font-semibold text-white">{renderInline(b.text, `h${i}`)}</p>;
        if (b.type === "p") return <p key={i}>{renderInline(b.text, `p${i}`)}</p>;
        const Tag = b.type;
        return (
          <Tag key={i} className={`space-y-1.5 pl-1 ${b.type === "ol" ? "list-none [counter-reset:li]" : ""}`}>
            {b.items.map((item, j) => (
              <li key={j} className="relative pl-5">
                <span className="absolute left-0 top-0 font-mono text-xs leading-[1.7rem] text-violet-400">
                  {b.type === "ol" ? `${j + 1}.` : "▸"}
                </span>
                {renderInline(item, `l${i}-${j}`)}
              </li>
            ))}
          </Tag>
        );
      })}
    </div>
  );
}
