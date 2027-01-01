import * as React from 'react';
import { Fragment, useState, useRef, useEffect } from 'react';
import { RM_QUERY, clamp, cx, useIso, Icon, useControlled } from './core.js';

const h = React.createElement;
// React 19 reads inert as true or false. React 18 passes it on as text, where an empty string means on.
const INERT = parseInt(React.version, 10) >= 19 ? true : '';
// ====================================================================================
// Micro-interactions: small moments that show a change of state
// ====================================================================================

const lessMotion = () => !!(window.matchMedia && window.matchMedia(RM_QUERY).matches);
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- EdgeGlow ----------
export function EdgeGlow({ active = false, hue, level, fullscreen = false, radius, className, style, children, ...rest }) {
  const vars = { ...(radius !== undefined ? { '--dt-glow-r': typeof radius === 'number' ? `${radius}px` : radius } : null), ...(level !== undefined ? { '--dt-level': clamp(level, 0, 1) } : null) };
  const glow = h('span', { className: cx('dt-glow', fullscreen && 'dt-glow--full', fullscreen && className), 'data-active': active ? '' : undefined, 'data-level': level !== undefined ? '' : undefined, 'data-accent': hue, style: vars, 'aria-hidden': 'true' }, h('span', { className: 'dt-glow__breath' }, h('span', { className: 'dt-glow__halo' }, h('span', { className: 'dt-glow__ring' }, h('span', null))), h('span', { className: 'dt-glow__ring dt-glow__line' }, h('span', null))));
  return fullscreen ? h(Fragment, null, children, glow) : h('div', { className: cx('dt-glowbox', className), style, ...rest }, children, glow);
}

