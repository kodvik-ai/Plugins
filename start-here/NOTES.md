# start-here plugin: notes

For the maintainer only. Not included in the shared zip (see .gitattributes).

## Status (13 December 2026)
- Version 1.1.0: adds `/save` (moved here from the user's own `~/.claude/skills`), the ✅ Saved line in the rules, and a "type /save" line at the end of the note. Installed on this computer for the user (marketplace `kodvik-tools` = this folder). Claude Code runs a copy, not this folder: `C:\Users\gkavtaradze\.claude\plugins\cache\kodvik-tools\start-here\<version>`. A change here reaches it only through the update in step 4 below, plus a restart.
- One-pager: `start-here-one-pager.pdf` (A4, Kodvik brand), built by `node docs/one-pager/build.mjs`. The script reads the licensed fonts from `C:\Kodvik\Brands`, so `docs/` stays out of the zip; the PDF goes in. Rebuild it when the plugin changes.
- Folder name `C:\Kodvik\Plugins` stays (the user's decision, 12 December 2026).
- Shared as a zip: `C:\Kodvik\Plugins\start-here.zip`, with the one-pager. Backed up to GitHub `kodvik-ai/start-here`, private. Making it public needs the user's OK.
- Projects with their own start-here hook (SurvivalGuides, ERP) keep it; the plugin only gives Claude the rules there.
- No per-project status script on purpose: the plugin would run code from any cloned repo before anyone has read it.

## Next
- Send the zip to a friend and the AI trainer (the user, 13 December 2026). Ideas come from their use.

## How to make a new zip
1. Raise `version` in `plugins/start-here/.claude-plugin/plugin.json`, commit.
2. `git archive --format=zip --prefix=start-here/ -o ../start-here.zip HEAD` (committed files only, no `.git`).
3. Unpack to a temporary folder, search it for personal details (email, user name), run `claude plugin validate <folder>`.
4. After a change, update the installed copy: `claude plugin marketplace update kodvik-tools` and `claude plugin update start-here@kodvik-tools`.
