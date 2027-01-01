// Renders previews the way the design system page does, in any engine and either React.
//   BROWSER=chromium|firefox|webkit   REACT=18|19
const fs = require('fs'); const path = require('path'); const pw = require('playwright');
const root = path.join(__dirname, '..'); const C = path.join(root, 'artifact/project/components'); const S = path.join(__dirname, '.cache');
const engine = process.env.BROWSER || 'chromium'; const react = process.env.REACT || '18'; const file = (p) => 'file://' + p;
fs.mkdirSync(S, { recursive: true }); fs.mkdirSync('/tmp/ft', { recursive: true });
const read = (p) => fs.readFileSync(p, 'utf8');
const scripts = (mode) => (react === '19' ? [path.join(S, `react19.${mode}.js`)] : [path.join(root, `node_modules/react/umd/react.${mode}.js`), path.join(root, `node_modules/react-dom/umd/react-dom.${mode}.js`)]).map((p) => `<script src="${file(p)}"></script>`).join('');
const fonts = [400, 500, 600].map((w) => `@font-face{font-family:"Geist";font-weight:${w};src:url("${file(path.join(root, `node_modules/@fontsource/geist-sans/files/geist-sans-latin-${w}-normal.woff2`))}") format("woff2")}`).join('\n');
const names = () => fs.readdirSync(C).filter((d) => fs.existsSync(path.join(C, d, 'preview.html'))).sort();
const frame = (name, theme, mode = 'production.min') => {
  const src = read(path.join(C, name, 'preview.html')); const head = /<head>([\s\S]*?)<\/head>/.exec(src)[1].replace(/<link[^>]*>/g, ''); const body = /<body>([\s\S]*)<\/body>/.exec(src)[1];
  return `<!doctype html><html lang="en" data-theme="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${fonts}${read(path.join(C, '../tokens.css'))}${read(path.join(C, 'bundle.css'))}</style>${head}${scripts(mode)}<script src="${file(path.join(C, 'bundle.js'))}"></script></head><body>${body}</body></html>`;
};
const shot = (n, theme) => path.join(S, `_${n}-${theme}.html`);
function prepare() {
  if (react === '19') { const es = require('esbuild'); for (const [mode, env] of [['production.min', 'production'], ['development', 'development']]) es.buildSync({ stdin: { contents: "window.React=require('react');window.ReactDOM=Object.assign({},require('react-dom'),require('react-dom/client'));", resolveDir: path.join(__dirname, 'react19') }, bundle: true, minify: env === 'production', define: { 'process.env.NODE_ENV': JSON.stringify(env) }, outfile: path.join(S, `react19.${mode}.js`) }); }
  for (const n of names()) for (const t of ['light', 'dark']) fs.writeFileSync(shot(n, t), frame(n, t));
}
// Firefox has no mobile emulation: it ignores isMobile rather than failing
const browser = { launch: async (o) => { const b = await pw[engine].launch(o); if (engine !== 'firefox') return b; const nc = b.newContext.bind(b); b.newContext = ({ isMobile, ...rest } = {}) => nc(rest); return b; } };
const toDev = (html) => html.replace(/production\.min/g, 'development');
const withDemo = (html, script) => (script ? html.replace(/function Demo\(\) \{[\s\S]*?\nReactDOM/, () => script + '\nReactDOM') : html);
module.exports = { root, C, S, engine, react, names, frame, shot, prepare, browser, toDev, withDemo, read };
if (require.main === module) { prepare(); console.log('prepared', names().length, 'previews, React', react); }
