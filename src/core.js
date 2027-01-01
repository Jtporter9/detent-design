import * as React from 'react';
import { useLayoutEffect, useEffect, useState, useCallback, useRef, useId, useMemo, Fragment } from 'react';
import { ICONS } from './icons.js';

const h = React.createElement;
// Detent: components that click. Written from scratch for this system.

export const cx = (...parts) => parts.filter(Boolean).join(' ');
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const hasWindow = typeof window !== 'undefined';
export const useIso = hasWindow ? useLayoutEffect : useEffect;
export const RM_QUERY = '(prefers-reduced-motion: reduce)';

// The motion numbers, for Motion (web) and Reanimated (React Native). bundle.css carries the same values.
export const motion = {
  duration: { press: 90, pop: 150, move: 180, shift: 320, hero: 640 },
  stagger: 36,
  ease: { out: [0, 0, 0.2, 1], in: [0.4, 0, 1, 1], standard: [0.4, 0, 0.2, 1] },
  spring: {
    snap: { type: 'spring', stiffness: 900, damping: 54, mass: 1 },
    glide: { type: 'spring', stiffness: 300, damping: 30, mass: 1 },
    pop: { type: 'spring', stiffness: 500, damping: 29, mass: 1 },
  },
  press: { scale: 0.97, scaleSmall: 0.92 }, // held size: buttons and cards, then small controls
};

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => hasWindow && !!window.matchMedia && window.matchMedia(RM_QUERY).matches);
  useEffect(() => {
    if (!hasWindow || !window.matchMedia) return undefined;
    const mq = window.matchMedia(RM_QUERY);
    const on = () => setReduced(mq.matches);
    on();
    if (mq.addEventListener) mq.addEventListener('change', on); else mq.addListener(on);
    return () => { if (mq.removeEventListener) mq.removeEventListener('change', on); else mq.removeListener(on); };
  }, []);
  return reduced;
}

export function useControlled(value, defaultValue, onChange) {
  const [inner, setInner] = useState(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = useCallback((next) => { if (!controlled) setInner(next); if (onChange) onChange(next); }, [controlled, onChange]);
  return [current, set];
}

// ---------- Icon: a small starter set, drawn for this system (24 grid, 1.5 stroke) ----------

export function Icon({ name, size, className, ...rest }) {
  const paths = ICONS[name] || [];
  return h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false', className: cx('dt-icon', size === 'sm' && 'dt-icon--sm', className), ...rest },
    // three dots are near-zero strokes: at the normal weight they vanish
    paths.map((d, i) => h('path', { key: i, d, strokeWidth: name === 'dots' ? 2.75 : undefined })));
}

// A check (or any mark) wiped in with two opposing transforms. The parent sets data-wipe="in".
export function Wipe({ children }) {
  return h('span', { className: 'dt-wipe' }, h('span', { className: 'dt-wipe__in' }, children));
}

// ---------- Loader ----------
const RING = [0, 1, 2, 5, 8, 7, 6, 3];
export function Loader({ variant = 'matrix', size = 'md', label = 'Loading', showLabel = false, className, ...rest }) {
  const body = variant === 'keys'
    ? h('span', { className: 'dt-loader__keys', 'aria-hidden': 'true' }, [0, 1, 2].map((i) => h('span', { key: i, className: 'dt-loader__key', style: { '--dt-step': i } })))
    : h('span', { className: 'dt-loader__matrix', 'aria-hidden': 'true' }, Array.from({ length: 9 }, (_, i) => {
      const step = RING.indexOf(i);
      return h('span', { key: i, className: 'dt-loader__dot', ...(step >= 0 ? { 'data-step': '', style: { '--dt-step': step } } : {}) });
    }));
  return h('span', { role: 'status', className: cx('dt-loader', size === 'lg' && 'dt-loader--lg', className), ...rest },
    body, h('span', { className: showLabel ? undefined : 'dt-sr' }, label));
}

