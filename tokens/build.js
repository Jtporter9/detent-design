const fs = require('fs'); const { hues, neutrals, base } = require('./hues.js');
const T = JSON.parse(fs.readFileSync(__dirname + '/tokens.v1.json', 'utf8'));
const PAL = ['cobalt', 'pine', 'mulberry', 'ochre', 'crimson']; const cap = (s) => s[0].toUpperCase() + s.slice(1);
T.color.themes = [{ id: 'light', name: 'Navy light' }, { id: 'dark', name: 'Navy dark' }, ...PAL.flatMap((p) => [{ id: p + '-light', name: cap(p) + ' light' }, { id: p + '-dark', name: cap(p) + ' dark' }])];
const PK = { primary: 'fill', 'primary-foreground': 'on', 'primary-edge': 'edge', 'primary-ink': 'ink', 'primary-soft': 'soft' };
for (const t of T.color.tokens) {
  if (typeof t.value === 'string') continue;
  if (base[t.name]) t.value = { light: base[t.name][0], dark: base[t.name][1] };
  for (const p of PAL) ['light', 'dark'].forEach((m, i) => { t.value[`${p}-${m}`] = PK[t.name] ? hues[p][PK[t.name]][i] : neutrals[p][t.name] ? neutrals[p][t.name][i] : t.value[m]; });
}
const all = (l, d) => Object.fromEntries(T.color.themes.map((t) => [t.id, t.id.endsWith('dark') ? d : l]));
const at = T.color.tokens.findIndex((t) => t.name === 'primary-soft') + 1;
T.color.tokens.push({ name: 'scrim', value: all('#1b1a1780', '#070706a6'), usage: 'Behind a Dialog or Sheet, over the page. Nothing else.' });
const CH = [['#315d9d', '#5c8ad0', 'blue'], ['#b57f28', '#c08a3a', 'ochre'], ['#1f8f7a', '#259a83', 'teal'], ['#b0553a', '#c4664a', 'clay'], ['#7d5a9c', '#9a78bd', 'violet'], ['#7a8a35', '#84943f', 'olive']];
CH.forEach(([l, d, n], i) => T.color.tokens.push({ name: `chart-${i + 1}`, value: all(l, d), usage: `Chart series ${i + 1} (${n}). Use the six in order, for marks only, never for text. A single series uses \`primary-ink\` instead.` }));
const U = { '': (n) => `Accent ${n}: the fill. Set \`data-accent="${n}"\` and it becomes \`primary\`. Also fills an Avatar.`, '-on': (n) => `Text and icons on \`hue-${n}\`.`, '-edge': (n) => `Outline and pressed edge of a \`hue-${n}\` key. Holds 3:1 on \`background\`, \`card\` and \`muted\`.`, '-ink': (n) => `${cap(n)} as text or a small mark, on \`background\`, \`card\`, \`popover\`, \`muted\` and \`hue-${n}-soft\`.`, '-soft': (n) => `Tint behind \`hue-${n}-ink\`: tags.` };
const F = { '': 'fill', '-on': 'on', '-edge': 'edge', '-ink': 'ink', '-soft': 'soft' };
for (const [n, v] of Object.entries(hues)) for (const s of Object.keys(F)) T.color.tokens.push({ name: `hue-${n}${s}`, value: all(...v[F[s]]), usage: U[s](n) });
const say = (n, u) => { T.color.tokens.find((t) => t.name === n).usage = u; };
say('border', 'Decorative hairlines only: card outlines, dividers. Near-black at 17% in light themes, near-white at 15% in dark ones.');
say('muted', 'Tracks: the Tabs track, the Switch track when off, the Progress rail, neutral badges. At least 1.2:1 from `background`, so a grey block never melts into the page.');
say('card', 'Cards, the selected tab, fields. Almost the same as `background` in light themes, so a card always keeps its `border` outline.');
say('input', 'The boundary of anything you can operate: field and button outlines, unchecked boxes. Holds 3:1 on `background`, `card`, `muted` and `accent`.');
say('primary', 'The one brand hue: primary button face, checked boxes, the switch when on, completed steps. Set by the theme, or by `data-accent` on any element. Swap this per client.');
for (const t of T.shadow.tokens) for (const p of PAL) { t.value[p + '-light'] = t.value.light; t.value[p + '-dark'] = t.value.dark; }
delete T.travel;
T.press = { note: 'How small a control gets while it is held. It springs back on `--dt-spring-pop`.', tokens: [
  { name: 'press-scale', value: '0.97', usage: 'Buttons, tabs, dock keys, option cards.' },
  { name: 'press-scale-sm', value: '0.92', usage: 'Small controls: checkbox, radio, switch thumb, slider thumb, step marks, colour swatches.' }] };
