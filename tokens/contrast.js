const P = require('./palette.js');
const hex = (h) => { h = h.replace('#', ''); const a = h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1; return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), a]; };
const over = (fg, bg) => { const [r, g, b, a] = hex(fg), [R, G, B] = hex(bg); return [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a)]; };
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
const ratio = (fg, bg) => { const a = lum(over(fg, bg)), b = lum(over(bg, '#000000')); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); };
// [fg, bg, min, what]
const pairs = [
  ['foreground', 'background', 4.5, 'body text'], ['foreground', 'card', 4.5, 'text on card'], ['foreground', 'muted', 4.5, 'text on muted'], ['foreground', 'accent', 4.5, 'text on hover surface'], ['foreground', 'popover', 4.5, 'text on popover'], ['foreground', 'secondary', 4.5, 'secondary button label'],
  ['foreground-soft', 'background', 4.5, 'secondary text'], ['foreground-soft', 'card', 4.5, 'secondary text on card'], ['foreground-soft', 'muted', 4.5, 'secondary text on muted'], ['foreground-soft', 'accent', 4.5, 'secondary text on hover'],
  ['muted-foreground', 'background', 4.5, 'meta text'], ['muted-foreground', 'card', 4.5, 'meta on card'], ['muted-foreground', 'muted', 4.5, 'meta on muted'], ['muted-foreground', 'popover', 4.5, 'meta on popover'],
  ['inverse-foreground', 'inverse', 4.5, 'toast text'],
  ['input', 'background', 3, 'control border on page'], ['input', 'card', 3, 'control border on card'], ['input', 'muted', 3, 'control border on muted'],
  ['edge', 'background', 3, 'neutral edge on page (light: also the boundary)'], ['edge', 'card', 3, 'neutral edge on card'],
  ['ring', 'background', 3, 'focus ring on page'], ['ring', 'card', 3, 'focus ring on card'], ['ring', 'muted', 3, 'focus ring on muted'], ['ring', 'inverse-foreground', 3, 'ring vs toast text colour (n/a)'],
  ['primary-foreground', 'primary', 4.5, 'primary button label'], ['primary-edge', 'background', 3, 'primary edge on page'], ['primary-edge', 'card', 3, 'primary edge on card'],
  ['primary-ink', 'background', 4.5, 'accent text on page'], ['primary-ink', 'card', 4.5, 'accent text on card'], ['primary-ink', 'primary-soft', 4.5, 'accent text on tint'], ['primary-ink', 'muted', 4.5, 'accent text on muted'],
  ['destructive-foreground', 'destructive', 4.5, 'destructive button label'], ['destructive', 'background', 3, 'destructive fill vs page'], ['destructive', 'card', 3, 'destructive fill vs card'],
  ['destructive-ink', 'background', 4.5, 'error text on page'], ['destructive-ink', 'card', 4.5, 'error text on card'], ['destructive-ink', 'destructive-soft', 4.5, 'error text on tint'],
  ['success', 'background', 4.5, 'success text on page'], ['success', 'card', 4.5, 'success text on card'], ['success', 'success-soft', 4.5, 'success text on tint'],
  ['warning', 'background', 4.5, 'warning text on page'], ['warning', 'card', 4.5, 'warning text on card'], ['warning', 'warning-soft', 4.5, 'warning text on tint'],
];
let bad = 0;
for (const t of [0, 1]) {
  console.log(t ? '\nDARK' : 'LIGHT');
  for (const [f, b, min, what] of pairs) {
    const r = ratio(P[f][t], P[b][t]); const ok = r >= min; if (!ok) bad++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.toFixed(2).padStart(5)} >= ${min}  ${f} on ${b}  (${what})`);
  }
}
// status colours differ in lightness between success and destructive-ink?
for (const t of [0,1]) console.log('success vs destructive-ink', t?'dark':'light', ratio(P.success[t], P['destructive-ink'][t]).toFixed(2));
console.log(bad ? `\n${bad} FAILING PAIRS` : '\nALL PAIRS PASS'); process.exit(bad ? 1 : 0);
