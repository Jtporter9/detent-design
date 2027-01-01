import * as React from 'react';
import { useState, useRef, useEffect } from 'react';
import { useIso, cx, clamp, SlidingNumber } from './core.js';
import { IconSwap } from './micro.js';

const h = React.createElement;
// ====================================================================================
// Charts and scroll motion
// ====================================================================================

// 'wait' until the element is in view, then 'in' for good. Undefined on the server, so content shows without script.
export function useArrival(ref, { amount = 0.2, once = true } = {}) {
  const [state, setState] = useState(undefined);
  useIso(() => {
    const el = ref.current; if (!el || !window.IntersectionObserver) return undefined;
    setState('wait');
    const io = new window.IntersectionObserver((list) => {
      const e = list[list.length - 1]; const seen = e.isIntersecting && (e.intersectionRatio >= amount || e.intersectionRect.height >= window.innerHeight * 0.4);
      if (seen) { setState('in'); if (once) io.disconnect(); } else if (!once && !e.isIntersecting) setState('wait');
    }, { threshold: [0, amount, 0.5, 1].filter((v, i, a) => a.indexOf(v) === i) });
    io.observe(el); return () => io.disconnect();
  }, [amount, once]);
  return state;
}
function useWidth(ref) {
  const [w, setW] = useState(0);
  useIso(() => {
    const el = ref.current; if (!el) return undefined; const m = () => setW(Math.floor(el.clientWidth)); m();
    if (!window.ResizeObserver) return undefined; const ro = new window.ResizeObserver(m); ro.observe(el); return () => ro.disconnect();
  }, []);
  return w;
}
const fmt = (format, suffix = '', prefix = '') => { if (typeof format === 'function') return format; const nf = new Intl.NumberFormat(undefined, format); return (v) => (v === null || v === undefined || Number.isNaN(v) ? 'No data' : `${prefix}${nf.format(v)}${suffix}`); };
function ticks(lo, hi, n = 4) {
  if (hi === lo) hi = lo + 1; const raw = (hi - lo) / n; const p = 10 ** Math.floor(Math.log10(raw)); const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw * 0.999);
  const a = Math.floor(lo / step + 1e-9); const b = Math.ceil(hi / step - 1e-9); return Array.from({ length: b - a + 1 }, (_, i) => Number(((a + i) * step).toPrecision(12)));
}
const seriesColor = (list, i) => list[i].color || (list.length === 1 ? 'var(--primary-ink)' : `var(--chart-${(i % 6) + 1})`);
const isNum = (v) => typeof v === 'number' && !Number.isNaN(v);

