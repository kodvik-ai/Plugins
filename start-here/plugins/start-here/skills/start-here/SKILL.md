---
name: start-here
description: Set up or revise the start-here note of a long project (docs/start-here.md, the map of main documents and workflow, and NOTES.md, where we stopped and what is next), which the start-here plugin shows whenever a session opens, after /clear and after compaction. Use when the user types /start-here, asks to set up, create or fix a start-here note, or agrees to the offer of one.
---

# Set up a start-here note

The start-here plugin shows two files of the project every time a session opens, after `/clear` and after compaction:

- `docs/start-here.md`: **the map.** The main documents, listed for each person who uses them, and the workflow step by step. It rarely changes.
- `NOTES.md` (project root): **where we stopped.** Its `## Status` and `## Next` sections are shown in full; other sections are listed by title. It changes every session.

Above them the plugin adds "Where things stand": the last commit and the uncommitted files, read from git at that moment. You do not write that part.

## Steps

1. **Look first.** Read the project's README, CLAUDE.md, any PRD or plan, the folder layout and `git log --oneline -20`. If `docs/start-here.md` or `NOTES.md` exists already, you are revising them: keep what is right, never overwrite without saying what changes.
2. **Propose, then ask.** From what you found, propose the people, the main documents and the workflow, and ask the user only what you could not find out. Usually:
   - Who works on or reads this project, besides the user? (an accountant, a developer, a client…)
   - Which documents does each of them need?
   - What are the steps of the work, from "what's next" to "done and saved"?
   - Where did we stop, and what is next?
   Ask in a few short questions, not a long form.
3. **Write both files** with the templates below, in the language the user writes in. Short and concrete: real file names and links, real commands.
4. **Show the user** both files and fix what they correct.
5. **Save.** If the project is a git repository, offer to commit the two files (they belong in git, not in .gitignore). If it is not, mention that "Where things stand" will show more once it is (`git init`), but do not run it unasked.
6. **Tell the user** that the note now appears whenever this project opens, after `/clear` and after compaction, and that `NOTES.md` will be kept up to date at every save point.

If the project has its own hook at `.claude/hooks/start-here.mjs`, the plugin leaves the display to that hook: write the files, but do not change the hook.

## Template: docs/start-here.md

```markdown
# <Project name>: start here

## Main documents

For <person or role, e.g. "you (the owner)">:

- `<file or link>`: <what it is, in one line>.

For <next person>:

- `<file or link>`: <what it is>.

## Workflow

1. See where we stopped: "Next" in `NOTES.md`.
2. <step>
3. <step>
4. Before the session ends, and at every save point, Claude updates `NOTES.md`: where we stopped and what is next.
```

## Template: NOTES.md

```markdown
# <Project name>: notes

## Status (<date>)
- <what exists and works now, a few lines>
- Waiting: <an answer or a person we are waiting for, if any>
- Open: <an unresolved question or problem, if any>

## Next
1. <the next step>
2. <after it>

## <Other sections as needed: plans, decisions, open questions>
```

Keep the `## Status` and `## Next` headings exactly (a date in brackets after Status is fine): the plugin finds them by name. Keep those two sections short; longer material goes into its own section (a version history, for example, goes under `## History`, which the note lists by title only).

Labels: an item that starts with `Open:`, `Blocked:` or `Critical:` is shown in red, `Waiting:` in amber and `Done:` in grey. Use them only where they fit (red should stay rare) and keep them in English, whatever language the notes are in.