// ---------- ArcMove: travels on a curve when it changes place, even into another parent ----------
const arcs = new Map();
const middle = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: el.offsetWidth }; };
export class ArcMove extends React.Component {
  constructor(p) { super(p); this.el = React.createRef(); }
  componentDidMount() { const from = this.props.id && arcs.get(this.props.id); if (from) { arcs.delete(this.props.id); this.fly(from); } }
  getSnapshotBeforeUpdate(prev) { return prev.place !== this.props.place && this.el.current ? middle(this.el.current) : null; }
  componentDidUpdate(prev, state, from) { if (from) this.fly(from); }
  componentWillUnmount() { const id = this.props.id; if (!id || !this.el.current) return; const at = middle(this.el.current); arcs.set(id, at); window.setTimeout(() => { if (arcs.get(id) === at) arcs.delete(id); }, 60); }
  fly(from) {
    const el = this.el.current; if (!el || !el.animate || lessMotion()) return; if (this.run) this.run.cancel(); const to = middle(el); const dx = from.x - to.x, dy = from.y - to.y; const far = Math.hypot(dx, dy); if (far < 2 || !from.w) return;
    const { bend = 0.28, tilt = 8, onArrive } = this.props; const side = dx === 0 ? 1 : Math.sign(-dx) || 1; const cx1 = dx / 2 + (dy / far) * far * bend * side; const cy1 = dy / 2 - Math.abs(dx / far) * far * bend; const s0 = to.w ? from.w / to.w : 1; const frames = [];
    for (let i = 0; i <= 24; i += 1) { const p = i / 24; const t = 1 - (1 - smooth(p)) ** 1.35; const u = 1 - t; const x = u * u * dx + 2 * u * t * cx1; const y = u * u * dy + 2 * u * t * cy1; frames.push({ transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${(Math.sin(Math.PI * t) * tilt * side).toFixed(2)}deg) scale(${lerp(s0, 1, t).toFixed(4)})` }); }
    el.setAttribute('data-flying', ''); const run = el.animate(frames, { duration: clamp(320 + far * 0.5, 380, 700) }); this.run = run; run.onfinish = () => { if (this.run === run) { this.run = null; el.removeAttribute('data-flying'); if (onArrive) onArrive(); } };
  }
  render() { const { id, place, bend, tilt, onArrive, as = 'div', className, children, ...rest } = this.props; return h(as, { ref: this.el, className: cx('dt-arc', className), ...rest }, children); }
}

// ---------- TextMorph: shared letters slide, the rest blur in and out ----------
const lettersOf = (text) => { const seen = {}; return Array.from(text).map((ch) => { seen[ch] = (seen[ch] || 0) + 1; return { ch, key: `${ch}${seen[ch]}` }; }); };
export class TextMorph extends React.Component {
  constructor(p) { super(p); this.box = React.createRef(); this.ghosts = React.createRef(); this.els = {}; }
  getSnapshotBeforeUpdate(prev) { if (String(prev.text) === String(this.props.text) || !this.box.current) return null; const b = this.box.current.getBoundingClientRect(); const at = {}; this.box.current.querySelectorAll('[data-k]').forEach((el) => { const r = el.getBoundingClientRect(); at[el.dataset.k] = { x: r.left - b.left, ch: el.textContent }; }); return { at, left: b.left }; }
  componentDidUpdate(prev, state, was) {
    const box = this.box.current; if (!was || !box || !box.animate) return; const less = lessMotion(); const hold = this.ghosts.current; hold.textContent = ''; const now = lettersOf(String(this.props.text)); if (less) { box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150 }); return; }
    const ease = window.getComputedStyle(box).getPropertyValue('--dt-spring-glide').trim(); const move = (el, kf, opt) => { try { return el.animate(kf, { ...opt, easing: ease || 'ease-out' }); } catch (err) { return el.animate(kf, { ...opt, easing: 'ease-out' }); } };
    const b = box.getBoundingClientRect(); const kept = {}; let n = 0; now.forEach(({ key }) => { const el = this.els[key]; if (!el) return; (el.getAnimations ? el.getAnimations() : []).forEach((a) => a.cancel()); const r = el.getBoundingClientRect(); const from = was.at[key];
      if (from) { kept[key] = true; const dx = from.x - (r.left - b.left) + (was.left - b.left); if (Math.abs(dx) > 0.5) move(el, [{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: 420 }); } else { move(el, [{ opacity: 0, filter: 'blur(5px)', transform: 'translateY(0.35em)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], { duration: 300, delay: 40 + Math.min(n, 8) * 14, fill: 'backwards' }); n += 1; } });
    Object.keys(was.at).forEach((k) => { if (kept[k] || !was.at[k].ch.trim()) return; const g = document.createElement('span'); g.textContent = was.at[k].ch; g.style.left = `${was.at[k].x + was.left - b.left}px`; hold.appendChild(g); g.animate([{ opacity: 1, filter: 'blur(0px)', transform: 'none' }, { opacity: 0, filter: 'blur(5px)', transform: 'translateY(-0.35em)' }], { duration: 180, easing: 'ease-in', fill: 'forwards' }).onfinish = () => g.remove(); });
  }
  render() { const { text, as = 'span', live = false, className, ...rest } = this.props; const list = lettersOf(String(text)); const old = this.els; this.els = {}; list.forEach(({ key }) => { this.els[key] = old[key] || null; });
    return h(as, { className: cx('dt-morph', className), ...rest }, h('span', { className: 'dt-sr', 'aria-live': live ? 'polite' : undefined }, String(text)), h('span', { ref: this.box, className: 'dt-morph__box', 'aria-hidden': 'true' }, list.map(({ ch, key }) => h('span', { key, 'data-k': key, className: 'dt-morph__l', ref: (el) => { if (el) this.els[key] = el; } }, ch)), h('span', { key: '\u0000ghosts', ref: this.ghosts, className: 'dt-morph__ghosts' }))); }
}

// ---------- Stagger: a group that fans out when it opens and folds back in reverse ----------
export function Stagger({ open = true, from = 'bottom', start = 'first', step = 45, appear = false, as = 'div', onClosed, className, children, style, ...rest }) {
  const [phase, setPhase] = useState(open ? (appear ? 'in' : 'rest') : 'shut'); const first = useRef(true); const kids = React.Children.toArray(children); const n = kids.length; const gap = n > 1 ? Math.min(step, 260 / (n - 1)) : 0; const done = useRef(onClosed); done.current = onClosed;
  useIso(() => { if (first.current) { first.current = false; return undefined; } if (open) { setPhase('in'); return undefined; } setPhase('out'); const t = window.setTimeout(() => { setPhase('shut'); if (done.current) done.current(); }, lessMotion() ? 0 : gap * (n - 1) + 170); return () => window.clearTimeout(t); }, [open]);
  if (phase === 'shut' && !open) return null;
  return h(as, { className: cx('dt-stag', className), 'data-phase': phase === 'shut' ? 'in' : phase, 'data-from': from, inert: phase === 'out' ? INERT : undefined, style: { '--dt-gap': `${gap}ms`, ...style }, ...rest }, kids.map((k, i) => (React.isValidElement(k) ? React.cloneElement(k, { style: { ...k.props.style, '--dt-i': start === 'last' ? n - 1 - i : i, '--dt-back': start === 'last' ? i : n - 1 - i } }) : k)));
}

// ---------- Genie: poured into a button, cut into strips that follow a funnel ----------
function genieRun(el, target, closing, end) {
  const a = el.getBoundingClientRect(), b = target.getBoundingClientRect(); const tx = b.left + b.width / 2; const up = b.top + b.height / 2 < a.top + a.height / 2; const goal = b.top + b.height / 2; const gapY = up ? a.top - goal : goal - a.bottom; const heavy = el.querySelectorAll('*').length > 160; const host = el.parentNode;
  const stage = document.createElement('div'); stage.className = 'dt-genie__stage'; stage.setAttribute('aria-hidden', 'true'); stage.inert = true; const copy = () => { const c = el.cloneNode(true); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id')); c.removeAttribute('data-off'); c.style.width = `${a.width}px`; c.style.height = `${a.height}px`; c.style.margin = '0'; return c; };
  const time = 540; const runs = []; host.appendChild(stage); if (stage.showPopover) { stage.setAttribute('popover', 'manual'); stage.showPopover(); }
  const add = (top, hgt, frames) => { const s = document.createElement('div'); s.className = 'dt-genie__strip'; s.style.cssText = `left:${a.left}px;top:${a.top + top}px;width:${a.width}px;height:${hgt}px`; const c = copy(); c.style.position = 'absolute'; c.style.left = '0'; c.style.top = `${-top}px`; s.appendChild(c); stage.appendChild(s); runs.push(s.animate(closing ? frames : frames.slice().reverse().map((f) => ({ ...f, offset: undefined })), { duration: time, fill: 'both' })); };
  if (gapY < 24 || heavy) { const fr = []; for (let k = 0; k <= 16; k += 1) { const t = smooth(k / 16); const s = lerp(1, Math.max(0.04, Math.min(b.width / a.width, b.height / a.height)), t); fr.push({ transform: `translate(${(tx - a.left - a.width / 2) * t}px, ${(goal - a.top - a.height / 2) * t}px) scale(${s})`, opacity: t > 0.85 ? (1 - t) / 0.15 : 1 }); } add(0, a.height, fr); } else {
    const n = clamp(Math.round(a.height / 6), 10, 36); const sh = a.height / n; const reach = up ? a.bottom - goal : goal - a.top; const nl = b.left + b.width * 0.15, nr = b.right - b.width * 0.15;
    for (let i = 0; i < n; i += 1) { const y0 = (i + 0.5) * sh; const d0 = up ? a.height - y0 : y0; const fr = []; for (let k = 0; k <= 24; k += 1) { const p = k / 24; const bendIn = smooth(clamp(p / 0.45, 0, 1)); const fall = clamp((p - 0.22) / 0.78, 0, 1) ** 1.7; const d = Math.min(reach, d0 + fall * reach); const edge = (q) => { const f = smooth(clamp(q / reach, 0, 1)) * bendIn; return [lerp(a.left, nl, f), lerp(a.right, nr, f)]; }; const [L, R] = edge(d); const m1 = edge(d - sh / 2), m2 = edge(d + sh / 2); const lean = ((m2[0] + m2[1] - m1[0] - m1[1]) / 2 / sh) * (up ? -1 : 1); fr.push({ transform: `translate(${(L - a.left).toFixed(2)}px, ${((up ? -1 : 1) * (d - d0)).toFixed(2)}px) skewX(${((Math.atan(lean) * 180) / Math.PI).toFixed(3)}deg) scaleX(${((R - L) / a.width).toFixed(4)})`, opacity: d0 + fall * reach >= reach ? 0 : 1 }); } add(i * sh, sh + 0.6, fr); }
  }
  let over = false; const stop = () => { if (over) return; over = true; window.clearTimeout(t); stage.remove(); end(); }; const t = window.setTimeout(stop, time + 10); if (closing) window.setTimeout(() => { if (!over && target.animate) target.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); }, time * 0.72); return stop;
}
export function Genie({ open = true, target, keepSpace = true, onClosed, className, children, ...rest }) {
  const el = useRef(null); const [off, setOff] = useState(!open); const [busy, setBusy] = useState(false); const first = useRef(true); const stop = useRef(null); const done = useRef(onClosed); done.current = onClosed;
  useIso(() => { if (first.current) { first.current = false; return; } if (stop.current) { const s = stop.current; stop.current = null; s(); } const to = target && target.current; const node = el.current; if (!open && to && node.contains(document.activeElement)) to.focus({ preventScroll: true }); const end = () => { stop.current = null; setBusy(false); setOff(!open); if (!open && done.current) done.current(); };
    if (open) { node.hidden = false; } if (!to || lessMotion() || !node.animate) { end(); return; } node.removeAttribute('data-off'); const s = genieRun(node, to, !open, end); stop.current = s; setBusy(true); node.setAttribute('data-off', ''); }, [open]);
  useEffect(() => () => { if (stop.current) { done.current = null; stop.current(); } }, []);
  return h('div', { ref: el, className: cx('dt-genie', className), 'data-off': off || busy ? '' : undefined, hidden: off && !busy && !open && !keepSpace, inert: !open ? INERT : undefined, 'aria-hidden': open ? undefined : 'true', ...rest }, children);
}

// ---------- IconSwap ----------
export function IconSwap({ name, size, className, ...rest }) {
  const [pair, setPair] = useState({ now: name, was: null, n: 0 }); if (pair.now !== name) setPair({ now: name, was: pair.now, n: pair.n + 1 });
  return h('span', { className: cx('dt-iswap', className), 'aria-hidden': 'true', ...rest }, pair.was ? h('span', { key: `o${pair.n}`, className: 'dt-iswap__out', onAnimationEnd: () => setPair((p) => ({ ...p, was: null })) }, h(Icon, { name: pair.was, size })) : null, h('span', { key: `i${pair.n}`, className: pair.n ? 'dt-iswap__in' : undefined }, h(Icon, { name: pair.now, size })));
}

// ---------- ExpandSearch ----------
export function ExpandSearch({ open, defaultOpen = false, onOpenChange, value, defaultValue = '', onValueChange, onSubmit, label = 'Search', placeholder = 'Search', width = 280, side = 'start', className, ...rest }) {
  const [on, setOn] = useControlled(open, defaultOpen, onOpenChange); const [text, setText] = useControlled(value, defaultValue, onValueChange); const box = useRef(null); const input = useRef(null); const key = useRef(null);
  const show = () => { setOn(true); input.current.focus({ preventScroll: true }); }; const hide = (back) => { setOn(false); if (back) key.current.focus(); };
  useEffect(() => { if (!on) return undefined; const out = (e) => { if (!box.current.contains(e.target) && !input.current.value) hide(false); }; document.addEventListener('pointerdown', out); return () => document.removeEventListener('pointerdown', out); }, [on]);
  return h('form', { ref: box, role: 'search', 'aria-label': label, className: cx('dt-xs', className), 'data-open': on ? '' : undefined, 'data-side': side, style: { width }, onSubmit: (e) => { e.preventDefault(); if (onSubmit) onSubmit(text); }, onKeyDown: (e) => { if (e.key === 'Escape' && on) { e.preventDefault(); e.stopPropagation(); if (text) setText(''); else hide(true); } }, onBlur: (e) => { if (on && !text && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hide(false); }, ...rest },
    h('span', { className: 'dt-xs__shell', 'aria-hidden': 'true' }), h('span', { className: 'dt-xs__cap', 'aria-hidden': 'true' }), h('input', { ref: input, type: 'search', className: 'dt-xs__input', value: text, placeholder, 'aria-label': label, 'aria-hidden': on ? undefined : 'true', tabIndex: on ? 0 : -1, onChange: (e) => setText(e.target.value) }),
    h('button', { ref: key, type: on ? 'submit' : 'button', className: 'dt-xs__key', 'aria-label': on ? label : `Open ${label.toLowerCase()}`, onClick: (e) => { if (!on) { e.preventDefault(); show(); } } }, h(Icon, { name: 'search' })), h('button', { type: 'button', className: 'dt-iconkey dt-xs__x', tabIndex: on ? 0 : -1, 'aria-hidden': on ? undefined : 'true', 'aria-label': text ? 'Clear' : 'Close search', onClick: () => { if (text) { setText(''); input.current.focus(); } else hide(true); } }, h(Icon, { name: 'x' })));
}

// ---------- RingCheck ----------
export function RingCheck({ state = 'loading', value, label, doneLabel = 'Done', size = 40, className, ...rest }) {
  const p = state === 'done' ? 1 : value === undefined ? undefined : clamp(value, 0, 1); const [moved, setMoved] = useState(false); const was = useRef(state); useEffect(() => { if (was.current !== state) { was.current = state; setMoved(true); } }, [state]);
  return h('span', { className: cx('dt-rc', className), 'data-state': state, 'data-spin': state === 'loading' && p === undefined ? '' : undefined, 'data-moved': moved ? '' : undefined, style: { width: size, height: size, '--dt-p': p === undefined ? 0.28 : p }, ...rest }, h('svg', { viewBox: '0 0 48 48', 'aria-hidden': 'true' }, h('rect', { className: 'dt-rc__box dt-rc__rail', x: 4, y: 4, width: 40, height: 40, rx: 20 }), h('rect', { className: 'dt-rc__box dt-rc__fill', x: 4, y: 4, width: 40, height: 40, rx: 20 }), h('g', { className: 'dt-rc__turn' }, h('rect', { className: 'dt-rc__box dt-rc__run', x: 4, y: 4, width: 40, height: 40, rx: 20, pathLength: 1 })), h('path', { className: 'dt-rc__check', d: 'M15 24.8l6.4 6.4L33.5 18', pathLength: 1 })),
    h('span', { className: 'dt-sr', role: 'status' }, state === 'done' ? doneLabel : state === 'loading' ? label || 'Working' : ''));
}
