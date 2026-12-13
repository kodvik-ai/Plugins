// Claude Code SessionStart hook of the start-here plugin. Runs when any project opens, after /resume, after /clear
// and after the conversation is compacted (by /compact or automatically).
//
// - The project has docs/start-here.md: shows where things stand (the last commit and uncommitted files, read from git
//   at that moment), the note itself, and the Status and Next sections of NOTES.md. Claude also gets the working rules.
// - The project has its own start-here hook (.claude/hooks/start-here.mjs): shows nothing (that hook does), and only
//   gives Claude the working rules.
// - No docs/start-here.md, but a NOTES.md with a Status or Next section: shows the same without the map, and a line
//   that /start-here adds one. A NOTES.md without those sections is not ours and is ignored.
// - No note, but a git history of 10 or more commits: a one-line hint to type /start-here.
// - Anything else, or a .claude/start-here-off file in the project: nothing at all.
//
// The user sees the note laid out for the terminal (ruled headings, bullets, colours for labelled items); Claude gets
// the same note as plain Markdown, with the working rules.
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { basename, join } from "node:path";
import { layout } from "./layout.mjs";

const HINT_FROM_COMMITS = 10;

let input = {};
try {
  input = JSON.parse(readFileSync(0, "utf8") || "{}");
} catch {
  // no input: fall back to the environment
}
const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();

const exists = (path) => existsSync(join(root, path));

function read(path) {
  try {
    return readFileSync(join(root, path), "utf8").replace(/\r\n/g, "\n");
  } catch {
    return "";
  }
}

function git(...args) {
  try {
    return execFileSync("git", args, {
      cwd: root,
      encoding: "utf8",
      timeout: 4000,
      stdio: ["ignore", "pipe", "ignore"],
      windowsHide: true,
    }).trimEnd();
  } catch {
    return null;
  }
}

function send(output) {
  process.stdout.write(JSON.stringify(output));
  process.exit(0);
}

const RULES = `Start-here rules (from the start-here plugin):
- docs/start-here.md is the project's map: the main documents, listed for each person who uses them, and the workflow step by step. It rarely changes: when a main document, the workflow or the people change, update it in the same piece of work.
- NOTES.md says where we stopped and what is next. Keep its "## Status" and "## Next" sections short and keep those two headings: the hook shows them when a session opens. Other sections (plans, decisions) are listed by title only.
- Update NOTES.md at every save point (each commit, each decision), not only at the end of the session: a session can close at any moment, and only what is in files survives.
- Nothing stays only in the conversation: decisions go into the project's documents, and where we stopped goes into NOTES.md.
- In NOTES.md, start an item with a label when one fits, so the user sees it in colour: "Open:", "Blocked:" or "Critical:" (red: unresolved, stuck or critical; keep these rare), "Waiting:" (amber: waiting on a person or an answer), "Done:" (grey). Labels stay in English, whatever language the notes are in. Plain items need no label.
- Both files belong to the project and go into git, not into .gitignore.
- After each save point (NOTES.md updated, committed and, where there is a remote, pushed), end the reply with one line: ✅ Saved: NOTES.md updated, committed and pushed ("<commit subject>"). If a step failed, write no ✅ and say what is not saved. The user can ask for a save point at any time with /save.`;

if (exists(".claude/start-here-off")) process.exit(0);

// A project with its own start-here hook: that hook shows the note.
if (exists(".claude/hooks/start-here.mjs")) {
  send({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: RULES } });
}