function ChartFrame({ title, text, legend, head, rows, className, action, children, ...rest }) {
  const [asTable, setAsTable] = useState(false);
  return h('figure', { className: cx('dt-chart', className), ...rest },
    h('figcaption', { className: 'dt-chart__head' }, h('div', null, title !== undefined ? h('p', { className: 'dt-chart__title' }, title) : null, text !== undefined ? h('p', { className: 'dt-chart__text' }, text) : null),
      h('div', { className: 'dt-chart__tools' }, action, h('button', { type: 'button', className: 'dt-iconkey', 'aria-pressed': asTable ? 'true' : 'false', 'aria-label': 'Show as a table', title: asTable ? 'Show the chart' : 'Show as a table', onClick: () => setAsTable(!asTable) }, h(IconSwap, { name: asTable ? 'chart' : 'table' })))),
    legend && !asTable ? h('ul', { className: 'dt-legend' }, legend.map((l) => h('li', { key: l.label }, h('span', { className: cx('dt-key', l.line && 'dt-key--line'), style: { '--dt-mark': l.color } }), l.label))) : null,
    asTable ? h('div', { className: 'dt-chart__table', tabIndex: 0, role: 'region', 'aria-label': 'Chart data' }, h('table', { className: 'dt-table' }, h('thead', null, h('tr', null, head.map((c, i) => h('th', { key: i, scope: 'col', className: i ? 'dt-table__end' : undefined }, c)))), h('tbody', null, rows.map((r, k) => h('tr', { key: k }, r.map((c, i) => h(i ? 'td' : 'th', { key: i, scope: i ? undefined : 'row', className: i ? 'dt-table__end' : undefined }, c))))))) : children);
}
function ChartTip({ x, y, width, title, rows }) {
  const ref = useRef(null); const [w, setW] = useState(0);
  useIso(() => { if (ref.current) setW(ref.current.offsetWidth); });
  const left = x + 14 + w > width ? x - 14 - w : x + 14;
  return h('div', { ref, className: 'dt-charttip', style: { transform: `translate(${Math.round(clamp(left, 0, Math.max(0, width - w)))}px, ${Math.round(y)}px)` } }, h('p', { className: 'dt-charttip__title' }, title),
    rows.map((r) => h('p', { key: r.label, className: 'dt-charttip__row' }, h('span', { className: 'dt-key dt-key--line', style: { '--dt-mark': r.color } }), h('strong', null, r.value), h('span', null, r.label))));
}
// Shared by LineChart and BarChart: the plot box, the axes and one readout for every series at the pointer.
function usePlot({ data, x, series, format, height, lo, hi, band, endPad = 0, title }) {
  const box = useRef(null); const w = useWidth(box); const [at, setAt] = useState(-1); const state = useArrival(box, { amount: 0.3 });
  const show = fmt(format); const compact = typeof format === 'function' ? format : (() => { const nf = new Intl.NumberFormat(undefined, { ...(format || {}), ...(hi >= 10000 ? { notation: 'compact' } : {}), minimumFractionDigits: 0, maximumFractionDigits: hi - lo < 5 ? 2 : 1 }); return (v) => nf.format(v); })();
  const ys = ticks(lo, hi); const y0 = ys[0]; const y1 = ys[ys.length - 1];
  const pad = { t: 10, b: 28, l: Math.max(...ys.map((v) => compact(v).length)) * 7.4 + 12, r: 10 + endPad };
  const iw = Math.max(10, w - pad.l - pad.r); const ih = height - pad.t - pad.b; const n = data.length;
  const px = (i) => pad.l + (band ? ((i + 0.5) * iw) / n : n > 1 ? (i * iw) / (n - 1) : iw / 2);
  const py = (v) => pad.t + ih - ((v - y0) / (y1 - y0)) * ih;
  const labels = data.map((d) => String(d[x])); const every = Math.max(1, Math.ceil((n * (Math.max(...labels.map((l) => l.length), 1) * 6.6 + 14)) / iw));
  const find = (e) => { const r = box.current.getBoundingClientRect(); const p = e.clientX - r.left - pad.l; setAt(clamp(band ? Math.floor((p / iw) * n) : Math.round((p / iw) * (n - 1)), 0, n - 1)); };
  const said = at >= 0 && at < n ? `${labels[at]}: ${series.map((s) => `${s.label} ${show(data[at][s.key])}`).join(', ')}` : '';
  const axes = w ? [h('g', { key: 'y', className: 'dt-axis' }, ys.map((v) => h('g', { key: v }, h('line', { x1: pad.l, x2: w - pad.r, y1: py(v), y2: py(v), className: v === 0 ? 'dt-axis__base' : undefined }), h('text', { x: pad.l - 10, y: py(v), dy: '0.32em', textAnchor: 'end' }, compact(v))))),
    h('g', { key: 'x', className: 'dt-axis' }, labels.map((l, i) => (i % every ? null : h('text', { key: i, x: px(i), y: height - 6, textAnchor: band || (i && i < n - 1) ? 'middle' : i ? 'end' : 'start' }, l))))] : null;
  const wrap = (marks, extra) => h('div', {
    ref: box, className: 'dt-plot', 'data-state': state, style: { height }, tabIndex: 0, role: 'group', 'aria-roledescription': 'chart', 'aria-label': `${typeof title === 'string' ? title : 'Chart'}. Use the arrow keys to read values.`,
    onPointerMove: find, onPointerDown: find, onPointerLeave: () => setAt(-1), onBlur: () => setAt(-1),
    onKeyDown: (e) => { const to = { ArrowRight: at + 1, ArrowLeft: at < 0 ? n - 1 : at - 1, Home: 0, End: n - 1 }[e.key]; if (e.key === 'Escape') setAt(-1); if (to === undefined) return; e.preventDefault(); setAt(clamp(to, 0, n - 1)); },
  }, w ? h('svg', { width: w, height, 'aria-hidden': 'true' }, axes, marks) : null, extra,
  w && at >= 0 && at < n ? h(ChartTip, { x: px(at), y: pad.t, width: w, title: labels[at], rows: series.map((s, i) => ({ label: s.label, value: show(data[at][s.key]), color: seriesColor(series, i) })) }) : null, h('span', { className: 'dt-sr', 'aria-live': 'polite' }, said));
  return { w, at, px, py, pad, iw, ih, n, y0, show, wrap, labels };
}