// ---------- Button ----------
const STATE_ORDER = { idle: 0, loading: 1, done: 2 };
export function Button({ variant = 'secondary', size = 'md', block = false, state, action, loadingLabel = 'Working', doneLabel = 'Done', doneFor = 1800, onClick, disabled = false, href, type = 'button', className, children, ...rest }) {
  const [auto, setAuto] = useState('idle');
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const stateful = state !== undefined || typeof action === 'function';
  const current = state || auto;
  const handle = (event) => {
    if (disabled || current !== 'idle') { event.preventDefault(); return; }
    if (onClick) onClick(event);
    if (typeof action === 'function' && state === undefined) {
      setAuto('loading');
      Promise.resolve().then(() => action(event)).then(
        () => { if (!alive.current) return; setAuto('done'); window.setTimeout(() => { if (alive.current) setAuto('idle'); }, doneFor); },
        () => { if (alive.current) setAuto('idle'); },
      );
    }
  };
  const pos = (name) => { const d = STATE_ORDER[name] - STATE_ORDER[current]; return d === 0 ? 'here' : d < 0 ? 'above' : 'below'; };
  const label = (name, content) => h('span', { key: name, className: 'dt-btn__label', 'data-pos': pos(name), 'aria-hidden': name === current ? undefined : 'true' }, content);
  const face = h('span', { className: 'dt-btn__face' }, stateful
    ? h('span', { className: 'dt-btn__labels' },
      label('idle', children),
      label('loading', [h(Loader, { key: 'l', variant: 'keys', label: '', 'aria-hidden': 'true', role: undefined }), h('span', { key: 't' }, loadingLabel)]),
      label('done', [h('span', { key: 'c', 'data-wipe': current === 'done' ? 'in' : 'out' }, h(Wipe, null, h(Icon, { name: 'check' }))), h('span', { key: 't' }, doneLabel)]))
    : h('span', { className: 'dt-btn__label' }, children));
  const live = stateful ? h('span', { className: 'dt-sr', role: 'status' }, current === 'loading' ? loadingLabel : current === 'done' ? doneLabel : '') : null;
  const cls = cx('dt-btn', `dt-btn--${variant}`, size !== 'md' && `dt-btn--${size}`, block && 'dt-btn--block', className);
  const shared = { className: cls, 'data-state': stateful ? current : undefined, 'aria-busy': current === 'loading' ? 'true' : undefined, onClick: handle, ...rest };
  if (href && !disabled) return h('a', { href, ...shared }, face, live);
  return h('button', { type, disabled, ...shared }, face, live);
}

