---
name: save
description: Make a save point before the user closes the session - write down what is still only in the chat, update NOTES.md, commit and push, then confirm with the ✅ Saved line. Only when the user types /save.
disable-model-invocation: true
---

# /save: make a save point now

The user is about to close the session and wants everything from it kept in files. Do these steps in order.

1. **Collect what is not yet in files.** Look back over this session for anything said only in the chat: decisions, numbers, dates, answers from other people, where the work stopped. Put each one in the project document it belongs to (where the project's map, `docs/start-here.md`, or its own rules say), not only in `NOTES.md`.
2. **Update `NOTES.md`**: "## Status" (where we stopped) and "## Next" (what comes next), short, with dates written in full. Keep those two headings exactly: the plugin shows them when the next session opens. Start an item with a label when one fits, and the user sees it in colour: `Open:`, `Blocked:` or `Critical:` (red, keep these rare), `Waiting:` (amber), `Done:` (grey). Labels stay in English. If the project has no `NOTES.md`, skip this step and offer `/start-here` in the reply; do not create the note without asking.
3. **Commit**, if the project is a git repository. Check `git status` first and never commit secrets (`.env`, keys, credentials): if one shows up, stop and tell the user. The commit message says in plain words what changed.
4. **Push**, if the branch has a remote, unless the user's or the project's rules (CLAUDE.md) say otherwise, for example because a push starts a deploy. Never force push: if the push is rejected, stop and say so.
5. **Reply with one line** at the end:
   - Everything saved: `✅ Saved: NOTES.md updated, committed and pushed ("<commit subject>")`. Name only what was done: "committed" when there is no remote to push to.
   - Nothing new since the last save: `✅ Saved: nothing new since the last save ("<last commit subject>")`
   - A step failed or was skipped (push rejected, not a git repository, a file that should not be committed): no ✅. Say in one or two lines what is saved, what is not, and what the user should decide.

Keep the reply short: the user only needs to see the ✅ line before closing.
