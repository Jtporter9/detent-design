// The rules that keep the system tidy: two text sizes, contrast promises, 320px, 200% text, high contrast, frozen list.
const fs = require('fs'); const path = require('path'); const L = require('./lib.js'); const { ratio } = require('../tokens/hues.js');
let pass = 0; let fail = 0; const ok = (n, c, d = '') => { if (c) pass += 1; else { fail += 1; console.log('FAIL', n, JSON.stringify(d).slice(0, 600)); } };
const css = L.read(path.join(L.C, 'bundle.css'));
ok('no 13px or 15px text', !/font-size: 1[35]px/.test(css), css.match(/.{60}font-size: 1[35]px/g));
const readmes = fs.readdirSync(path.join(L.root, 'docs/components')).length; ok('the component list is frozen at 73: a new one needs two real projects asking for it', readmes <= 73, readmes);
// every contrast promise in the token descriptions, in every theme
const V = Object.fromEntries(JSON.parse(L.read(path.join(L.C, '../tokens.json'))).color.tokens.map((t) => [t.name, t.value])); const themes = Object.keys(V.background);
const g = (n, id) => (typeof V[n] === 'string' ? g(V[n].slice(1, -1), id) : V[n][id]); const t = (f, on, min) => on.forEach((b) => themes.forEach((id) => { const r = ratio(g(f, id), g(b, id)); ok(`${f} on ${b}, ${id}`, r >= min, r); }));
const S = ['background', 'card', 'muted']; t('foreground', [...S, 'popover', 'accent', 'secondary'], 4.5); t('foreground-soft', [...S, 'accent'], 4.5); t('muted-foreground', [...S, 'popover'], 4.5); t('inverse-foreground', ['inverse'], 4.5); t('input', [...S, 'accent'], 3); t('ring', S, 3); t('on-primary', ['primary'], 4.5); t('primary-edge', ['background', 'card'], 3); t('primary-ink', [...S, 'primary-soft'], 4.5); t('on-destructive', ['destructive'], 4.5); t('destructive-ink', ['background', 'card', 'destructive-soft'], 4.5); t('success', ['background', 'card', 'success-soft'], 4.5); t('warning', ['background', 'card', 'warning-soft'], 4.5); t('muted', ['background'], 1.2);
for (const h of 'navy cobalt slate teal pine olive ochre clay mulberry crimson graphite'.split(' ')) { t(`hue-${h}-on`, [`hue-${h}`], 4.5); t(`hue-${h}-edge`, S, 3); t(`hue-${h}-ink`, [...S, 'popover', `hue-${h}-soft`], 4.5); } for (let i = 1; i < 7; i += 1) t(`chart-${i}`, ['card'], 3);
(async () => {
  const b = await L.browser.launch();
  for (const n of L.names()) {
    if (n === 'Cover') continue; const errs = [];
    let c = await b.newContext({ viewport: { width: 320, height: 640 } }); let p = await c.newPage(); p.on('pageerror', (e) => errs.push(e.message)); await p.goto('file://' + L.shot(n, 'light')); await p.waitForTimeout(250);
    ok(`${n} fits 320px`, await p.evaluate(() => document.documentElement.scrollWidth) <= 320 && !errs.length, errs);
    await p.setViewportSize({ width: 640, height: 900 }); await p.evaluate(() => { document.documentElement.style.zoom = 2; }); await p.waitForTimeout(150);
    ok(`${n} at 200%`, await p.evaluate(() => document.documentElement.scrollWidth) <= 641, await p.evaluate(() => document.documentElement.scrollWidth)); await c.close();
  }
  if (L.engine === 'chromium') {
    // in high contrast, an on state must look different from an off state
    const c = await b.newContext({ viewport: { width: 880, height: 620 }, forcedColors: 'active' }); const p = await c.newPage();
    const look = (sel) => p.locator(sel).first().evaluate((e) => { const s = getComputedStyle(e); return [s.backgroundColor, s.borderColor, s.outlineStyle, s.outlineColor].join(); });
    for (const [n, on, off] of [['Switch', '.dt-switch[aria-checked=true]', '.dt-switch[aria-checked=false]'], ['Checkbox', '.dt-check[aria-checked=true] .dt-check__cap', '.dt-check[aria-checked=false] .dt-check__cap'], ['RadioGroup', '[aria-checked=true] .dt-radio__cap', '[aria-checked=false] .dt-radio__cap'], ['DatePicker', '.dt-day[data-on]', '.dt-day:not([data-on])'], ['DatePicker', '.dt-slot[aria-checked=true]', '.dt-slot[aria-checked=false]'], ['Table', 'tr[data-selected]', 'tbody tr:not([data-selected])'], ['Menu', '[aria-checked=true] .dt-list__mark svg', null], ['Tabs', '.dt-tabs__cap', null], ['Slider', '.dt-slider__fill', '.dt-slider__rail']]) {
      await p.goto('file://' + L.shot(n, 'light')); await p.waitForTimeout(350); if (off) ok(`high contrast ${n} ${on}`, (await look(on)) !== (await look(off)), [await look(on), await look(off)]); else ok(`high contrast ${n}`, await p.locator(on).count() > 0); await p.screenshot({ path: path.join(L.S, `hc-${n}.png`) });
    }
    await c.close();
  }
  await b.close(); console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
})();
