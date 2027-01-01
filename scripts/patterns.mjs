// Builds the four patterns into one page you can open: patterns-site/index.html
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import * as esbuild from 'esbuild';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); const at = (...p) => path.join(root, ...p); const read = (...p) => fs.readFileSync(at(...p), 'utf8');
const r = await esbuild.build({ entryPoints: [at('patterns/gallery.tsx')], bundle: true, minify: true, write: false, format: 'iife', target: 'es2022', jsx: 'automatic', charset: 'utf8', legalComments: 'none', define: { 'process.env.NODE_ENV': '"production"' }, alias: { '@pixelpeaklabs/detent': at('dist/index.js') } });
const fonts = [400, 500, 600].map((w) => `@font-face{font-family:Geist;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(at(`node_modules/@fontsource/geist-sans/files/geist-sans-latin-${w}-normal.woff2`)).toString('base64')}) format("woff2")}`).join('');
const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
fs.mkdirSync(at('patterns-site'), { recursive: true });
fs.writeFileSync(at('patterns-site/index.html'), `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Detent patterns</title><style>${fonts}${read('dist/tokens.css')}${read('dist/styles.css')}${read('patterns/patterns.css')}${read('patterns/gallery.css')}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log('patterns-site/index.html', (fs.statSync(at('patterns-site/index.html')).size / 1024).toFixed(0), 'KB');