// ---------- Tabs ----------
export function Tabs({ items, value, defaultValue, onValueChange, label, className, ...rest }) {
  const [active, setActive] = useControlled(value, defaultValue !== undefined ? defaultValue : items[0] && items[0].value, onValueChange);
  const reduced = useReducedMotion();
  const listRef = useRef(null);
  const capRef = useRef(null);
  const tabRefs = useRef({});
  const placed = useRef(false);
  const uid = useId();
  const place = useCallback((animate) => {
    const cap = capRef.current; const tab = tabRefs.current[active];
    if (!cap || !tab) return;
    const first = cap.getBoundingClientRect();
    const x = tab.offsetLeft; const y = tab.offsetTop;
    cap.style.width = tab.offsetWidth + 'px';
    cap.style.height = tab.offsetHeight + 'px';
    cap.style.transformOrigin = '0 0';
    cap.style.transition = 'none';
    cap.style.transform = `translate(${x}px, ${y}px)`;
    if (animate && placed.current) {
      const last = cap.getBoundingClientRect();
      const dx = first.left - last.left; const sx = last.width ? first.width / last.width : 1;
      cap.style.transform = `translate(${x + dx}px, ${y}px) scaleX(${sx})`;
      cap.getBoundingClientRect(); // commit the inverted frame
      cap.setAttribute('data-moving', '');
      cap.style.transition = '';
      cap.style.transform = `translate(${x}px, ${y}px)`;
    } else {
      cap.removeAttribute('data-moving');
    }
    placed.current = true;
  }, [active]);
  useIso(() => { place(!reduced); }, [place, reduced, items.length]);
  useEffect(() => {
    if (!hasWindow || !window.ResizeObserver || !listRef.current) return undefined;
    const ro = new window.ResizeObserver(() => place(false));
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [place]);
  const enabled = items.filter((it) => !it.disabled);
  const onKeyDown = (event) => {
    const i = enabled.findIndex((it) => it.value === active);
    const rtl = hasWindow && listRef.current && window.getComputedStyle(listRef.current).direction === 'rtl';
    let next = null;
    if (event.key === 'ArrowRight') next = enabled[(i + (rtl ? -1 : 1) + enabled.length) % enabled.length];
    if (event.key === 'ArrowLeft') next = enabled[(i + (rtl ? 1 : -1) + enabled.length) % enabled.length];
    if (event.key === 'Home') next = enabled[0];
    if (event.key === 'End') next = enabled[enabled.length - 1];
    if (!next) return;
    event.preventDefault();
    setActive(next.value);
    const el = tabRefs.current[next.value]; if (el) el.focus();
  };
  const current = items.find((it) => it.value === active);
  return h('div', { className: cx('dt-tabs', className), ...rest },
    h('div', { ref: listRef, role: 'tablist', 'aria-label': label, className: 'dt-tabs__list', onKeyDown },
      h('span', { ref: capRef, className: 'dt-tabs__cap', 'aria-hidden': 'true' }),
      items.map((it) => h('button', {
        key: it.value, type: 'button', role: 'tab', id: `${uid}-tab-${it.value}`, className: 'dt-tabs__tab',
        'aria-selected': it.value === active ? 'true' : 'false', 'aria-controls': it.value === active && it.content !== undefined ? `${uid}-panel-${it.value}` : undefined,
        tabIndex: it.value === active ? 0 : -1, disabled: it.disabled,
        ref: (el) => { tabRefs.current[it.value] = el; }, onClick: () => setActive(it.value),
      }, it.icon, it.label))),
    current && current.content !== undefined
      ? h('div', { key: current.value, role: 'tabpanel', id: `${uid}-panel-${current.value}`, 'aria-labelledby': `${uid}-tab-${current.value}`, tabIndex: 0, className: 'dt-tabs__panel' }, current.content)
      : null);
}

// ---------- Switch and Checkbox ----------
function Choice({ control, label, hint, disabled }) {
  if (label === undefined && hint === undefined) return control;
  return h('label', { className: 'dt-choice', 'data-disabled': disabled ? '' : undefined }, control,
    h('span', { className: 'dt-choice__text' }, label, hint !== undefined ? h('span', { className: 'dt-choice__hint' }, hint) : null));
}
export function Switch({ checked, defaultChecked = false, onCheckedChange, disabled = false, label, hint, className, ...rest }) {
  const [on, setOn] = useControlled(checked, defaultChecked, onCheckedChange);
  const [moved, setMoved] = useState(false); const was = useRef(on);
  useIso(() => { if (was.current !== on) { was.current = on; setMoved(true); } }, [on]);
  const control = h('button', { type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', disabled, 'data-moved': moved ? '' : undefined, className: cx('dt-switch', className), onClick: () => setOn(!on), ...rest },
    h('span', { className: 'dt-switch__thumb' }, h('span', { className: 'dt-switch__cap' })));
  return h(Choice, { control, label, hint, disabled });
}
export function Checkbox({ checked, defaultChecked = false, onCheckedChange, disabled = false, label, hint, className, ...rest }) {
  const [value, setValue] = useControlled(checked, defaultChecked, onCheckedChange);
  const mixed = value === 'mixed';
  const control = h('button', { type: 'button', role: 'checkbox', 'aria-checked': mixed ? 'mixed' : value ? 'true' : 'false', disabled, className: cx('dt-check', className), onClick: () => setValue(mixed ? true : !value), ...rest },
    h('span', { className: 'dt-check__cap', 'data-wipe': value ? 'in' : 'out' }, h(Wipe, null, h(Icon, { name: mixed ? 'minus' : 'check', size: 'sm' }))));
  return h(Choice, { control, label, hint, disabled });
}

// ---------- Field ----------
export function Field({ label, hint, error, id, multiline = false, className, ...rest }) {
  const auto = useId(); const fid = id || auto; const mid = `${fid}-msg`;
  const hasMsg = hint !== undefined || error !== undefined;
  const bad = error !== undefined && error !== null && error !== false && error !== '';
  return h('div', { className: cx('dt-field', className) },
    label !== undefined ? h('label', { className: 'dt-field__label', htmlFor: fid }, label) : null,
    h(multiline ? 'textarea' : 'input', { id: fid, className: 'dt-field__control', 'aria-invalid': bad ? 'true' : undefined, 'aria-describedby': hasMsg ? mid : undefined, ...rest }),
    hasMsg ? h('div', { id: mid, 'aria-live': 'polite' },
      h('p', { key: bad ? 'error' : 'hint', className: 'dt-field__msg', 'data-tone': bad ? 'error' : undefined }, bad ? h(Icon, { name: 'alert', size: 'sm' }) : null, h('span', null, bad ? error : hint))) : null);
}

// ---------- Card ----------
export function Card({ title, text, meta, href, onClick, interactive, className, children, ...rest }) {
  const live = !!(href || onClick || interactive);
  const ref = useRef(null); const frame = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => () => { if (frame.current) window.cancelAnimationFrame(frame.current); }, []);
  const lean = (px) => { const el = ref.current; if (el) el.style.setProperty('--dt-lean-x', px + 'px'); };
  const handlers = live ? {
    onPointerEnter: (e) => { if (e.pointerType === 'mouse' && ref.current) ref.current.setAttribute('data-hover', ''); },
    onPointerMove: (e) => {
      if (e.pointerType !== 'mouse' || reduced) return;
      const x = e.clientX;
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = 0; const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect();
        lean((clamp(((x - r.left) / r.width - 0.5) * 2, -1, 1) * 2).toFixed(2));
      });
    },
    onPointerLeave: () => { if (ref.current) ref.current.removeAttribute('data-hover'); lean(0); },
  } : {};
  const face = h('span', { className: 'dt-card__face' },
    title !== undefined ? h('span', { className: 'dt-card__title' }, title) : null,
    text !== undefined ? h('span', { className: 'dt-card__text' }, text) : null,
    children,
    meta !== undefined ? h('span', { className: 'dt-card__meta' }, meta) : null);
  const shared = { ref, className: cx('dt-card', className), 'data-interactive': live ? '' : undefined, ...handlers, ...rest };
  if (href) return h('a', { href, onClick, ...shared }, face);
  if (onClick) return h('button', { type: 'button', onClick, ...shared }, face);
  return h('div', shared, face);
}