// The name of a reference line sits at whichever end has more room from the data.
function refText(p, ref, data, series, stacked) {
  const room = (d) => { const v = series.map((s) => d[s.key]).filter(isNum); return Math.min(...(stacked ? [v.reduce((a, b) => a + b, 0)] : v).map((n) => Math.abs(p.py(n) - (p.py(ref.value) - 10)))); };
  const start = Math.min(room(data[0]), room(data[Math.min(1, data.length - 1)])) >= Math.min(room(data[data.length - 1]), room(data[Math.max(0, data.length - 2)]));
  return h('text', { x: start ? p.pad.l + 2 : p.w - p.pad.r, y: p.py(ref.value) - 6, textAnchor: start ? 'start' : 'end' }, `${ref.label} ${p.show(ref.value)}`);
}

// A smooth line that never overshoots its points (monotone cubic).
function curve(pts) {
  const n = pts.length; if (!n) return ''; if (n < 3) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join('');
  const d = [], m = []; for (let i = 0; i < n - 1; i += 1) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  m.push(d[0]); for (let i = 1; i < n - 1; i += 1) m.push(d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])); m.push(d[n - 2]);
  let s = `M${pts[0][0]},${pts[0][1]}`; for (let i = 0; i < n - 1; i += 1) { const dx = (pts[i + 1][0] - pts[i][0]) / 3; s += `C${pts[i][0] + dx},${pts[i][1] + m[i] * dx} ${pts[i + 1][0] - dx},${pts[i + 1][1] - m[i + 1] * dx} ${pts[i + 1][0]},${pts[i + 1][1]}`; } return s;
}
const runs = (list) => list.reduce((all, p) => { if (!p) all.push([]); else all[all.length - 1].push(p); return all; }, [[]]).filter((r) => r.length);

export function LineChart({ title, text, data, x = 'label', series, area = false, format, height = 240, min = 0, reference, action, className }) {
  const vals = data.flatMap((d) => series.map((s) => d[s.key])).filter(isNum).concat(reference ? [reference.value] : []);
  const lo = min === 'auto' ? Math.min(...vals) : Math.min(min, ...vals); const hi = Math.max(...vals, lo + 1e-9);
  const p = usePlot({ data, x, series, format, height, lo, hi, title });
  const lines = series.map((s, i) => ({ s, color: seriesColor(series, i), pts: data.map((d, k) => (isNum(d[s.key]) ? [p.px(k), p.py(d[s.key])] : null)) }));
  const base = p.pad.t + p.ih;
  const marks = [
    area && series.length < 3 ? h('g', { key: 'a', className: 'dt-line__areas' }, lines.map((l) => runs(l.pts).map((r, k) => h('path', { key: l.s.key + k, d: `${curve(r)}L${r[r.length - 1][0]},${base}L${r[0][0]},${base}Z`, style: { fill: l.color } })))) : null,
    reference ? h('g', { key: 'r', className: 'dt-ref' }, h('line', { x1: p.pad.l, x2: p.w - p.pad.r, y1: p.py(reference.value), y2: p.py(reference.value) }), refText(p, reference, data, series)) : null,
    p.at >= 0 ? h('line', { key: 'c', className: 'dt-cross', x1: p.px(p.at), x2: p.px(p.at), y1: p.pad.t, y2: base }) : null,
    h('g', { key: 'l' }, lines.map((l) => runs(l.pts).map((r, k) => h('path', { key: l.s.key + k, className: 'dt-line', pathLength: 1, d: curve(r), style: { stroke: l.color } })))),
    h('g', { key: 'd', className: 'dt-line__ends' }, lines.map((l) => { const last = p.at >= 0 ? l.pts[p.at] : [...l.pts].reverse().find(Boolean); return last ? h('circle', { key: l.s.key, className: 'dt-dot-mark', cx: last[0], cy: last[1], r: 4, style: { fill: l.color } }) : null; })),
  ];
  return h(ChartFrame, { title, text, action, className, legend: series.length > 1 ? lines.map((l) => ({ label: l.s.label, color: l.color, line: true })) : null, head: ['', ...series.map((s) => s.label)], rows: data.map((d) => [d[x], ...series.map((s) => p.show(d[s.key]))]) }, p.wrap(marks));
}

