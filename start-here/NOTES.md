# start-here plugin: notes

For the maintainer only. Not included in the shared zip (see .gitattributes).

## Status (13 December 2026)
- Version 1.2.0 (13 December 2026): the note is also shown after compaction (`/compact` or automatic), the hook matcher is now `startup|resume|clear|compact`. After compaction Claude is told "the conversation was just compacted" instead of "when this session started". README, skill, descriptions and one-pager updated. Committed, pushed, installed here, local zip rebuilt. Not yet published to `kodvik-ai/claude-plugins`.
- Version 1.1.1 (13 December 2026): a project with NOTES.md (Status or Next section) but no `docs/start-here.md` now gets "Where things stand" and NOTES.md, plus a "type /start-here" line. Before, it got nothing (this repo was the case: no map, under 10 commits). Committed, pushed, installed here, new zip made and published to `kodvik-ai/claude-plugins` (13 December 2026).
- Version 1.1.0: adds `/save` (moved here from the user's own `~/.claude/skills`), the ✅ Saved line in the rules, and a "type /save" line at the end of the note. Installed on this computer for the user (marketplace `kodvik-tools` = this folder). Claude Code runs a copy, not this folder: `C:\Users\gkavtaradze\.claude\plugins\cache\kodvik-tools\start-here\<version>`. A change here reaches it only through the update in step 4 below, plus a restart.
- One-pager: `start-here-one-pager.pdf` (A4, Kodvik brand), built by `node docs/one-pager/build.mjs`. The script reads the licensed fonts from `C:\Kodvik\Brands`, so `docs/` stays out of the zip; the PDF goes in. Rebuild it when the plugin changes.
- Folder name `C:\Kodvik\Plugins` stays (the user's decision, 12 December 2026).
- Shared two ways: the zip `C:\Kodvik\Plugins\start-here.zip` (with the one-pager) and the public marketplace repo `kodvik-ai/claude-plugins` (local clone `C:\Kodvik\Plugins\claude-plugins`, created 13 December 2026 with the user's OK). The public repo has no PDF: it embeds parts of the licensed Typotheque fonts. MIT license, "Copyright (c) 2026 Kodvik" (the user's choice, 13 December 2026). This repo, `kodvik-ai/start-here`, stays private (maintainer notes, `docs/`).
- Projects with their own start-here hook (SurvivalGuides, ERP) keep it; the plugin only gives Claude the rules there.
- No per-project status script on purpose: the plugin would run code from any cloned repo before anyone has read it.

## Next
- Publish 1.2.0 to `kodvik-ai/claude-plugins` (step 5 below), after the user's OK.
- Send the zip to a friend and the AI trainer (the user, 13 December 2026). Ideas come from their use.

## How to make a new zip and publish
1. Raise `version` in `plugins/start-here/.claude-plugin/plugin.json`, commit.
2. `git archive --format=zip --prefix=start-here/ -o ../start-here.zip HEAD` (committed files only, no `.git`).
3. Unpack to a temporary folder, search it for personal details (email, user name), run `claude plugin validate <folder>`.
4. After a change, update the installed copy: `claude plugin marketplace update kodvik-tools` and `claude plugin update start-here@kodvik-tools`.
5. Publish: in `C:\Kodvik\Plugins\claude-plugins`, delete everything except `.git`, then `git -C ../start-here archive HEAD -- . ":!start-here-one-pager.pdf" | tar -x`, check `git status`, commit, push. That repo commits with the GitHub no-reply address (local git config), so no email goes public.
