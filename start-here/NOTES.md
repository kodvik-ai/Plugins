# start-here plugin: notes

For the maintainer only. Not included in the shared zip (see .gitattributes).

## Status (12 December 2026)
- Version 1.0.0. Installed on this computer for the user (marketplace `kodvik-tools` = this folder). Claude Code runs a copy, not this folder: `C:\Users\gkavtaradze\.claude\plugins\cache\kodvik-tools\start-here\1.0.0`. A change here reaches it only through the update in step 4 below, plus a restart.
- Folder name `C:\Kodvik\Plugins` stays (the user's decision, 12 December 2026).
- Shared as a zip: `C:\Kodvik\Plugins\start-here.zip`. Not on GitHub (not decided; publishing it needs the user's OK).
- Projects with their own start-here hook (SurvivalGuides, ERP) keep it; the plugin only gives Claude the rules there.
- No per-project status script on purpose: the plugin would run code from any cloned repo before anyone has read it.

## Next
- Nothing planned. Ideas come from use.

## How to make a new zip
1. Raise `version` in `plugins/start-here/.claude-plugin/plugin.json`, commit.
2. `git archive --format=zip --prefix=start-here/ -o ../start-here.zip HEAD` (committed files only, no `.git`).
3. Unpack to a temporary folder, search it for personal details (email, user name), run `claude plugin validate <folder>`.
4. After a change, update the installed copy: `claude plugin marketplace update kodvik-tools` and `claude plugin update start-here@kodvik-tools`.
