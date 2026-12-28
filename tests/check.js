// Automated integrity & CSP audit check for STAR DIRECTOR
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
let errors = 0;

function fail(msg) {
  console.error('✗', msg);
  errors++;
}

// 1. Syntax-check every JS file in server/ and public/js/
function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.name.endsWith('.js')) out.push(full);
  }
  return out;
}

const jsPaths = [
  ...walkJs(path.join(root, 'server')),
  ...walkJs(path.join(root, 'public', 'js'))
];

for (const file of jsPaths) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    fail(`Syntax error in ${path.relative(root, file)}: ${err.stderr?.toString() || err.message}`);
  }
}
console.log(`✓ Checked syntax of ${jsPaths.length} JavaScript files`);

// 2. HTML DOM integrity, duplicate IDs, inline handlers (CSP), nav targets
const html = fs.readFileSync(path.join(root, 'public', 'index.html'), 'utf8');
const allFrontJs = walkJs(path.join(root, 'public', 'js'))
  .map((f) => fs.readFileSync(f, 'utf8'))
  .join('\n');

const htmlIds = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
const idCounts = {};
htmlIds.forEach((id) => { idCounts[id] = (idCounts[id] || 0) + 1; });
Object.entries(idCounts).forEach(([id, c]) => {
  if (c > 1) fail(`Duplicate HTML id="${id}" (${c} occurrences)`);
});

const inlineHtml = [...html.matchAll(/\bon[a-z]+\s*=/gi)].map((m) => m[0]);
if (inlineHtml.length) fail(`CSP violation: inline event handlers in index.html: ${inlineHtml.join(', ')}`);

const inlineJs = [...allFrontJs.matchAll(/\son[a-z]+\s*=/gi)].map((m) => m[0]);
if (inlineJs.length) fail(`CSP violation: inline event handlers in JS templates: ${inlineJs.join(', ')}`);

const idSet = new Set(htmlIds);
for (const m of allFrontJs.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
  const id = m[1];
  if (!idSet.has(id) && !allFrontJs.includes(`id="${id}"`)) {
    fail(`Missing DOM target for getElementById('${id}')`);
  }
}

const navs = [...new Set([...html.matchAll(/data-nav="([^"]+)"/g)].map((m) => m[1]))];
const sections = new Set([...html.matchAll(/id="view-([^"]+)"/g)].map((m) => m[1]));
for (const n of navs) {
  if (!sections.has(n)) fail(`Broken data-nav="${n}" (no #view-${n} section)`);
}

const defs = new Set([...allFrontJs.matchAll(/SD\.([a-zA-Z0-9_]+)\s*=/g)].map((m) => m[1]));
const calls = new Set([...allFrontJs.matchAll(/SD\.([a-zA-Z0-9_]+)\s*\(/g)].map((m) => m[1]));
for (const c of calls) {
  if (!defs.has(c)) fail(`Undefined SD.${c}() call`);
}

if (errors > 0) {
  console.error(`\nIntegrity check failed with ${errors} issue(s).`);
  process.exit(1);
}
console.log('✓ HTML IDs, CSP inline-handler audit, nav links, and SD.* references all clean!');