// ---------- Badge ----------
export function Badge({ tone = 'neutral', hue, live = false, className, children, ...rest }) {
  return h('span', { className: cx('dt-badge', hue ? 'dt-badge--hue' : tone !== 'neutral' && `dt-badge--${tone}`, className), 'data-accent': hue, ...rest },
    live ? h('span', { className: 'dt-badge__live', 'aria-hidden': 'true' }) : null, children);
}

// ---------- SlidingNumber ----------
const DIGITS = '0123456789';
// One rolling column. It blurs a little while it rolls, more for a longer roll; digits that stay the same stay sharp.
function Digit({ n }) {
  const [roll, setRoll] = useState({ n, times: 0, far: 0 }); if (roll.n !== n) setRoll({ n, times: roll.times + 1, far: Math.abs(n - roll.n) });
  return h('span', { className: 'dt-num__strip', 'data-roll': roll.times ? String(roll.times % 2) : undefined, style: { '--dt-digit': n, '--dt-blur': `${(0.02 + roll.far * 0.008).toFixed(3)}em` } }, Array.from(DIGITS, (d) => h('span', { key: d }, d)));
}
export function SlidingNumber({ value, format, locale, prefix = '', suffix = '', className, ...rest }) {
  const text = useMemo(() => {
    try { return new Intl.NumberFormat(locale, format).format(value); } catch (err) { return String(value); }
  }, [value, locale, format && JSON.stringify(format)]);
  const places = useRef(0); // how many places the last number had, so only a place that is new fades in
  const chars = Array.from(text); useEffect(() => { places.current = chars.length; }, [chars.length]);
  const cells = chars.map((ch, i) => {
    const place = chars.length - 1 - i;
    if (DIGITS.includes(ch)) {
      return h('span', { key: `d${place}`, className: 'dt-num__col', 'data-new': places.current && place >= places.current ? '' : undefined },
        h(Digit, { n: Number(ch) }));
    }
    return h('span', { key: `s${place}${ch}`, className: 'dt-num__sym' }, ch);
  });
  return h('span', { className: cx('dt-num', className), ...rest },
    h('span', { className: 'dt-sr' }, prefix + text + suffix),
    h('span', { 'aria-hidden': 'true', style: { display: 'contents' } },
      prefix ? h('span', { className: 'dt-num__sym' }, prefix) : null, cells, suffix ? h('span', { className: 'dt-num__sym' }, suffix) : null));
}

