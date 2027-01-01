// Solves every accent, status colour and tinted palette against the contrast floors. Low chroma on purpose: calm, professional hues.
const base = require('./palette.js');
const cl = (v) => Math.min(1, Math.max(0, v));
const toLin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), toG = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const lab2lin = (L, a, b) => { const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3; return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]; };
const hexToLab = (h) => { const [r, g, b] = rgb(h).map(toLin); const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b); return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]; };
const enc = (lin) => '#' + lin.map((v) => Math.round(toG(cl(v)) * 255).toString(16).padStart(2, '0')).join('');
const lch = (L, C, H) => { const t = (H * Math.PI) / 180; for (let c = C; ; c -= 0.002) { const lin = lab2lin(L, c * Math.cos(t), c * Math.sin(t)); if (c <= 0 || lin.every((v) => v >= -0.0005 && v <= 1.0005)) return enc(lin); } };
const lum = (h) => { const [r, g, b] = rgb(h).map(toLin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const x = lum(a.slice(0, 7)), y = lum(b.slice(0, 7)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const mix = (a, b, p) => { const A = hexToLab(a), B = hexToLab(b); return enc(lab2lin(...A.map((v, i) => v * (1 - p) + B[i] * p))); };
const DARK = '#1b1a17', PALE = '#fffdf9';
// name: hue angle, [light fill L, C], [dark fill L, C]
const HUES = {
  navy: [256, [0.36, 0.07], [0.5, 0.075]], cobalt: [258, [0.48, 0.115], [0.54, 0.115]], slate: [245, [0.47, 0.032], [0.53, 0.034]],
  teal: [196, [0.45, 0.058], [0.52, 0.062]], pine: [162, [0.4, 0.055], [0.51, 0.065]], olive: [116, [0.46, 0.06], [0.53, 0.062]],
  ochre: [78, [0.73, 0.1], [0.76, 0.095]], clay: [42, [0.5, 0.085], [0.54, 0.088]], mulberry: [352, [0.42, 0.085], [0.51, 0.09]], crimson: [21, [0.46, 0.155], [0.54, 0.15]], graphite: [85, [0.36, 0.008], [0.86, 0.01]],
};
const STATUS = { destructive: [26, [0.49, 0.135], [0.54, 0.14]], success: [176, [0.44, 0.065], [0.55, 0.07]], warning: [62, [0.48, 0.09], [0.6, 0.09]] };
const DEFAULT = 'navy';
const TINT = { cobalt: [255, 0.9], pine: [150, 0.9], mulberry: [350, 0.8], ochre: [78, 1.3], crimson: [20, 0.9] };
const NEUTRAL = ['background', 'card', 'popover', 'muted', 'accent', 'secondary', 'inverse', 'foreground', 'foreground-soft', 'muted-foreground', 'inverse-foreground', 'input', 'edge', 'ring', 'primary-foreground'];
const tint = (hex, [H, k]) => { const [L, a, b] = hexToLab(hex); return lch(L, Math.max(Math.hypot(a, b), 0.004) * k, H); };
const neutrals = {}; // palette -> name -> [light, dark]
for (const [p, t] of Object.entries(TINT)) { neutrals[p] = {}; for (const n of NEUTRAL) neutrals[p][n] = base[n].map((h) => tint(h, t)); 
  // the tint moves luminance a little: walk each role until it holds what its description promises
  const n = neutrals[p]; const walk = (k, m, on, floor) => { let guard = 0; while (!on.every((g) => ratio(n[k][m], n[g][m]) >= floor) && guard++ < 60) { const [L] = hexToLab(n[k][m]); const [, a, b] = hexToLab(n[k][m]); n[k][m] = enc(lab2lin(L + (m ? 0.004 : -0.004), a, b)); } };
  for (const m of [0, 1]) { walk('muted', m, ['background'], m ? 1.25 : 1.2); walk('foreground-soft', m, ['background', 'card', 'muted', 'accent'], 4.5); walk('muted-foreground', m, ['background', 'card', 'popover', 'muted'], 4.5); walk('input', m, ['background', 'card', 'popover', 'muted', 'accent'], 3); }
  neutrals[p].border = ['#1b1a17', '#efece6'].map((x, i) => tint(x, t) + ['2b', '26'][i]); }
const grounds = (m) => [base, ...Object.values(neutrals)].flatMap((n) => ['background', 'card', 'popover', 'muted'].map((g) => n[g][m]));
const solve = ([H, ...modes]) => {
  const out = { fill: [], on: [], edge: [], ink: [], soft: [] };
  modes.forEach(([L, C], m) => {
    let fill, on, l = L;
    for (;;) { fill = lch(l, C, H); on = ratio(DARK, fill) >= ratio(PALE, fill) ? DARK : PALE; if (Math.min(ratio(on, fill), ratio(on, mix(fill, on, 0.09))) >= 4.6) break; l += on === DARK ? 0.005 : -0.005; }
    const soft = m ? lch(0.29, Math.min(C * 0.45, 0.06), H) : lch(0.945, Math.min(C * 0.3, 0.045), H);
    let e = m ? (on === DARK ? l - 0.2 : l + 0.06) : l - 0.15, edge; const surf = grounds(m);
    for (;;) { edge = lch(e, C * 0.85, H); if (surf.every((g) => ratio(edge, g) >= 3.05)) break; e += m ? 0.005 : -0.005; }
    let i = m ? Math.max(l, 0.72) : Math.min(l, 0.56), ink;
    for (;;) { ink = lch(i, m ? C * 0.8 : C, H); if ([...surf, soft].every((g) => ratio(ink, g) >= 4.6)) break; i += m ? 0.005 : -0.005; }
    out.fill.push(fill); out.on.push(on); out.edge.push(edge); out.ink.push(ink); out.soft.push(soft);
  });
  return out;
};
// A hue that still passes on every surface keeps the value people already ship. Only a miss is solved again.
const PREV = require('./hues.prev.json'); const moved = [];
const settle = (name, v) => { const s = solve(v), old = PREV[name]; if (!old) return s; // new since 0.9
  const out = { ...s, ...JSON.parse(JSON.stringify(old)) };
  [0, 1].forEach((m) => { const surf = grounds(m);
    if (out.ink && ![...surf, out.soft[m]].every((g) => ratio(out.ink[m], g) >= 4.5)) { moved.push([name, 'ink', m, out.ink[m], s.ink[m]]); out.ink[m] = s.ink[m]; }
    if (old.edge && !surf.every((g) => ratio(out.edge[m], g) >= 3)) { moved.push([name, 'edge', m, out.edge[m], s.edge[m]]); out.edge[m] = s.edge[m]; } });
  return out; };
const hues = Object.fromEntries(Object.entries(HUES).map(([n, v]) => [n, settle(n, v)]));
const PK = { primary: 'fill', 'primary-foreground': 'on', 'primary-edge': 'edge', 'primary-ink': 'ink', 'primary-soft': 'soft' };
for (const [k, r] of Object.entries(PK)) base[k] = hues[DEFAULT][r];
{ const d = settle('destructive', STATUS.destructive); Object.assign(base, { destructive: d.fill, 'destructive-foreground': d.on, 'destructive-edge': d.edge, 'destructive-ink': d.ink, 'destructive-soft': d.soft });
  for (const k of ['success', 'warning']) { const v = settle(k, STATUS[k]); base[k] = v.ink; base[k + '-soft'] = v.soft; } }
module.exports = { moved, hues, neutrals, ratio, mix, base };
if (require.main === module) {
  for (const [n, h] of Object.entries(hues)) console.log(n.padEnd(10), JSON.stringify(h), 'edge/fill', ratio(h.edge[0], h.fill[0]).toFixed(1), ratio(h.edge[1], h.fill[1]).toFixed(1));
}
