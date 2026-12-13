# start-here plugin: notes

For the maintainer only. Not included in the shared zip (see .gitattributes).

## Status (14 December 2026)
- Version 1.2.2: the layout is its own file, `scripts/layout.mjs` (same output as 1.2.1, now also joins hand-wrapped lines, shows **bold**, keeps Georgian dates together and leaves code blocks alone). SurvivalGuides and ERP (Nakadi) use an identical copy in their own hooks, so their notes look the same.
- Done: committed, pushed, installed here, zip rebuilt and published to `kodvik-ai/claude-plugins`. The layout copies are committed and pushed in SurvivalGuides and ERP (13 December 2026, with the user's OK).
- Done: the map `docs/start-here.md` (main documents and workflow) written, with the user's OK (13 December 2026). It stays out of the zip, like all of `docs/`.
- Done (14 December 2026): `kodvik-ai/start-here` and `kodvik-ai/claude-plugins` merged into the public repo `kodvik-ai/Plugins`. The install command is now `claude plugin marketplace add kodvik-ai/Plugins`.
- Done (14 December 2026): the published copy `claude-plugins/` removed (it duplicated this folder). The root catalog now points straight at `start-here/plugins/start-here`, so pushing is publishing.
- Done (14 December 2026): the one-pager's Install box now shows the GitHub install (`kodvik-ai/Plugins`, recommended: it updates) with the zip folder as a grey fallback line, and the footer links the repo. PDF rebuilt (no line-break warnings, 0 mm free at the bottom: the page is full, so anything added must replace something).

## Next
- Send the zip to a friend and the AI trainer (the user, 13 December 2026). Ideas come from their use. The zip was deleted on 14 December 2026 (the user's choice): build it first, steps 2 and 3 of "How to make a new zip and publish".

## Decisions
- Where the hook runs from (checked 13 December 2026 with a trace): with a folder marketplace, as on this computer, Claude Code runs the hook straight from `plugins/start-here` in this repo, not from `~/.claude/plugins/cache`. A change here shows in the next new session, with no plugin update. A session that is already open keeps what it loaded. People who install from GitHub get a copy and need the update commands.
- Colours and labels (the user, 13 December 2026): red for `Open:`, `Blocked:` and `Critical:` items, amber for `Waiting:` and uncommitted files, green for "nothing changed", grey for `Done:` and the minor lines, soft blue for the section lines, lavender for sub-headings. Red stays rare: items under Next are the plan, not "open" items. Labels stay in English. The terminal shows colour codes from a hook's message (tested 13 December 2026).
- One-pager: `start-here-one-pager.pdf` (A4, Kodvik brand), built by `node docs/one-pager/build.mjs`. The script reads the licensed fonts from `C:\Kodvik\Brands`, so `docs/` stays out of the zip; the PDF goes in. Rebuild it when the plugin changes.
- Folder name `C:\Kodvik\Plugins` stays (the user's decision, 12 December 2026).
- Command names stay `/start-here` and `/save` (the user, 14 December 2026): `/starthere` was considered and dropped. The hyphen reads better, matches Claude Code's style, and `/sta` + Tab finds it anyway; a rename would touch the plugin, install command, docs and every project's notes. The short names work without the `start-here:` prefix because no other plugin uses them.
- Shared two ways: the zip `C:\Kodvik\Plugins\start-here.zip` (with the one-pager; built only when it is to be sent, not kept) and the public repo `kodvik-ai/Plugins` (local folder `C:\Kodvik\Plugins`). That repo holds this folder (`start-here/`, with these notes and `docs/`). Its root `.claude-plugin/marketplace.json` points at `start-here/plugins/start-here`, so `claude plugin marketplace add kodvik-ai/Plugins` installs from this folder, and whatever is pushed reaches users on their next update: push only finished work. This folder's own `.claude-plugin/marketplace.json` stays: this computer (folder marketplace, `settings.json`) and the zip install from it. Until 14 December 2026 there was also a published copy, `claude-plugins/`, refreshed by hand; it was removed that day as a duplicate. Until 14 December 2026 these were two repos, the private `kodvik-ai/start-here` and the public `kodvik-ai/claude-plugins`; that day the user merged them into one public repo, history kept. The one-pager PDF is not committed (root `.gitignore`) and was removed from the history: it embeds parts of the licensed Typotheque fonts. The repo commits with the GitHub no-reply address (local git config), so no email goes public; the history was rewritten to it as well. MIT license, "Copyright (c) 2026 Kodvik" (the user's choice, 13 December 2026).
- Projects with their own start-here hook (SurvivalGuides, ERP) keep it; the plugin only gives Claude the rules there. Their hooks lay out the note with `.claude/hooks/start-here-layout.mjs`, an identical copy of `plugins/start-here/scripts/layout.mjs` (13 December 2026). When the layout changes here, copy it to both: `C:\Kodvik\Projects\KodvikProjects\SurvivalGuides` and `C:\Kodvik\Projects\KodvikProjects\Dariali-ERP\Nakadi`.
- No per-project status script on purpose: the plugin would run code from any cloned repo before anyone has read it.

## History
- 1.2.2 (13 December 2026): the layout moved into `scripts/layout.mjs`, shared with SurvivalGuides and ERP. Published to `kodvik-ai/claude-plugins`.
- 1.2.1 (13 December 2026): terminal layout and colour labels. Published to `kodvik-ai/claude-plugins` together with 1.2.0.
- 1.2.0 (13 December 2026): the note is also shown after compaction (`/compact` or automatic): hook matcher `startup|resume|clear|compact`. After compaction Claude is told "the conversation was just compacted".
- 1.1.1 (13 December 2026): a project with NOTES.md (Status or Next) but no `docs/start-here.md` gets "Where things stand" and NOTES.md, plus a "type /start-here" line. Published to `kodvik-ai/claude-plugins`.
- 1.1.0: `/save` (moved here from the user's own `~/.claude/skills`), the ✅ Saved line in the rules, and a "type /save" line at the end of the note.

## How to make a new zip and publish
1. Raise `version` in `plugins/start-here/.claude-plugin/plugin.json`, commit.
2. From this folder: `git archive --format=tar --prefix=start-here/ HEAD | tar -x -C <temp folder>` (committed files of this folder only: no `.git`, `NOTES.md` or `docs/`). Copy `start-here-one-pager.pdf` into `<temp folder>/start-here` (it is not committed, so `git archive` leaves it out), then in PowerShell: `Compress-Archive -Path <temp folder>\start-here -DestinationPath ..\start-here.zip -Force`.
3. Search the temporary folder for personal details (email, user name), run `claude plugin validate <folder>`.
4. Update the installed version record: `claude plugin marketplace update kodvik-tools` and `claude plugin update start-here@kodvik-tools`. (On this computer the hook already runs from this folder; see Decisions.)
5. Publish: push `C:\Kodvik\Plugins` (the root catalog installs straight from this folder).
