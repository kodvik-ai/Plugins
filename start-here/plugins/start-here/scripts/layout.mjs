// The start-here note laid out for the terminal: what the user sees when a session opens. Claude gets the plain
// Markdown; only the user's copy goes through layout().
//
// - "## Where things stand" and "## Where we stopped …" become blue ruled lines, other headings lavender ▸ lines,
//   with a blank line under each.
// - List items get bullets (•, ◦ when nested) and wrap at WIDTH with a hanging indent. Lines wrapped by hand in the
//   Markdown are joined first. In a list with long items, the items are spaced by a blank line.
// - An item that starts with a label is coloured (see LABELS); **bold** is shown bold.
// - Wrapping follows the typography rules: a date, "a/an/the" with the next word and a `code` span never split,
//   and the last line of a paragraph is never a single word.
// - Code blocks (```) and table rows pass through as they are.
//
// This file is shared: projects with their own start-here hook keep an identical copy as
// .claude/hooks/start-here-layout.mjs. When it changes here, copy it there too.

const WIDTH = 90;
const RULE_WIDTH = 48;

const ESC = "\x1b[";
const rgb = (r, g, b) => `38;2;${r};${g};${b}`;
const BLUE = "1;94";
const LAVENDER = `1;${rgb(198, 160, 246)}`;
const RED = rgb(232, 125, 125);
const AMBER = rgb(229, 192, 123);
const GREEN = rgb(152, 195, 121);
const DIM = "2";
const LABELS = [
  [/^(Open|Blocked|Critical):/i, RED], // unresolved, stuck or critical
  [/^Waiting:/i, AMBER], // waiting on a person or an answer
  [/^Done:/i, DIM], // finished, kept for the record
];
const paint = (code, text) => `${ESC}${code}m${text}${ESC}0m`;

// Bold: **text** becomes two marker characters that take no width, turned into escape codes after wrapping.
const B_ON = "\u0001", B_OFF = "\u0002";
const visible = (s) => s.replace(/[\u0001\u0002]/g, "").length;

// --- wrapping
const MONTHS =
  "January|February|March|April|May|June|July|August|September|October|November|December|" +
  "იანვ|თებერვ|მარტ|აპრილ|მაის|ივნის|ივლის|აგვისტ|სექტემბ|ოქტომბ|ნოემბ|დეკემბ";