const barPath = (x, y, w, hgt, r, down) => { const q = Math.min(r, w / 2, hgt); return down ? `M${x},${y}h${w}v${hgt - q}q0,${q} ${-q},${q}h${-(w - 2 * q)}q${-q},0 ${-q},${-q}Z` : `M${x},${y + hgt}v${-(hgt - q)}q0,${-q} ${q},${-q}h${w - 2 * q}q${q},0 ${q},${q}v${hgt - q}Z`; };
export function BarChart({ title, text, data, x = 'label', series, stacked = false, highlight, format, height = 240, reference, action, className }) {
  const sums = data.map((d) => series.reduce((t, s) => t + (d[s.key] || 0), 0)); const vals = (stacked ? sums : data.flatMap((d) => series.map((s) => d[s.key]))).filter(isNum).concat(reference ? [reference.value] : []);
  const p = usePlot({ data, x, series, format, height, lo: Math.min(0, ...vals), hi: Math.max(0, ...vals), band: true, title });
  const band = p.iw / p.n; const k = stacked ? 1 : series.length; const bw = Math.max(2, Math.min(24, (band * 0.72 - (k - 1) * 2) / k)); const zero = p.py(0);
  const bars = data.map((d, i) => { let up = 0; const x0 = p.px(i) - (k * bw + (k - 1) * 2) / 2; const shown = series.map((s, j) => (isNum(d[s.key]) && d[s.key] !== 0 ? j : -1)).filter((j) => j >= 0); const top = shown[shown.length - 1];
    return h('g', { key: i, className: 'dt-bar', 'data-dim': p.at >= 0 && p.at !== i ? '' : undefined, style: { '--dt-i': Math.min(i, 12), transformOrigin: `0 ${zero}px` } }, series.map((s, j) => {
      const v = d[s.key]; if (!isNum(v) || v === 0) return null; const fill = highlight !== undefined && series.length === 1 && String(d[x]) !== String(highlight) ? 'var(--chart-rest)' : seriesColor(series, j);
      if (stacked) { const a = p.py(up), b = p.py(up + v); up += v; const hgt = Math.max(1, a - b - (j === top ? 0 : 2)); return h('path', { key: s.key, d: barPath(x0, a - hgt - (j === top ? 0 : 0), bw, hgt, j === top ? 4 : 0), style: { fill } }); }
      const y = p.py(v); return h('path', { key: s.key, d: v > 0 ? barPath(x0 + j * (bw + 2), y, bw, Math.max(1, zero - y), 4) : barPath(x0 + j * (bw + 2), zero, bw, Math.max(1, y - zero), 4, true), style: { fill } });
    })); });
  const hi = highlight !== undefined ? data.findIndex((d) => String(d[x]) === String(highlight)) : -1;
  const marks = [p.at >= 0 ? h('rect', { key: 'b', className: 'dt-band', x: p.pad.l + p.at * band, y: p.pad.t, width: band, height: p.ih, rx: 6 }) : null, h('g', { key: 'g' }, bars),
    hi >= 0 && series.length === 1 ? h('text', { key: 't', className: 'dt-barlabel', x: p.px(hi), y: p.py(data[hi][series[0].key]) - 7, textAnchor: 'middle' }, p.show(data[hi][series[0].key])) : null,
    reference ? h('g', { key: 'r', className: 'dt-ref' }, h('line', { x1: p.pad.l, x2: p.w - p.pad.r, y1: p.py(reference.value), y2: p.py(reference.value) }), refText(p, reference, data, series, stacked)) : null];
  return h(ChartFrame, { title, text, action, className, legend: series.length > 1 ? series.map((s, i) => ({ label: s.label, color: seriesColor(series, i) })) : null, head: ['', ...series.map((s) => s.label), ...(stacked && series.length > 1 ? ['Total'] : [])], rows: data.map((d, i) => [d[x], ...series.map((s) => p.show(d[s.key])), ...(stacked && series.length > 1 ? [p.show(sums[i])] : [])]) }, p.wrap(marks));
}

