START HERE: a plugin for Claude Code
====================================

WHAT IT DOES

Claude does not remember earlier conversations. Every new session (and every
/clear) starts empty: only what is written in files survives.

This plugin gives each long project a "start-here note". Whenever you open the
project in Claude Code, type /clear, or the conversation is compacted
(by /compact or automatically, when it gets long), you and Claude see:

  1. Where things stand: the last save point (git commit) and the files
     changed since. Read from git at that moment, so it is never out of date.
  2. The map (docs/start-here.md): the main documents, listed for each
     person who uses them, and the workflow step by step.
  3. Where we stopped (NOTES.md): its "Status" and "Next" sections.

In the terminal the note is laid out for reading: blue ruled lines for the
sections, bullets, and colour for items that start with a label:

  Open:  Blocked:  Critical:    red     unresolved, stuck or critical
  Waiting:                      amber   waiting on a person or an answer
  Done:                         grey    finished, kept for the record

Uncommitted files show in amber, "nothing changed" in green. Claude writes
the labels when it updates NOTES.md; you can write them too. Claude itself
reads the same note as plain text.

Claude also gets the working rules: keep NOTES.md up to date at every save
point (each commit, each decision), keep decisions in files, not only in the
conversation, and end each save point with the line "✅ Saved: ...".

Before you close a session, type /save: Claude writes down anything still
only in the chat, updates NOTES.md, commits and pushes, and answers with
"✅ Saved". When you see it, closing loses nothing.

If you got the plugin as a zip, the one-page overview next to this file
(start-here-one-pager.pdf) explains what the plugin is and is not, and how
it compares with what Claude Code already has built in.


IS IT GLOBAL OR PER PROJECT?

Both, in two layers:

  The plugin (the mechanism)   installed once per computer, works in every project
  The note (the content)       one per project: docs/start-here.md and NOTES.md

The plugin runs in every project you open, but shows something only where a
note exists. Projects without one are not affected. A project with only
NOTES.md (with a "## Status" or "## Next" section) and no docs/start-here.md
still gets "Where things stand" and "Where we stopped", plus a line that
/start-here adds the map.


WHAT YOU NEED

  - Claude Code in the terminal
  - Node.js (the plugin's hook is a small Node script).
    Check by typing:  node --version
    If it says "not recognized", install the LTS version from nodejs.org
  - Git (recommended: "Where things stand" reads from it)


INSTALL

Type these two commands in the terminal (not inside Claude Code).

  From GitHub (recommended: updates reach you with one command):

    claude plugin marketplace add kodvik-ai/claude-plugins
    claude plugin install start-here@kodvik-tools

  If you got the plugin as a zip, unpack it first, for example to
  C:\Tools\start-here, then:

    claude plugin marketplace add C:\Tools\start-here
    claude plugin install start-here@kodvik-tools

Then restart Claude Code. Inside Claude Code, /plugin shows that
"start-here" is installed.


USE

You do not run anything in most folders. A note is worth it only for long
projects: a PRD, or work that runs for weeks.

  - In a long project, type /start-here and pick start-here:start-here from
    the list (or just say "set up the start-here note"). Claude looks through the project, asks you a few questions
    (who uses it, which documents, what the steps are) and writes
    docs/start-here.md and NOTES.md. You read and correct them.
  - From then on the note appears every time the project opens.
  - Claude keeps NOTES.md up to date as you work.
  - Before you close a session, type /save and pick start-here:save from
    the list. Wait for "✅ Saved".

You do not have to remember it: in a folder with 10 or more commits and no
note, the plugin shows a one-line hint. To stop the hint in a project, create
an empty file named start-here-off in that project's .claude folder.


IF YOU CLOSE A SESSION BY ACCIDENT

  - The note and NOTES.md are files: they stay.
  - claude --continue     reopens the last session, with its whole history
  - claude --resume       lets you pick an older session
  - "Where things stand" shows from git what changed, even if NOTES.md is
    behind.


UPDATE AND REMOVE

  claude plugin marketplace update kodvik-tools
  claude plugin update start-here@kodvik-tools
  claude plugin uninstall start-here@kodvik-tools

Removing the plugin leaves every project's docs/start-here.md and NOTES.md
where they are.


WHAT IS IN THIS FOLDER

  README.md                                     this file
  LICENSE                                       MIT: free to use, copy and change
  start-here-one-pager.pdf                      what it is and is not (zip only)
  .claude-plugin/marketplace.json               the list Claude Code installs from
  plugins/start-here/.claude-plugin/plugin.json the plugin's name and version
  plugins/start-here/hooks/hooks.json           runs the script when a session opens
  plugins/start-here/scripts/start-here.mjs     builds what you see
  plugins/start-here/scripts/layout.mjs         lays it out for the terminal
  plugins/start-here/skills/start-here/SKILL.md the /start-here command
  plugins/start-here/skills/save/SKILL.md       the /save command
