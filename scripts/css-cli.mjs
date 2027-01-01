#!/usr/bin/env node
// Prints only the styles the named components need:  npx detent-css Button Menu Dialog > src/detent.css
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const { base, components, blocks } = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'css-blocks.json'), 'utf8'));
const want = process.argv.slice(2);
if (!want.length) { console.error(`Name the components you use, for example: npx detent-css Button Menu > src/detent.css\n\n${Object.keys(components).join(' ')}`); process.exit(1); }
const bad = want.filter((n) => !components[n]); if (bad.length) { console.error(`Detent has no ${bad.join(', ')}`); process.exit(1); }
const keep = new Set([...base, ...want.flatMap((n) => components[n])]);
process.stdout.write(`/* Detent styles for ${want.join(', ')}. Made with detent-css: run it again after an update. */\n${blocks.filter((b, i) => keep.has(i)).map((b) => b.css).join('')}`);