export function BarList({ title, text, items, format, max, sorted = true, onSelect, className, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref); const show = fmt(format); const list = sorted ? [...items].sort((a, b) => b.value - a.value) : items; const top = max || Math.max(...items.map((i) => i.value), 1e-9);
  return h('div', { ref, className: cx('dt-barlist', className), 'data-state': state, ...rest }, title !== undefined ? h('p', { className: 'dt-chart__title' }, title) : null, text !== undefined ? h('p', { className: 'dt-chart__text' }, text) : null,
    h('ol', null, list.map((it, i) => { const body = [h('span', { key: 'l', className: 'dt-barlist__label' }, it.label), h('span', { key: 'v', className: 'dt-barlist__value' }, show(it.value)), h('span', { key: 'r', className: 'dt-barlist__rail', 'aria-hidden': 'true' }, h('span', { style: { '--dt-p': clamp(it.value / top, 0, 1), '--dt-i': Math.min(i, 8) } }))];
      return h('li', { key: it.id || it.label }, it.href ? h('a', { href: it.href, className: 'dt-barlist__row' }, body) : onSelect ? h('button', { type: 'button', className: 'dt-barlist__row', onClick: () => onSelect(it.id || it.label) }, body) : h('div', { className: 'dt-barlist__row' }, body)); })));
}

