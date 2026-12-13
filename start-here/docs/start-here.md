# start-here plugin: start here

## Main documents

For you (the maintainer):

- `NOTES.md`: where we stopped and what is next, the decisions, the version history and the release steps.
- `plugins/start-here/scripts/start-here.mjs`: the hook. What the note contains, and the rules Claude gets.
- `plugins/start-here/scripts/layout.mjs`: how your copy of the note looks in the terminal. SurvivalGuides and ERP keep an identical copy (paths in `NOTES.md`, Decisions).
- `plugins/start-here/skills/start-here/SKILL.md` and `plugins/start-here/skills/save/SKILL.md`: the `/start-here` and `/save` commands.
- `plugins/start-here/hooks/hooks.json`: when the hook runs. `plugins/start-here/.claude-plugin/plugin.json`: the version.
- `docs/one-pager/build.mjs`: builds `start-here-one-pager.pdf`.

For the people you share it with (a friend, the AI trainer):

- `README.md`: what the plugin does, how to install, update and remove it.
- `C:\Kodvik\Plugins\start-here.zip`: the plugin with the README and the one-pager. Built only when it is to be sent (steps in `NOTES.md`), not kept.
- https://github.com/kodvik-ai/Plugins: the public repo they install from (this folder, no one-pager). What you push there reaches them on their next update.

## Workflow

1. See where we stopped: "Next" in `NOTES.md`.
2. Change the plugin in this folder.
3. Test: `echo '{"source":"startup"}' | node plugins/start-here/scripts/start-here.mjs` shows the output. Then open a new session here with `claude`: on this computer the hook runs straight from this folder. A session that is already open keeps the old hook.
4. If `layout.mjs` changed, copy it to SurvivalGuides and ERP.
5. If what users see changed, update `README.md`, the skills and the one-pager (`node docs/one-pager/build.mjs`).
6. Raise the version in `plugin.json` and commit.
7. Push (this publishes it) and make the zip, when the user says so: "How to make a new zip and publish" in `NOTES.md`.
8. Before the session ends: `/save`.