T.color.tokens = T.color.tokens.filter((t) => t.name !== 'edge');
T.shadow.tokens = T.shadow.tokens.filter((t) => t.name !== 'shadow-well');
T.shadow.note = 'Controls are flat. These two are all the shadow the system has.';
for (const t of T.color.tokens) t.usage = t.usage.replace('Outline and pressed edge of a `primary` key.', 'Outline of a filled control: checkbox, radio, switch, progress.').replace('Outline and pressed edge of a destructive key.', 'A deeper destructive, for an outline beside a `destructive` fill.').replace(/Outline and pressed edge of a `(hue-\w+)` key\./, 'Outline of a control filled with `$1`.').replace('Cards, the raised cap inside Tabs, field wells.', 'Cards, the selected tab, fields.').replace('Sunk wells: the Tabs track', 'Tracks: the Tabs track').replace('field edges, key outlines, unchecked boxes', 'field and button outlines, unchecked boxes').replace('other neutral keys', 'other neutral controls');
for (const f of ['spacing', 'radius']) for (const t of T[f].tokens) t.usage = t.usage.replace('Tabs well', 'Tabs track');
fs.writeFileSync(__dirname + '/../artifact/project/tokens.json', JSON.stringify(T, null, 2));
// ---- tokens.css, laid out as the page compiles it
for (const f of ['spacing', 'radius']) for (const t of T[f].tokens) t.usage = t.usage.replace('Tabs well', 'Tabs track').replace('the dock (14 plus 4 padding)', 'the dock');
const css = (v) => v.replace(/^\{(.+)\}$/, 'var(--$1)'); const ids = T.color.themes.map((t) => t.id);
const line = (t, id, note) => `  --${t.name}: ${css(typeof t.value === 'string' ? t.value : t.value[id])};${note ? ` /* ${t.usage} */` : ''}`;
const old = fs.readFileSync(__dirname + '/tokens.base.css', 'utf8');
const themed = [...T.color.tokens, ...T.shadow.tokens];
let out = '/* Detent — generated from tokens.json */\n' + ids.map((id, i) => `${i ? '' : ':root, '}[data-theme="${id}"] {\n${themed.map((t) => line(t, id, !i)).join('\n')}\n}`).join('\n') + '\n';
let rest = old.slice(old.indexOf(':root {')).replace(/Tabs well/g, 'Tabs track');
rest = rest.replace(/  --travel-sm[\s\S]*?  --control-sm/, T.press.tokens.map((t) => line(t, 0, true)).join('\n') + '\n  --control-sm');
out += rest; fs.writeFileSync(__dirname + '/../artifact/project/tokens.css', out);
// ---- api/tokens.md: same page, new columns and rows
let md = fs.readFileSync(__dirname + '/tokens.v1.md', 'utf8'); const by = Object.fromEntries(T.color.tokens.map((t) => [t.name, t]));
const res = (t, id) => { const v = typeof t.value === 'string' ? t.value : t.value[id]; const m = /^\{(.+)\}$/.exec(v); return m ? res(by[m[1]], id) : v; };
const row = (t) => `| \`--${t.name}\` | ${ids.map((id) => res(t, id)).join(' | ')} | ${t.usage} |`;
md = md.replace(/^\| `--edge`.*\n/gm, '');
md = md.split('| token | light | dark | usage |\n| --- | --- | --- | --- |').join(`| token | ${ids.join(' | ')} | usage |\n|${' --- |'.repeat(ids.length + 2)}`);
md = md.replace(/^\| `--([\w-]+)` \| #[0-9a-f]+ \| #[0-9a-f]+ \| .*$/gm, (m, n) => row(by[n]));
const added = T.color.tokens.filter((t) => t.name === 'scrim' || t.name.startsWith('chart-') || t.name.startsWith('hue-'));
md = md.replace(/(\| `--secondary-foreground`.*\n)/, (m) => m + added.map(row).join('\n') + '\n').replace('Palette ramps and brand — 27 tokens', `Palette ramps and brand — ${27 + added.length} tokens`).replace('### Tokens (27)', `### Tokens (${27 + added.length})`).replace('Travel — 3 tokens', 'Travel — 4 tokens').replace(/dark: /g, 'every dark theme: ');
md = md.replace(/^\| `--(edge|shadow-well)`.*\n/gm, '').replace(/## Travel[\s\S]*?(?=## Control)/, `## Press\n\n${T.press.note}\n\n### Use\n\n\`\`\`css\ntransform: scale(var(--press-scale));\n\`\`\`\n\n### Tokens (2)\n\n| token | value | usage |\n| --- | --- | --- |\n${T.press.tokens.map((t) => `| \`--${t.name}\` | ${t.value} | ${t.usage} |`).join('\n')}\n\n`).replace('Travel — 4 tokens', 'Press — 2 tokens').replace('Shadow — 3 tokens', 'Shadow — 2 tokens').replace('Palette ramps and brand — 84', 'Palette ramps and brand — 83').replace('### Tokens (84)', '### Tokens (83)').replace(/Depth comes from the hard edge[^\n]*/, T.shadow.note).replace(/--shadow-well: inset[^;]*/, '--shadow-sm: 0 1px 2px #1b1a170f').replace('var(--shadow-well)', 'var(--shadow-sm)');
md = md.replace(/Tabs well/g, 'Tabs track');
{ const at = md.indexOf('## Shadow'); md = md.slice(0, at) + md.slice(at).replace('### Tokens (3)', '### Tokens (2)'); }
fs.mkdirSync(__dirname + '/../artifact/project/api', { recursive: true }); fs.writeFileSync(__dirname + '/../artifact/project/api/tokens.md', md);
console.log(T.color.tokens.length, 'colors', ids.length, 'themes', Buffer.byteLength(JSON.stringify(T)), 'bytes');
module.exports = T;