export function DonutChart({ title, text, parts, format, total, totalLabel = 'Total', size = 176, action, className }) {
  const ref = useRef(null); const state = useArrival(ref); const [at, setAt] = useState(-1); const show = fmt(format); const sum = parts.reduce((t, p) => t + p.value, 0) || 1; const r = 42; const C = 2 * Math.PI * r; const gap = parts.filter((p) => p.value > 0).length > 1 ? 1.6 : 0; let run = 0;
  const pct = (v) => `${Math.round((v / sum) * 100)}%`; const color = (i) => parts[i].color || `var(--chart-${(i % 6) + 1})`; const now = parts[at];
  return h(ChartFrame, { title, text, action, className, head: ['', 'Amount', 'Share'], rows: parts.map((p) => [p.label, show(p.value), pct(p.value)]) }, h('div', { ref, className: 'dt-donut', 'data-state': state },
    h('div', { className: 'dt-donut__ring', style: { width: size, height: size } }, h('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, parts.map((p, i) => { const len = (p.value / sum) * C; const s = run; run += len; return p.value > 0 ? h('circle', { key: p.label, cx: 50, cy: 50, r, className: 'dt-donut__arc', 'data-dim': at >= 0 && at !== i ? '' : undefined, onPointerEnter: () => setAt(i), onPointerLeave: () => setAt(-1), style: { stroke: color(i), strokeDasharray: `${Math.max(0.5, len - gap)} ${C}`, strokeDashoffset: -s, '--dt-c': C } }) : null; })),
      h('div', { className: 'dt-donut__mid' }, h('strong', null, now ? show(now.value) : total !== undefined ? total : show(sum)), h('span', null, now ? now.label : totalLabel))),
    h('ul', { className: 'dt-donut__list' }, parts.map((p, i) => h('li', { key: p.label, 'data-on': at === i ? '' : undefined, onPointerEnter: () => setAt(i), onPointerLeave: () => setAt(-1) }, h('span', { className: 'dt-key', style: { '--dt-mark': color(i) } }), h('span', null, p.label), h('strong', null, pct(p.value)))))));
}

export function ProgressRing({ value, max = 100, label, size = 96, format, suffix = '%', className, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref); const p = clamp(value / max, 0, 1);
  return h('div', { ref, className: cx('dt-ring', className), 'data-state': state, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-label': label, style: { '--dt-p': p, width: size }, ...rest },
    h('span', { className: 'dt-ring__box', style: { width: size, height: size } }, h('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, h('circle', { cx: 50, cy: 50, r: 44, className: 'dt-ring__rail' }), h('circle', { cx: 50, cy: 50, r: 44, pathLength: 1, className: 'dt-ring__fill', 'data-zero': p === 0 ? '' : undefined })), h('span', { className: 'dt-ring__value', style: { fontSize: Math.max(12, Math.round(size * 0.21)) } }, h(SlidingNumber, { value, format, suffix }))),
    label !== undefined ? h('span', { className: 'dt-ring__label', 'aria-hidden': 'true' }, label) : null);
}

export function Sparkline({ values, label, width = 96, height = 28, area = false, color = 'var(--primary-ink)', className, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref, { amount: 0.5 }); const lo = Math.min(...values), hi = Math.max(...values); const pts = values.map((v, i) => [4 + (i * (width - 9)) / Math.max(1, values.length - 1), hi === lo ? height / 2 : height - 4 - ((v - lo) / (hi - lo)) * (height - 8)]); const end = pts[pts.length - 1];
  return h('svg', { ref, className: cx('dt-spark', className), 'data-state': state, width, height, viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label, ...rest }, area ? h('g', { className: 'dt-line__areas' }, h('path', { d: `${curve(pts)}L${end[0]},${height}L${pts[0][0]},${height}Z`, style: { fill: color } })) : null, h('path', { className: 'dt-line', pathLength: 1, d: curve(pts), style: { stroke: color } }), h('g', { className: 'dt-line__ends' }, h('circle', { className: 'dt-dot-mark', cx: end[0], cy: end[1], r: 3, style: { fill: color } })));
}

export function Heatmap({ title, text, rows, columns, values, format, unit = '', action, className }) {
  const ref = useRef(null); const state = useArrival(ref); const [at, setAt] = useState(null); const [focus, setFocus] = useState([0, 0]); const cells = useRef({}); const show = fmt(format, unit);
  const top = Math.max(...values.flat().filter(isNum), 1e-9); const level = (v) => (!isNum(v) || v <= 0 ? 0 : clamp(Math.ceil((v / top) * 4), 1, 4));
  const move = (e) => { const d = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key]; if (!d) return; e.preventDefault(); const to = [clamp(focus[0] + d[0], 0, rows.length - 1), clamp(focus[1] + d[1], 0, columns.length - 1)]; setFocus(to); const el = cells.current[to.join()]; if (el) el.focus(); };
  const every = columns.length > 12 ? 3 : 1;
  return h(ChartFrame, { title, text, action, className, head: ['', ...columns], rows: rows.map((r, i) => [r, ...columns.map((_, j) => show(values[i][j]))]) }, h('div', { ref, className: 'dt-heat', 'data-state': state, style: { '--dt-n': columns.length } },
    h('div', { className: 'dt-heat__scroll' }, h('div', { className: 'dt-heat__grid', role: 'grid', 'aria-label': typeof title === 'string' ? title : 'Heatmap', onKeyDown: move, onPointerLeave: () => setAt(null) },
      rows.map((r, i) => h('div', { key: r, role: 'row', style: { display: 'contents' } }, h('span', { role: 'rowheader', className: 'dt-heat__row' }, r), columns.map((c, j) => h('span', { key: j, ref: (el) => { cells.current[`${i},${j}`] = el; }, role: 'gridcell', tabIndex: focus[0] === i && focus[1] === j ? 0 : -1, 'aria-label': `${r}, ${c}: ${show(values[i][j])}`, className: 'dt-heat__cell', 'data-level': level(values[i][j]), style: { '--dt-i': j }, onPointerEnter: () => setAt([i, j]), onFocus: () => { setFocus([i, j]); setAt([i, j]); }, onBlur: () => setAt(null) })))),
      h('span', null), columns.map((c, j) => h('span', { key: j, className: 'dt-heat__col', 'aria-hidden': 'true' }, j % every ? null : h('span', null, c))))),
    h('div', { className: 'dt-heat__foot' }, h('span', { 'aria-hidden': 'true' }, at ? [h('strong', { key: 's' }, show(values[at[0]][at[1]])), ` ${rows[at[0]]}, ${columns[at[1]]}`] : 'Point at a cell to read it'), h('span', { className: 'dt-heat__scale' }, 'Less', [0, 1, 2, 3, 4].map((l) => h('span', { key: l, className: 'dt-heat__cell', 'data-level': l })), 'More'))));
}

// ---------- Reveal, CountUp, ImageReveal ----------
export function Reveal({ as = 'div', effect = 'rise', stagger = false, delay = 0, amount = 0.2, once = true, className, style, children, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref, { amount, once });
  const kids = stagger ? React.Children.toArray(children).map((k, i) => (React.isValidElement(k) ? React.cloneElement(k, { style: { ...k.props.style, '--dt-i': Math.min(i, 5) } }) : k)) : children;
  return h(as, { ref, className: cx('dt-reveal', stagger && 'dt-reveal--each', className), 'data-effect': effect, 'data-state': state, style: { '--dt-delay': `${delay}ms`, ...style }, ...rest }, kids);
}
export function CountUp({ value, className, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref, { amount: 0.6 });
  return h('span', { ref, className: cx('dt-count', className), 'data-state': state }, h(SlidingNumber, { value, ...rest }));
}
export function ImageReveal({ src, alt = '', ratio = '3 / 2', from = 'bottom', caption, className, children, ...rest }) {
  const ref = useRef(null); const state = useArrival(ref, { amount: 0.25 });
  return h('figure', { ref, className: cx('dt-imgrev', className), 'data-state': state, 'data-from': from, ...rest }, h('div', { className: 'dt-imgrev__frame', style: { aspectRatio: ratio } }, h('div', { className: 'dt-imgrev__move' }, src ? h('img', { src, alt, loading: 'lazy', decoding: 'async' }) : children)), caption !== undefined ? h('figcaption', null, caption) : null);
}

// ---------- ScrollProgress ----------
export function ScrollProgress({ contained = false, className, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    if (window.CSS && window.CSS.supports('animation-timeline: scroll()')) return undefined;
    let box = null; if (contained) { box = ref.current.parentElement; while (box && !/auto|scroll/.test(window.getComputedStyle(box).overflowY)) box = box.parentElement; }
    const src = box || document.documentElement; const on = () => { const max = src.scrollHeight - src.clientHeight; if (ref.current) ref.current.style.setProperty('--dt-p', max > 0 ? src.scrollTop / max : 0); };
    on(); (box || window).addEventListener('scroll', on, { passive: true }); return () => (box || window).removeEventListener('scroll', on);
  }, [contained]);
  return h('div', { ref, 'aria-hidden': 'true', className: cx('dt-scrollbar', contained && 'dt-scrollbar--contained', className), ...rest }, h('span', null));
}

// ---------- ScrollStory ----------
export function ScrollStory({ steps, side = 'start', className, ...rest }) {
  const root = useRef(null); const media = useRef(null); const els = useRef([]); const [at, setAt] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => { frame = 0; if (!media.current) return; const r = media.current.getBoundingClientRect(); const stacked = window.getComputedStyle(root.current).getPropertyValue('--dt-stacked').trim() === '1'; const line = stacked ? r.bottom + 90 : r.top + r.height / 2; let best = 0, dist = Infinity;
      els.current.forEach((el, i) => { if (!el) return; const b = el.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - line); if (d < dist) { dist = d; best = i; } }); setAt(best); };
    const on = () => { if (!frame) frame = window.requestAnimationFrame(read); };
    read(); window.addEventListener('scroll', on, { capture: true, passive: true }); window.addEventListener('resize', on);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener('scroll', on, { capture: true }); window.removeEventListener('resize', on); };
  }, [steps.length]);
  return h('div', { ref: root, className: cx('dt-story', side === 'end' && 'dt-story--end', className), ...rest },
    h('div', { className: 'dt-story__pin' }, h('div', { ref: media, className: 'dt-story__media', 'aria-hidden': 'true' }, steps.map((s, i) => h('div', { key: s.id || i, className: 'dt-story__layer', 'data-on': i === at ? '' : undefined, 'data-past': i < at ? '' : undefined }, s.media)))),
    h('ol', { className: 'dt-story__steps', style: { '--dt-p': steps.length > 1 ? at / (steps.length - 1) : 1 } }, steps.map((s, i) => h('li', { key: s.id || i, ref: (el) => { els.current[i] = el; }, className: 'dt-story__step', 'data-on': i === at ? '' : undefined }, h('h3', null, s.title), h('p', null, s.text), s.action || null))));
}
