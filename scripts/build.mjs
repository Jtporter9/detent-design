// Builds two things from one source: dist/ (the npm package) and artifact/project/ (the claude.ai design system).
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); const at = (...p) => path.join(root, ...p);
const require = createRequire(import.meta.url); const read = (...p) => fs.readFileSync(at(...p), 'utf8');
const write = (p, s) => { fs.mkdirSync(path.dirname(at(p)), { recursive: true }); fs.writeFileSync(at(p), s); };
const pkg = JSON.parse(read('package.json'));
fs.rmSync(at('dist'), { recursive: true, force: true }); fs.rmSync(at('artifact'), { recursive: true, force: true }); fs.mkdirSync(at('artifact/project/components'), { recursive: true });

// 1. tokens
require(at('tokens/build.js')); const { hues } = require(at('tokens/hues.js')); const springs = require(at('tokens/springs.js'));
for (const f of ['tokens.json', 'tokens.css']) write(`dist/${f}`, read('artifact/project', f));

// 2. styles
const ORDER = ['core', 'layers', 'overlays', 'inputs', 'data', 'charts', 'micro', 'app', 'blocks', 'reduced', 'contrast'];
const springCss = Object.entries(springs).map(([k, s]) => `  /* ${k}: stiffness ${s.stiffness}, damping ${s.damping}, mass ${s.mass} */\n  --dt-spring-${k}: ${s.easing};\n  --dt-spring-${k}-dur: ${s.dur}ms;`).join('\n');
const accentCss = Object.keys(hues).map((n) => `[data-accent="${n}"] { --primary: var(--hue-${n}); --primary-foreground: var(--hue-${n}-on); --on-primary: var(--hue-${n}-on); --primary-edge: var(--hue-${n}-edge); --primary-ink: var(--hue-${n}-ink); --primary-soft: var(--hue-${n}-soft); }`).join('\n');
const sheets = ORDER.map((n) => read('src/styles', `${n}.css`).replace('/*SPRINGS*/', () => springCss).replace('/*ACCENTS*/', () => accentCss));
const css = sheets.join('\n'); if (/<\/style/i.test(css)) throw new Error('css contains </style');
const min = (s) => esbuild.transformSync(s, { loader: 'css', minify: true, target: ['chrome111', 'safari16.4', 'firefox113'] }).code;
write('artifact/project/components/bundle.css', css); write('dist/styles.css', min(css));

// 3. modules, one file each, so bundlers keep only what a project imports
const mods = fs.readdirSync(at('src')).filter((f) => f.endsWith('.js') && f !== 'global.js');
for (const f of mods) write(`dist/${f}`, `'use client';\n${read('src', f)}`);
write('dist/index.d.ts', read('types/index.d.ts').replace(/\ndeclare global \{[\s\S]*$/, '\n')); write('artifact/project/components/index.d.ts', read('types/index.d.ts'));

// 4. which style blocks each component needs: read from the class names it can render
const blocks = sheets.flatMap((s, i) => s.split(/(?=^\/\* -{6,} )/m).map((text) => ({ sheet: ORDER[i], text, name: (/^\/\* -{6,} (.+?)(?: -{6,})? ?\*?\/?$/m.exec(text) || [, ORDER[i]])[1].slice(0, 40), stems: new Set([...text.matchAll(/\.(dt-[a-z]+)/g)].map((m) => m[1])) })));
const BASE = new Set(['motion', 'base', 'anchored layers']); const always = (b) => b.sheet === 'layers' || b.sheet === 'reduced' || b.sheet === 'contrast' || (b.sheet === 'core' && (BASE.has(b.name) || b.name.startsWith('reduced motion') || b.name === 'core'));
const entry = await import(`file://${at('src/index.js')}`); const names = Object.keys(entry).filter((k) => /^[A-Z]/.test(k)).sort(); const map = {};
for (const n of names) {
  const r = esbuild.buildSync({ stdin: { contents: `export { ${n} } from './src/index.js'`, resolveDir: root }, bundle: true, write: false, format: 'esm', packages: 'external', treeShaking: true });
  const stems = new Set([...r.outputFiles[0].text.matchAll(/dt-[a-z]+/g)].map((m) => m[0]));
  map[n] = blocks.map((b, i) => (!always(b) && [...b.stems].some((s) => stems.has(s) && !['dt-sr', 'dt-icon', 'dt-btn'].includes(s)) || (stems.has('dt-btn') && b.name === 'Button') ? i : -1)).filter((i) => i >= 0);
}
write('dist/css-blocks.json', JSON.stringify({ base: blocks.map((b, i) => (always(b) ? i : -1)).filter((i) => i >= 0), components: map, blocks: blocks.map((b) => ({ name: b.name, css: min(b.text) })) }));
write('dist/css.mjs', read('scripts/css-cli.mjs')); fs.chmodSync(at('dist/css.mjs'), 0o755);

// 5. the claude.ai bundle: one script, React from the page
const shim = { name: 'page-react', setup(b) { const g = { react: 'window.React', 'react-dom': 'window.ReactDOM' }; b.onResolve({ filter: /^react(-dom)?$/ }, (a) => ({ path: a.path, namespace: 'page' })); b.onLoad({ filter: /.*/, namespace: 'page' }, (a) => ({ contents: `module.exports = ${g[a.path]}` })); } };
const out = await esbuild.build({ entryPoints: [at('src/global.js')], bundle: true, write: false, format: 'iife', target: 'es2020', charset: 'utf8', legalComments: 'none', minifySyntax: true, minifyWhitespace: true, define: { 'process.env.NODE_ENV': '"production"' }, plugins: [shim] });
const readmes = fs.readdirSync(at('docs/components')).map((f) => f.replace('.md', '')).sort();
const js = `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'Detent', components: readmes.filter((n) => entry[n]).map((name) => ({ name })) })} */\n/* Detent ${pkg.version}. MIT License, Copyright Pixel Peak Labs LLC. Contains React Aria and React Stately, Copyright Adobe, Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0 */\n${out.outputFiles[0].text}`;
if (/<\/script|<!--/i.test(js)) throw new Error('bundle contains a forbidden sequence');
write('artifact/project/components/bundle.js', js);

// 6. guidance and previews
for (const n of readmes) write(`artifact/project/components/${n}/README.md`, read('docs/components', `${n}.md`));
write('artifact/project/README.md', read('docs/guide.md')); write('artifact/project/design-system.json', read('docs/design-system.json'));
require(at('previews/build.js')); write('artifact/project/components/Cover/preview.html', read('previews/Cover.html'));
console.log(`detent ${pkg.version}: ${names.length} exports, ${blocks.length} style blocks, bundle ${(js.length / 1024).toFixed(0)} KB`);