// NOTES.md split into its "## " sections; Status and Next are the ones shown in full.
const notesSections = read("NOTES.md")
  .split(/^(?=## )/m)
  .filter((s) => s.startsWith("## "));
const isCurrent = (s) => /^## (Status|Next)\b/.test(s);
const hasMap = exists("docs/start-here.md");
const hasNotes = notesSections.some(isCurrent);

// No note yet: a hint in projects with some history, otherwise nothing.
if (!hasMap && !hasNotes) {
  const commits = Number(git("rev-list", "--count", "HEAD"));
  if (!(commits >= HINT_FROM_COMMITS)) process.exit(0);
  send({
    systemMessage:
      `start-here: this project has ${commits} commits and no start-here note. ` +
      "Type /start-here to set one up, or create the empty file .claude/start-here-off to stop this hint.",
    hookSpecificOutput: {
      hookEventName: "SessionStart",
      additionalContext:
        `This project has ${commits} commits and no docs/start-here.md. If the work looks long-lived, ` +
        "offer once, in your first reply, to set up a start-here note with the /start-here skill. Do not create it unasked.",
    },
  });
}

// --- 1. where things stand, read from git at this moment
function gitLines() {
  const last = git("log", "-1", "--format=%cI%x09%s");
  if (last === null) return ["- Not a git repository: no save points yet"];
  if (!last) return ["- Last save point (commit): none yet"];
  const [iso, ...subject] = last.split("\t");
  const date = new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const changed = (git("status", "--porcelain") ?? "")
    .split("\n")
    .filter(Boolean)
    .map((line) => line.slice(3).split(" -> ").pop().replace(/^"|"$/g, ""));
  const names = changed.slice(0, 5).join(", ") + (changed.length > 5 ? ` and ${changed.length - 5} more` : "");
  return [
    `- Last save point (commit): ${date}, "${subject.join("\t")}"`,
    changed.length ? `- Changed since then, not committed: ${names}` : "- Changed since then: nothing",
  ];
}
const stand = ["## Where things stand", ...gitLines()].join("\n");

// --- 2. the note: its title becomes the heading, the rest is shown without comments
const raw = read("docs/start-here.md").replace(/<!--[\s\S]*?-->/g, "");
const title = raw.match(/^# (.+)$/m)?.[1].trim() || `${basename(root)}: start here`;
const note = hasMap
  ? raw.replace(/^# .*$/m, "").replace(/\n{3,}/g, "\n\n").trim()
  : "No map yet (docs/start-here.md, the main documents and workflow): type /start-here to add one.";

// --- 3. NOTES.md: the Status and Next sections in full, the others by title
let notes;
if (!exists("NOTES.md")) {
  notes = "## Where we stopped (NOTES.md)\n\nNOTES.md does not exist yet.";
} else {
  const sections = notesSections;
  const current = sections.filter(isCurrent).map((s) => s.replace(/^## /, "### ").trim());
  const others = sections
    .filter((s) => !isCurrent(s))
    .map((s) => s.match(/^## (.*)$/m)[1].replace(/\s*\([^()]*\)\s*$/, ""));
  notes = [
    "## Where we stopped (NOTES.md)",
    current.length ? current.join("\n\n") : "NOTES.md has no Status or Next section: open it.",
    ...(others.length ? [`Also in NOTES.md: ${others.join("; ")}.`] : []),
  ].join("\n\n");
}

const closing = "Before you close the session: type /save and wait for ✅ Saved.";
const message = [title, stand, note, notes, closing].filter(Boolean).join("\n\n");

// What Claude is told: the rules and the whole message, unless NOTES.md has grown so much that it would be cut off.
const when =
  input.source === "compact"
    ? "The conversation was just compacted, and the user was shown again"
    : "When this session started, the user was shown";
const pointer = hasMap
  ? `${when}: where things stand (read at that moment), ` +
    "docs/start-here.md (main documents and workflow) and the Status and Next sections of NOTES.md. " +
    "Follow that workflow, and read NOTES.md before starting work."
  : `${when}: where things stand (read at that moment) ` +
    "and the Status and Next sections of NOTES.md. The project has no docs/start-here.md yet: " +
    "do not create it unasked; the user can type /start-here. Read NOTES.md before starting work.";
const additionalContext =
  message.length < 8000
    ? `${pointer}\n\n${RULES}\n\nThis is what they saw:\n\n${message}`
    : `${pointer}${hasMap ? " Read docs/start-here.md too." : ""}\n\n${RULES}\n\n${stand}`;

// What the user sees: the same message, laid out for the terminal (layout.mjs). Claude's copy above stays plain.
send({ systemMessage: layout(message), hookSpecificOutput: { hookEventName: "SessionStart", additionalContext } });