// ---------- Toast ----------
let toastSeq = 0;
export function useToasts(initial) {
  const [toasts, setToasts] = useState(() => initial || []);
  const push = useCallback((toast) => { const id = toast.id || `toast-${++toastSeq}`; setToasts((list) => [...list, { ...toast, id }]); return id; }, []);
  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);
  return { toasts, push, dismiss };
}
const TOAST_ICON = { success: 'check', destructive: 'alert', neutral: 'info' };
export function Toast({ id, tone = 'neutral', title, text, duration, onDismiss, dismissLabel = 'Dismiss', leaving = false, innerRef }) {
  const [paused, setPaused] = useState(false);
  const life = duration !== undefined ? duration : tone === 'destructive' ? 0 : 5000;
  useEffect(() => {
    if (!life || paused || leaving || !onDismiss) return undefined;
    const t = window.setTimeout(() => onDismiss(id), life);
    return () => window.clearTimeout(t);
  }, [life, paused, leaving, onDismiss, id]);
  return h('div', {
    // the Toaster around it is already a live region; an error interrupts
    ref: innerRef, className: 'dt-toast', role: tone === 'destructive' ? 'alert' : undefined, 'data-leaving': leaving ? '' : undefined,
    onPointerEnter: () => setPaused(true), onPointerLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false),
  },
  h(Icon, { name: TOAST_ICON[tone] || 'info', className: 'dt-toast__icon' }),
  h('div', null, h('p', { className: 'dt-toast__title' }, title), text !== undefined ? h('p', { className: 'dt-toast__text' }, text) : null),
  onDismiss ? h('button', { type: 'button', className: 'dt-toast__close', 'aria-label': dismissLabel, onClick: () => onDismiss(id) }, h(Icon, { name: 'x' })) : null);
}
export function Toaster({ toasts, onDismiss, inline = false, label = 'Notifications', className, ...rest }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(() => toasts.map((t) => ({ toast: t, leaving: false })));
  const els = useRef({}); const tops = useRef({}); const timers = useRef({});
  useEffect(() => () => { Object.values(timers.current).forEach((t) => window.clearTimeout(t)); }, []);
  useEffect(() => {
    setShown((prev) => {
      const ids = new Set(toasts.map((t) => t.id));
      const kept = prev.map((p) => (ids.has(p.toast.id) ? { toast: toasts.find((t) => t.id === p.toast.id), leaving: false } : { ...p, leaving: true }));
      const known = new Set(prev.map((p) => p.toast.id));
      return [...kept, ...toasts.filter((t) => !known.has(t.id)).map((t) => ({ toast: t, leaving: false }))];
    });
  }, [toasts]);
  useEffect(() => {
    shown.forEach((p) => {
      const id = p.toast.id;
      if (p.leaving && !timers.current[id]) {
        timers.current[id] = window.setTimeout(() => { delete timers.current[id]; setShown((list) => list.filter((q) => q.toast.id !== id)); }, reduced ? 0 : motion.duration.pop + 10);
      }
    });
  }, [shown, reduced]);
  // FLIP: neighbours glide to their new place instead of jumping
  useIso(() => {
    const next = {};
    shown.forEach((p) => {
      const el = els.current[p.toast.id]; if (!el || p.leaving) return;
      el.style.transition = 'none'; el.style.transform = '';
      next[p.toast.id] = el.getBoundingClientRect().top;
    });
    shown.forEach((p) => {
      const id = p.toast.id; const el = els.current[id];
      if (!el || p.leaving) return;
      const before = tops.current[id]; const delta = before !== undefined ? before - next[id] : 0;
      if (delta && !reduced) {
        el.style.transform = `translateY(${delta}px)`;
        el.getBoundingClientRect();
        el.setAttribute('data-flip', '');
        el.style.transition = ''; el.style.transform = '';
      } else { el.style.transition = ''; }
    });
    tops.current = next;
  }, [shown, reduced]);
  return h('div', { role: 'region', 'aria-live': 'polite', 'aria-relevant': 'additions', className: cx('dt-toaster', inline && 'dt-toaster--inline', className), 'aria-label': label, ...rest },
    shown.map((p) => h(Toast, { key: p.toast.id, ...p.toast, leaving: p.leaving, onDismiss, innerRef: (el) => { if (el) els.current[p.toast.id] = el; else delete els.current[p.toast.id]; } })));
}

