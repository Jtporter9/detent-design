// What a project pays, in gzipped kilobytes, for one component and for everything. React itself is not counted.
import * as esbuild from 'esbuild'; import { gzipSync } from 'node:zlib'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); const kb = (s) => +(gzipSync(s).length / 1024).toFixed(1);
const js = (names) => kb(esbuild.buildSync({ stdin: { contents: `export { ${names} } from './dist/index.js'`, resolveDir: root }, bundle: true, minify: true, write: false, format: 'esm', external: ['react', 'react-dom'], define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'silent' }).outputFiles[0].text);
const css = (...n) => kb(execFileSync(process.execPath, [path.join(root, 'dist/css.mjs'), ...n]));
// the budget: [js, css]. Going over fails the build, so growth is a decision and not an accident.
const BUDGET = { Button: [4, 5], Dialog: [6, 5], Table: [7, 8], Chat: [9, 7], Menu: [32, 5], Select: [40, 6], Combobox: [48, 7], DatePicker: [48, 7] };
let bad = 0; for (const [n, [a, b]] of Object.entries(BUDGET)) { const x = js(n), y = css(n); const over = x > a || y > b; if (over) bad += 1; console.log(`${over ? 'FAIL' : 'ok  '} ${n.padEnd(12)} js ${String(x).padStart(5)} / ${a}   css ${String(y).padStart(4)} / ${b}`); }
const all = Object.keys(await import(`file://${root}/dist/index.js`)).join(', '); const x = js(all), y = kb(fs.readFileSync(path.join(root, 'dist/styles.css'))); const over = x > 130 || y > 22; if (over) bad += 1; console.log(`${over ? 'FAIL' : 'ok  '} everything   js ${String(x).padStart(5)} / 130  css ${String(y).padStart(4)} / 22`);
console.log(bad ? `${bad} over budget` : 'all pass'); process.exit(bad ? 1 : 0);