const STARTS_MONTH = new RegExp(`^[\u0001]?(${MONTHS})`);
const ENDS_MONTH = new RegExp(`(^|\\s|\\()(${MONTHS})[\\p{L}]*$`, "u");
const ticks = (x) => (x.match(/`/g) || []).length;

function tokens(text) {
  const raw = text.split(/ +/).filter(Boolean);
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    let t = raw[i];
    while (ticks(t) % 2 === 1 && i + 1 < raw.length) t += " " + raw[++i]; // a code span stays whole
    out.push(t);
  }
  for (let i = 0; i < out.length - 1; i++) {
    const a = out[i].replace(/[\u0001\u0002]/g, ""), b = out[i + 1].replace(/[\u0001\u0002]/g, "");
    const glue =
      (/^\(?\d{1,2}$/.test(a) && STARTS_MONTH.test(b)) || // 12 December
      (ENDS_MONTH.test(a) && /^\d{4}\b/.test(b)) || // December 2026
      (/^\(?\d{4}$/.test(a) && /^(წლის|წელს|წელი|წლიდან|წლამდე)/.test(b)) || // 2026 წლის
      /^(a|an|the)$/i.test(a);
    if (glue) {
      out.splice(i, 2, `${out[i]} ${out[i + 1]}`);
      i--;
    }
  }
  return out;
}

function wrap(text, width) {
  const lines = [[]];
  let len = 0;
  for (const t of tokens(text)) {
    const cur = lines[lines.length - 1];
    if (cur.length && len + 1 + visible(t) > width) {
      lines.push([t]);
      len = visible(t);
    } else {
      len += (cur.length ? 1 : 0) + visible(t);
      cur.push(t);
    }
  }
  const last = lines[lines.length - 1], prev = lines[lines.length - 2];
  if (prev && last.length === 1 && prev.length > 2) last.unshift(prev.pop()); // no lone last word
  return lines.map((l) => l.join(" "));
}

// --- styles
// The colour of a paragraph or item, and how many of its first characters are a label to print in bold.
function style(body) {
  if (body.startsWith("Changed since then, not committed:")) return [AMBER, 0];
  if (body === "Changed since then: nothing") return [GREEN, 0];
  if (/^(Also in NOTES\.md:|Before you close the session:)/.test(body)) return [DIM, 0];
  for (const [re, code] of LABELS) {
    const m = body.match(re);
    if (m) return [code, code === DIM ? 0 : m[0].length];
  }
  return [null, 0];
}

// Turns the bold markers of each wrapped line into escape codes, and carries bold over to the next line.
function boldLines(lines, base) {
  let open = false;
  const back = base ? `${ESC}22m${ESC}${base}m` : `${ESC}22m`;
  return lines.map((l) => {
    let s = (open ? `${ESC}1m` : "") + l.replace(/\u0001/g, `${ESC}1m`).replace(/\u0002/g, back);
    for (const ch of l) if (ch === B_ON) open = true; else if (ch === B_OFF) open = false;
    if (open) s += back;
    return s;
  });
}

// --- blocks: headings, items and paragraphs (hand-wrapped lines joined), code blocks and tables as they are
const ITEM = /^(\s*)([-*] |\d+\. )(.*)$/;
const HEADING = /^#{1,4} (.+)$/;
const FENCE = /^\s*```/;
const TABLE = /^\s*\|/;

function blocks(text) {
  const out = [];
  let fence = null;
  for (const line of text.split("\n")) {
    if (fence) {
      fence.lines.push(line);
      if (FENCE.test(line)) fence = null;
      continue;
    }
    if (FENCE.test(line)) {
      fence = { kind: "raw", lines: [line] };
      out.push(fence);
      continue;
    }
    const prev = out[out.length - 1];
    if (!line.trim()) out.push({ kind: "blank" });
    else if (TABLE.test(line)) out.push({ kind: "raw", lines: [line] });
    else if (HEADING.test(line)) out.push({ kind: "heading", text: line });
    else if (ITEM.test(line)) {
      const [, indent, mark, body] = line.match(ITEM);
      out.push({ kind: "item", indent, mark, body: body.trim() });
    } else if (prev && (prev.kind === "item" || prev.kind === "para")) prev.body += " " + line.trim();
    else out.push({ kind: "para", body: line.trim() });
  }
  return out;
}

export function layout(markdown, width = WIDTH) {
  const list = blocks(markdown);
  const out = [];
  list.forEach((b, i) => {
    const next = list[i + 1];
    if (b.kind === "blank") {
      if (out.length && out[out.length - 1] !== "") out.push("");
      return;
    }
    if (b.kind === "raw") {
      out.push(...b.lines);
      return;
    }
    if (b.kind === "heading") {
      const text = b.text.replace(/^#+ /, "").replace(/\*\*/g, "");
      const ours = text.match(/^(Where things stand|Where we stopped)(.*)$/);
      if (/^# /.test(b.text)) out.push(paint("1", text));
      else if (ours) {
        const t = `━━ ${ours[1].toUpperCase()}${ours[2]} `;
        out.push(paint(BLUE, t + "━".repeat(Math.max(3, RULE_WIDTH - t.length))));
      } else out.push(paint(LAVENDER, `▸ ${text}`));
      if (next && next.kind !== "blank") out.push("");
      return;
    }
    const body = b.body.replace(/\*\*(.+?)\*\*/g, `${B_ON}$1${B_OFF}`);
    const first = b.kind === "item" ? b.indent + (/\d/.test(b.mark) ? b.mark : b.indent ? "◦ " : "• ") : "";
    const hang = " ".repeat(first.length);
    const [code, bold] = style(b.body);
    let lines = wrap(body, width - first.length);
    if (code && bold) lines[0] = paint("1", lines[0].slice(0, bold)) + `${ESC}${code}m` + lines[0].slice(bold);
    lines = boldLines(lines, code);
    lines.forEach((l, k) => out.push((k ? hang : first) + (code ? paint(code, l) : l)));
    // A blank line between the items of a list in which any item is longer than one line.
    if (b.kind === "item" && next && next.kind === "item" && !next.indent) {
      let j = i, k = i;
      while (j > 0 && list[j - 1].kind === "item") j--;
      while (k + 1 < list.length && list[k + 1].kind === "item") k++;
      const long = list.slice(j, k + 1).some((x) => x.indent.length + 2 + visible(x.body) > width);
      if (long) out.push("");
    }
  });
  while (out[out.length - 1] === "") out.pop();
  return out.join("\n");
}