// ---------- Progress and Stepper ----------
export function Progress({ value = 0, label, showValue = true, className, ...rest }) {
  const v = clamp(Math.round(value), 0, 100);
  return h('div', { className: cx('dt-progress', className), ...rest },
    label !== undefined || showValue ? h('div', { className: 'dt-progress__head' }, h('span', null, label), showValue ? h('span', { className: 'dt-progress__value' }, h(SlidingNumber, { value: v, suffix: '%' })) : null) : null,
    h('div', { className: 'dt-progress__rail', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': v, 'aria-label': typeof label === 'string' ? label : undefined },
      h('div', { className: 'dt-progress__fill', style: { '--dt-progress': v / 100 } })));
}
export function Stepper({ steps, current = 0, onStepChange, label = 'Progress', className, ...rest }) {
  const n = steps.length; const at = clamp(current, 0, n);
  return h('ol', { className: cx('dt-steps', className), 'aria-label': label, style: { '--dt-steps': n, '--dt-progress': n > 1 ? clamp(at / (n - 1), 0, 1) : 1 }, ...rest },
    h('li', { className: 'dt-steps__rail', 'aria-hidden': 'true', role: 'presentation' }, h('span', { className: 'dt-steps__fill' })),
    steps.map((step, i) => {
      const state = i < at ? 'done' : i === at ? 'current' : 'todo';
      const canGo = !!onStepChange && i <= at;
      const inner = [
        h('span', { key: 'm', className: 'dt-step__mark', 'aria-hidden': 'true' },
          h('span', { className: 'dt-step__cap', 'data-wipe': state === 'done' ? 'in' : 'out' }, h('span', { className: 'dt-step__n' }, i + 1), h(Wipe, null, h(Icon, { name: 'check', size: 'sm' })))),
        h('span', { key: 'l' }, state === 'done' ? h('span', { className: 'dt-sr' }, 'Completed: ') : null, step.label, step.hint !== undefined ? h('span', { className: 'dt-step__hint' }, step.hint) : null),
      ];
      const props = { className: 'dt-step', 'data-state': state, 'aria-current': state === 'current' ? 'step' : undefined };
      return h('li', { key: i, className: 'dt-steps__item' }, canGo ? h('button', { type: 'button', onClick: () => onStepChange(i), ...props }, inner) : h('div', props, inner));
    }));
}

// ---------- Dock ----------
export function Dock({ items, current, onSelect, label = 'Primary', reach = 140, rise = 6, className, ...rest }) {
  const ref = useRef(null); const frame = useRef(0);
  const reduced = useReducedMotion();
  const keys = () => (ref.current ? Array.from(ref.current.querySelectorAll('.dt-dock__key')) : []);
  const settle = useCallback(() => {
    if (frame.current) { window.cancelAnimationFrame(frame.current); frame.current = 0; }
    if (ref.current) ref.current.removeAttribute('data-tracking');
    keys().forEach((el) => el.style.removeProperty('--dt-rise'));
  }, []);
  useEffect(() => { if (reduced) settle(); }, [reduced, settle]);
  useEffect(() => () => { if (frame.current) window.cancelAnimationFrame(frame.current); }, []);
  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const x = e.clientX;
    if (frame.current) return;
    frame.current = window.requestAnimationFrame(() => {
      frame.current = 0; if (!ref.current) return;
      ref.current.setAttribute('data-tracking', '');
      keys().forEach((el) => {
        const r = el.getBoundingClientRect();
        const near = clamp(1 - Math.abs(x - (r.left + r.width / 2)) / reach, 0, 1);
        el.style.setProperty('--dt-rise', (-rise * near).toFixed(2) + 'px');
      });
    });
  };
  return h('nav', { ref, className: cx('dt-dock', className), 'aria-label': label, onPointerMove, onPointerLeave: settle, ...rest },
    h('ul', { className: 'dt-dock__list' }, items.map((it) => {
      const isCurrent = it.id === current;
      const props = { className: 'dt-dock__key', 'aria-current': isCurrent ? 'page' : undefined, onClick: (e) => { if (it.onSelect) it.onSelect(e); if (onSelect) onSelect(it.id, e); } };
      const face = h('span', { className: 'dt-dock__face' }, it.icon, h('span', null, it.label));
      return h('li', { key: it.id }, it.href ? h('a', { href: it.href, ...props }, face) : h('button', { type: 'button', ...props }, face));
    })));
}

