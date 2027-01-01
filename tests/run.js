// npm test                      every suite in Chromium
// BROWSER=webkit npm run test:only    the same suites in Safari's engine
// node tests/run.js overlays    one suite
const { spawnSync } = require('child_process'); const fs = require('fs'); const path = require('path'); const lib = require('./lib.js');
const only = process.argv.slice(2); const suites = fs.readdirSync(__dirname).filter((f) => /\.test\.js$/.test(f)).filter((f) => !only.length || only.some((o) => f.startsWith(o)));
if (!lib.names().length || !fs.existsSync(path.join(lib.C, 'bundle.js'))) { console.log('FAIL nothing is built: run npm run build'); process.exit(1); }
lib.prepare(); let bad = 0; console.log(`${lib.engine}, React ${lib.react}`);
for (const f of suites) { const t = Date.now(); const r = spawnSync(process.execPath, [path.join(__dirname, f)], { encoding: 'utf8', timeout: 600000, env: process.env }); const text = r.stdout + r.stderr; const fail = r.status !== 0 || /^FAIL/m.test(text) || /(^|\s)[1-9]\d* fail/.test(text) || !/[1-9]\d* pass|all .*pass/.test(text); if (fail) bad += 1; console.log(`${fail ? 'FAIL' : 'ok  '} ${f.replace('.test.js', '').padEnd(14)} ${((Date.now() - t) / 1000).toFixed(0)}s  ${fail ? '\n' + text.slice(-3000) : text.trim().split('\n').filter((l) => /pass/.test(l)).pop()}`); }
console.log(bad ? `${bad} suites failed` : 'every suite passed'); process.exit(bad ? 1 : 0);
