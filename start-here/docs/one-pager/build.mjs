// Builds start-here-one-pager.pdf (A4, Kodvik brand) at the top of the plugin folder.
// Usage: node docs/one-pager/build.mjs   (from the plugin folder)
// Maintainer only: reads the licensed Fedra fonts, the Kodvik lockup, Puppeteer and the line-break tools from
// C:/Kodvik/Brands/Kodvik, so this folder is left out of the shared zip (.gitattributes). The PDF itself is shared:
// fonts embedded in a PDF may be shared, the font files may not.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(HERE, '../../start-here-one-pager.pdf');
const KODVIK = 'C:/Kodvik/Brands/Kodvik';
const FONTS = 'C:/Kodvik/Brands/Fonts/Typotheque';
const puppeteer = createRequire(`${KODVIK}/package.json`)('puppeteer-core');
const { checkPage } = await import(pathToFileURL(`${KODVIK}/logo/tools/check-wraps.mjs`).href);
const typography = readFileSync(`${KODVIK}/logo/tools/typography.js`, 'utf8');
const VERSION = JSON.parse(readFileSync(resolve(HERE, '../../plugins/start-here/.claude-plugin/plugin.json'), 'utf8')).version;

const font = (f) => readFileSync(`${FONTS}/${f}`).toString('base64');
const SANS = 'Fedra Sans (Latin Georgian Japanese Cyrillic)', MONO = 'Fedra Mono (Latin Georgian Cyrillic)';
const lockup = readFileSync(`${KODVIK}/logo/master/lockup/kodvik-lockup-color.svg`, 'utf8')
  .replace(/<title>[^<]*<\/title>/, '').replace(/ width="[^"]*" height="[^"]*"/, ' style="display:block;height:9mm;width:auto"');

const RED = '#C8102E', INK = '#111111', GREY = '#6B6B6B', LIGHT = '#A1A1A6';
const c = (t) => `<code>${t}</code>`;

// --- content -------------------------------------------------------------------------------------------------------
const STEPS = [
  ['01', 'The note', `${c('/start-here')}, once per project`,
    `Claude asks a few questions and writes two files: ${c('docs/start-here.md')}, the map of main documents and workflow, and ${c('NOTES.md')}, where we stopped and what is next.`],
  ['02', 'The display', 'automatic, every session',
    `When a session opens, after ${c('/clear')} or compaction, you and Claude see the last save point (read live from git), the map, and the Status and Next of ${c('NOTES.md')}, with open items in red.`],
  ['03', 'The save', `${c('/save')}, before you close`,
    `Claude writes down what is still only in the chat, updates ${c('NOTES.md')}, commits, pushes and replies <b>✅&nbsp;Saved</b>. Closing then loses nothing.`],
];

// [built-in feature, what it keeps, what it misses, what start here adds]
const COMPARE = [
  ['CLAUDE.md', 'Standing rules', 'Progress: nobody rewrites it', 'A current Status and Next'],
  ['Auto memory', 'Separate facts', 'One story, inside the project', 'One note, in the project and in git'],
  ['/resume', 'One past conversation', 'A summary across sessions', 'One screen for every session'],
  ['/compact', 'A shorter current chat', 'Anything after the session ends', 'Notes saved to files first'],
  ['git log', 'Every change, exactly', 'Why, and what comes next', 'Live git status, plus the Next'],
];

const IS = [
  ['A habit, made automatic:', 'Claude gets the rules every session.'],
  ['Plain Markdown', 'in your project, versioned in git.'],
  ['Shown to you too,', 'not only to Claude.'],
  ['Shared:', 'whoever opens the project sees the same note.'],
];
const ISNOT = [
  ['Not a transcript:', 'conclusions and next steps only.'],
  ['Not a backup by itself:', 'git and GitHub keep the copies.'],
  ['Not for every folder:', 'it pays off in projects that run for weeks.'],
  ['Not a service:', 'no account, no server, no project code run.'],
];