// ---------- KineticText ----------
export function KineticText({ text, as = 'h1', play = true, replay = 0, className, ...rest }) {
  const words = String(text).split(/(\s+)/).filter((w) => w.length);
  const count = words.filter((w) => w.trim()).length;
  const pop = 360; // settle time of the pop spring, ms
  const stagger = count > 1 ? Math.min(motion.stagger, Math.floor((motion.duration.hero - pop) / (count - 1))) : 0;
  let i = -1;
  return h(as, { className: cx('dt-kinetic', className), 'data-play': play ? '' : undefined, 'aria-label': text, style: { '--dt-kinetic-stagger': `${stagger}ms` }, ...rest },
    h(Fragment, { key: replay }, words.map((w, k) => {
      if (!w.trim()) return h('span', { key: k, 'aria-hidden': 'true' }, ' ');
      i += 1;
      return h('span', { key: k, className: 'dt-kinetic__word', 'aria-hidden': 'true', style: { '--dt-i': i } }, w);
    })));
}
export function KineticSwap({ words, interval = 2200, loop = false, paused = false, replay = 0, className, ...rest }) {
  const reduced = useReducedMotion();
  const last = words.length - 1;
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  useEffect(() => { setIndex(0); }, [replay]);
  useEffect(() => {
    if (reduced || paused || hover || words.length < 2) return undefined;
    if (!loop && index >= last) return undefined;
    const t = window.setTimeout(() => setIndex((n) => (n + 1) % words.length), interval);
    return () => window.clearTimeout(t);
  }, [index, reduced, paused, hover, loop, last, interval, words.length, replay]);
  const shown = reduced ? (loop ? 0 : last) : index;
  const prev = useRef(shown);
  const from = prev.current;
  useEffect(() => { prev.current = shown; });
  return h('span', { className: cx('dt-swap', className), onPointerEnter: () => setHover(true), onPointerLeave: () => setHover(false), ...rest },
    h('span', { className: 'dt-sr' }, words[loop ? 0 : last]),
    words.map((w, k) => h('span', { key: k, className: 'dt-swap__word', 'aria-hidden': 'true', 'data-pos': k === shown ? 'here' : k < shown ? 'above' : 'below', 'data-idle': k !== shown && k !== from ? '' : undefined }, w)));
}

