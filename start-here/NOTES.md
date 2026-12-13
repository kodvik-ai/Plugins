# start-here plugin: notes

For the maintainer only. Not included in the shared zip (see .gitattributes).

## Status (13 December 2026)
- Version 1.2.1: the note is laid out for the terminal (blue ruled headings, lavender ▸ sub-headings, bullets, wrapping at 90 characters, a blank line under headings) and labelled items are in colour. Claude still gets plain Markdown.
- Version 1.2.2: the layout is its own file, `scripts/layout.mjs` (same output as 1.2.1, now also joins hand-wrapped lines, shows **bold**, keeps Georgian dates together and leaves code blocks alone). SurvivalGuides and ERP (Nakadi) use an identical copy in their own hooks, so their notes look the same.
- Committed, pushed, installed here, local zip rebuilt.
- Waiting: the copies in SurvivalGuides and ERP are not committed there: those projects commit and push only when the user says so. The public repo is still on 1.2.1.

## Next
- Commit the layout copies in SurvivalGuides and ERP, when the user says so. Publish 1.2.2 to `kodvik-ai/claude-plugins`, after the user's OK.
- Send the zip to a friend and the AI trainer (the user, 13 December 2026). Ideas come from their use.

## Decisions
- Where the hook runs from (checked 13 December 2026 with a trace): with a folder marketplace, as on this computer, Claude Code runs the hook straight from `plugins/start-here` in this repo, not from `~/.claude/plugins/cache`. A change here shows in the next new session, with no plugin update. A session that is already open keeps what it loaded. People who install from GitHub get a copy and need the update commands.
- Colours and labels (the user, 13 December 2026): red for `Open:`, `Blocked:` and `Critical:` items, amber for `Waiting:` and uncommitted files, green for "nothing changed", grey for `Done:` and the minor lines, soft blue for the section lines, lavender for sub-headings. Red stays rare: items under Next are the plan, not "open" items. Labels stay in English. The terminal shows colour codes from a hook's message (tested 13 December 2026).
- One-pager: `start-here-one-pager.pdf` (A4, Kodvik brand), built by `node docs/one-pager/build.mjs`. The script reads the licensed fonts from `C:\Kodvik\Brands`, so `docs/` stays out of the zip; the PDF goes in. Rebuild it when the plugin changes.
- Folder name `C:\Kodvik\Plugins` stays (the user's decision, 12 December 2026).
- Shared two ways: the zip `C:\Kodvik\Plugins\start-here.zip` (with the one-pager) and the public marketplace repo `kodvik-ai/claude-plugins` (local clone `C:\Kodvik\Plugins\claude-plugins`, created 13 December 2026 with the user's OK). The public repo has no PDF: it embeds parts of the licensed Typotheque fonts. MIT license, "Copyright (c) 2026 Kodvik" (the user's choice, 13 December 2026). This repo, `kodvik-ai/start-here`, stays private (maintainer notes, `docs/`).
- Projects with their own start-here hook (SurvivalGuides, ERP) keep it; the plugin only gives Claude the rules there. Their hooks lay out the note with `.claude/hooks/start-here-layout.mjs`, an identical copy of `plugins/start-here/scripts/layout.mjs` (13 December 2026). When the layout changes here, copy it to both: `C:\Kodvik\Projects\KodvikProjects\SurvivalGuides` and `C:\Kodvik\Projects\KodvikProjects\Dariali-ERP\Nakadi`.
- No per-project status script on purpose: the plugin would run code from any cloned repo before anyone has read it.

## History
- 1.2.2 (13 December 2026): the layout moved into `scripts/layout.mjs`, shared with SurvivalGuides and ERP.
- 1.2.1 (13 December 2026): terminal layout and colour labels. Published to `kodvik-ai/claude-plugins` together with 1.2.0.
- 1.2.0 (13 December 2026): the note is also shown after compaction (`/compact` or automatic): hook matcher `startup|resume|clear|compact`. After compaction Claude is told "the conversation was just compacted".
- 1.1.1 (13 December 2026): a project with NOTES.md (Status or Next) but no `docs/start-here.md` gets "Where things stand" and NOTES.md, plus a "type /start-here" line. Published to `kodvik-ai/claude-plugins`.
- 1.1.0: `/save` (moved here from the user's own `~/.claude/skills`), the ✅ Saved line in the rules, and a "type /save" line at the end of the note.

## How to make a new zip and publish
1. Raise `version` in `plugins/start-here/.claude-plugin/plugin.json`, commit.
2. `git archive --format=zip --prefix=start-here/ -o ../start-here.zip HEAD` (committed files only, no `.git`).
3. Unpack to a temporary folder, search it for personal details (email, user name), run `claude plugin validate <folder>`.
4. Update the installed version record: `claude plugin marketplace update kodvik-tools` and `claude plugin update start-here@kodvik-tools`. (On this computer the hook already runs from this folder; see Decisions.)
5. Publish: in `C:\Kodvik\Plugins\claude-plugins`, delete everything except `.git`, then `git -C ../start-here archive HEAD -- . ":!start-here-one-pager.pdf" | tar -x`, check `git status`, commit, push. That repo commits with the GitHub no-reply address (local git config), so no email goes public.