const GAINS = [
  ['Resume at a glance', 'Open the project and both of you see where things stand.'],
  ['Nothing only in the chat', 'Decisions reach the files at every save point.'],
  ['Easy handover', 'A colleague or another computer starts from the same note.'],
  ['Close without worry', '✅&nbsp;Saved means everything is in files.'],
];

// --- page ----------------------------------------------------------------------------------------------------------
const list = (items) => `<ul>${items.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul>`;
const name = (n) => (n.startsWith('/') || n === 'git log' ? c(n) : n);
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Start here: a Claude Code plugin</title><style>
@font-face { font-family: Fedra; font-weight: 400; src: url(data:font/otf;base64,${font(`${SANS}/FedraSansGeL-Book.otf`)}) format('opentype'); }
@font-face { font-family: Fedra; font-weight: 600; src: url(data:font/otf;base64,${font(`${SANS}/FedraSansGeL-Demi.otf`)}) format('opentype'); }
@font-face { font-family: Fedra; font-weight: 700; src: url(data:font/otf;base64,${font(`${SANS}/FedraSansGeL-Bold.otf`)}) format('opentype'); }
@font-face { font-family: FedraMono; font-weight: 400; src: url(data:font/otf;base64,${font(`${MONO}/FedraMonoGeL-Book.otf`)}) format('opentype'); }
@page { size: 210mm 297mm; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body { font: 400 8.6pt/1.42 Fedra, sans-serif; color: ${INK}; font-synthesis: none; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; height: 297mm; padding: 12mm 15mm 15mm; position: relative; overflow: hidden; display: flex; flex-direction: column; }
b { font-weight: 700; }
code { font: 400 0.92em/1 FedraMono, monospace; white-space: nowrap; }
.top { display: flex; justify-content: space-between; align-items: center; padding-bottom: 4mm; border-bottom: 0.4mm solid ${INK}; }
.meta { color: ${GREY}; font-size: 8pt; text-align: right; }
.kicker { color: ${RED}; font-weight: 600; font-size: 8.5pt; letter-spacing: 0.06em; text-transform: uppercase; margin: 4mm 0 1mm; }
h2 { font-weight: 700; font-size: 24pt; line-height: 1.08; margin: 0 0 3mm; }
p.lead { font-size: 10.5pt; line-height: 1.38; margin: 0 0 4.5mm; max-width: 172mm; }
h4 { font-weight: 700; font-size: 10pt; margin: 0 0 2.5mm; }
h4.sec { color: ${RED}; font-weight: 600; font-size: 8pt; letter-spacing: 0.06em; text-transform: uppercase; margin: 0 0 2.5mm; }
section.block { margin-bottom: 4.6mm; }
.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4mm; }
.step { background: #F4F4F2; border-radius: 3mm; padding: 3.4mm 4mm 3.8mm; }
.step .n { color: ${RED}; font-weight: 600; font-size: 9pt; }
.step h4 { font-size: 12pt; margin: 0.5mm 0 0.5mm; }
.step p.when { color: ${GREY}; margin: 0 0 2mm; }
.step p { margin: 0; }
p.cap { color: ${GREY}; margin: 2.5mm 0 0; }
table { border-collapse: collapse; width: 100%; }
th { text-align: left; font-weight: 600; color: ${GREY}; font-size: 8pt; padding: 0 3mm 1.6mm 0; border-bottom: 0.3mm solid ${INK}; white-space: nowrap; }
td { padding: 1.4mm 3mm 1.4mm 0; border-bottom: 0.25mm solid #E6E6E3; vertical-align: top; white-space: nowrap; }
td.name { font-weight: 700; width: 27mm; }
td.add { font-weight: 600; }
.two { display: grid; grid-template-columns: 1fr 1fr; gap: 8mm; }
ul { margin: 0; padding: 0; list-style: none; }
li { padding-left: 4mm; position: relative; margin-bottom: 1.4mm; }
li::before { content: ''; position: absolute; left: 0; top: 1.55mm; width: 1.4mm; height: 1.4mm; border-radius: 50%; background: ${RED}; }
.not li::before { background: ${LIGHT}; }
.gains { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4mm; }
.gains h4 { font-size: 9.5pt; margin-bottom: 1mm; } .gains p { margin: 0; color: ${GREY}; }
section.block.install { margin-bottom: 0; }
.install { display: grid; grid-template-columns: 1fr 1.35fr; gap: 8mm; align-items: start; }
.install p { margin: 0; }
pre { margin: 0; background: ${INK}; color: #fff; border-radius: 2.5mm; padding: 3.2mm 4mm; font: 400 8.2pt/1.6 FedraMono, monospace; }
pre .dim { color: ${LIGHT}; }
.foot { position: absolute; left: 15mm; right: 15mm; bottom: 8mm; display: flex; justify-content: space-between; font-size: 7.5pt; color: #8A8A87; }
</style></head><body><section class="page">
<div class="top">${lockup}<div class="meta">A plugin for Claude Code<br>Version ${VERSION} ∙ December 2026</div></div>

<div class="kicker">Start here</div>
<h2>Pick up exactly where you stopped</h2>
<p class="lead">Claude starts every session with no memory of the last one: only files survive. Start here keeps where you stopped in the project’s own files, and shows it to you and Claude whenever a session opens.</p>

<section class="block"><h4 class="sec">How it works: three parts</h4>
<div class="steps">${STEPS.map(([n, t, when, body]) => `<div class="step"><div class="n">${n}</div><h4>${t}</h4><p class="when">${when}</p><p>${body}</p></div>`).join('')}</div>
<p class="cap">Like a hospital chart: /start-here designs it, the plugin hands it to every new shift, /save writes the latest entry.</p></section>

<section class="block"><h4 class="sec">Compared with what Claude Code already has</h4>
<table class="short"><tr><th>Built in</th><th>Keeps</th><th>Misses</th><th>Start here adds</th></tr>
${COMPARE.map(([n, k, m, a]) => `<tr><td class="name">${name(n)}</td><td>${k}</td><td>${m}</td><td class="add">${a}</td></tr>`).join('')}</table></section>

<section class="block two"><div><h4 class="sec">What it is</h4>${list(IS)}</div><div class="not"><h4 class="sec">What it is not</h4>${list(ISNOT)}</div></section>

<section class="block"><h4 class="sec">What it achieves</h4>
<div class="gains">${GAINS.map(([t, p]) => `<div><h4>${t}</h4><p>${p}</p></div>`).join('')}</div></section>

<section class="block install"><div><h4 class="sec">Install</h4>
<p>Needs Claude Code and Node.js; Git is recommended. Run the two commands, restart Claude Code, then type ${c('/start-here')} in a long project.</p></div>
<pre><span class="dim"># once per computer, from GitHub (recommended)</span>
claude plugin marketplace add kodvik-ai/Plugins
claude plugin install start-here@kodvik-tools
<span class="dim"># from the zip: add &lt;unpacked folder&gt; instead</span></pre></section>

<div class="foot"><span>Kodvik ∙ Start here ${VERSION}</span><span>Full install guide: README.md ∙ github.com/kodvik-ai/Plugins</span></div>
</section></body></html>`;

if (process.env.ONE_PAGER_HTML) writeFileSync(process.env.ONE_PAGER_HTML, html);
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await page.addScriptTag({ content: typography });   // line-break rules: no lonely word, dates and articles kept together
const problems = await checkPage(page);
if (problems.length) console.log('WARNING:\n  ' + problems.join('\n  '));
const free = await page.evaluate(() => { const p = document.querySelector('.page'), last = [...p.children].filter((e) => !e.matches('.foot')).at(-1);
  return Math.round((p.getBoundingClientRect().bottom - parseFloat(getComputedStyle(p).paddingBottom) - last.getBoundingClientRect().bottom) * 25.4 / 96); });
console.log(`free space at the bottom: ${free} mm`);
await page.pdf({ path: OUT, width: '210mm', height: '297mm', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log('wrote', OUT);