// ---------- Flow ----------
export function Flow({ sources, node = 'Refine', output = 'Report', progress = 0, active = true, minWidth = 520, className, ...rest }) {
  const reduced = useReducedMotion();
  const list = sources.slice(0, 5); const n = list.length;
  const W = 680; const chipH = 36; const gap = 16; const chipW = 184;
  const stack = n * chipH + (n - 1) * gap;
  const H = Math.max(stack + 48, 176);
  const top = (H - stack) / 2; const cy = H / 2; const cx0 = W / 2; const half = 32;
  const p = clamp(progress, 0, 1); const lit = Math.round(p * 9); const done = p >= 1;
  const running = active && !done && !reduced;
  const pathRefs = useRef([]); const dotRefs = useRef([]); const outPath = useRef(null); const outDot = useRef(null);
  // too narrow to read as a figure: show the same progress as a bar
  const wrapRef = useRef(null); const [narrow, setNarrow] = useState(false);
  useIso(() => {
    const el = wrapRef.current; if (!el) return undefined;
    const measure = () => { const w = el.getBoundingClientRect().width; if (w) setNarrow(w < minWidth); };
    measure();
    if (!window.ResizeObserver) return undefined;
    const ro = new window.ResizeObserver(measure); ro.observe(el);
    return () => ro.disconnect();
  }, [minWidth]);
  useEffect(() => {
    const dots = dotRefs.current;
    if (!running) { dots.forEach((d) => d && d.setAttribute('opacity', '0')); return undefined; }
    let raf = 0;
    const tick = (now) => {
      for (let i = 0; i < n; i += 1) {
        const path = pathRefs.current[i]; const dot = dots[i]; if (!path || !dot) continue;
        const len = path.getTotalLength(); if (!len) continue;
        const t = ((now / 1500) + i / n) % 1; const pt = path.getPointAtLength(t * len);
        dot.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        dot.setAttribute('opacity', Math.sin(Math.PI * t).toFixed(2));
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [running, n, narrow]);
  useEffect(() => {
    const dot = outDot.current; const path = outPath.current;
    if (!dot || !path) return undefined;
    dot.setAttribute('opacity', '0');
    if (!done || reduced) return undefined;
    let raf = 0; let start = 0; const len = path.getTotalLength(); if (!len) return undefined;
    const tick = (now) => {
      if (!start) start = now;
      const t = clamp((now - start) / 480, 0, 1); const pt = path.getPointAtLength(t * len);
      dot.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      dot.setAttribute('opacity', t < 1 ? '1' : '0');
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [done, reduced, narrow]);
  const on = done ? '' : undefined;
  const pct = Math.round(p * 100);
  if (narrow) return h('div', { ref: wrapRef, className: cx('dt-flow-wrap', className) }, h(Progress, { label: done ? output : node, value: pct }));
  return h('div', { ref: wrapRef, className: cx('dt-flow-wrap', className) }, h('svg', { className: 'dt-flow', viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `${n} ${n === 1 ? 'source feeds' : 'sources feed'} ${node}, ${pct} percent complete${done ? `. ${output} is ready` : ''}`, ...rest },
    list.map((s, i) => {
      const y = top + i * (chipH + gap) + chipH / 2;
      return h('g', { key: i },
        h('path', { ref: (el) => { pathRefs.current[i] = el; }, className: 'dt-flow__line', d: `M${8 + chipW},${y} C ${250},${y} ${250},${cy} ${cx0 - half},${cy}` }),
        h('rect', { className: 'dt-flow__chip', x: 8, y: y - chipH / 2, width: chipW, height: chipH, rx: 10 }),
        h('text', { className: 'dt-flow__text dt-flow__text--soft', x: 22, y: y + 5 }, s),
        h('circle', { ref: (el) => { dotRefs.current[i] = el; }, className: 'dt-flow__pulse', r: 3.5, opacity: 0 }));
    }),
    h('path', { ref: outPath, className: 'dt-flow__line', 'data-on': on, d: `M${cx0 + half},${cy} L${W - 8 - chipW},${cy}` }),
    h('circle', { ref: outDot, className: 'dt-flow__pulse', r: 3.5, opacity: 0 }),
    h('rect', { className: 'dt-flow__node', x: cx0 - half, y: cy - half, width: half * 2, height: half * 2, rx: 14 }),
    Array.from({ length: 9 }, (_, k) => h('circle', { key: k, className: 'dt-flow__cell', 'data-on': k < lit ? '' : undefined, cx: cx0 - 14 + (k % 3) * 14, cy: cy - 14 + Math.floor(k / 3) * 14, r: 4 })),
    h('text', { className: 'dt-flow__text', x: cx0, y: cy + half + 26, textAnchor: 'middle' }, node),
    h('rect', { className: 'dt-flow__chip', 'data-on': on, x: W - 8 - chipW, y: cy - chipH / 2, width: chipW, height: chipH, rx: 10 }),
    h('text', { className: cx('dt-flow__text', !done && 'dt-flow__text--soft'), x: W - 8 - chipW + 14, y: cy + 5 }, output),
    h('path', { className: 'dt-flow__check', 'data-on': on, d: `M${W - 36},${cy + 0.5} l4,4 l8,-9` })));
}

