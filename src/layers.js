import * as React from 'react';
import { useRef, useEffect } from 'react';
import { useIso, clamp, useReducedMotion, cx } from './core.js';

const h = React.createElement;
// ====================================================================================
// Second set: overlays, choices, data, navigation, colour
// ====================================================================================

export const HUES = ['navy', 'cobalt', 'slate', 'teal', 'pine', 'olive', 'ochre', 'clay', 'mulberry', 'crimson', 'graphite'];
export const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const mod = (n, m) => ((n % m) + m) % m;

// ---------- anchored layer: shared by Popover, Menu, Select and Tooltip ----------
// The panel goes in the browser's top layer, so no parent can clip it, and is placed beside its anchor.
export function useAnchored(open, anchorRef, panelRef, { side = 'bottom', align = 'start', gap = 6, matchWidth = false } = {}) {
  useIso(() => {
    const panel = panelRef.current; const anchor = anchorRef.current;
    if (!open || !panel || !anchor) return undefined;
    if (panel.showPopover) { try { panel.showPopover(); } catch (err) { /* already open */ } }
    const place = () => {
      const a = anchor.getBoundingClientRect(); const vw = document.documentElement.clientWidth; const vh = window.innerHeight; const pad = 8;
      if (matchWidth) panel.style.minWidth = `${a.width}px`;
      const w = panel.offsetWidth; const ph = panel.offsetHeight;
      let at = side;
      if (at === 'bottom' && a.bottom + gap + ph > vh - pad && a.top - gap - ph >= pad) at = 'top';
      else if (at === 'top' && a.top - gap - ph < pad && a.bottom + gap + ph <= vh - pad) at = 'bottom';
      const rtl = window.getComputedStyle(anchor).direction === 'rtl';
      const startX = rtl ? a.right - w : a.left; const endX = rtl ? a.left : a.right - w;
      const x = clamp(align === 'center' ? a.left + a.width / 2 - w / 2 : align === 'end' ? endX : startX, pad, Math.max(pad, vw - w - pad));
      const y = clamp(at === 'top' ? a.top - gap - ph : a.bottom + gap, pad, Math.max(pad, vh - ph - pad));
      panel.style.left = `${Math.round(x)}px`; panel.style.top = `${Math.round(y)}px`;
      panel.style.transformOrigin = `${Math.round(clamp(a.left + a.width / 2 - x, 0, w))}px ${at === 'top' ? '100%' : '0'}`;
      panel.setAttribute('data-side', at);
    };
    place();
    const ro = window.ResizeObserver ? new window.ResizeObserver(place) : null;
    if (ro) { ro.observe(panel); ro.observe(anchor); }
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    return () => { if (ro) ro.disconnect(); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [open, side, align, gap, matchWidth]);
}
// Open layers, oldest first. One Escape closes one layer: the newest. Everything beneath stays open.
const layers = [];
const onLayerKey = (e) => {
  if (e.key !== 'Escape' || e.isComposing || !layers.length) return;
  e.preventDefault(); e.stopPropagation(); layers[layers.length - 1].current();
};
export function useEscape(open, handler) {
  const latest = useRef(handler); latest.current = handler;
  useEffect(() => {
    if (!open) return undefined;
    if (!layers.length) document.addEventListener('keydown', onLayerKey, true);
    layers.push(latest);
    return () => { layers.splice(layers.lastIndexOf(latest), 1); if (!layers.length) document.removeEventListener('keydown', onLayerKey, true); };
  }, [open]);
}
// Press outside or Escape closes. The press is marked, so a Dialog underneath does not also take it as a backdrop press.
export const layerPresses = new WeakSet();
export function useDismiss(open, refs, close) {
  const latest = useRef(close); latest.current = close;
  useEscape(open, () => close('escape'));
  useEffect(() => {
    if (!open) return undefined;
    const down = (e) => { if (!refs.some((r) => r.current && r.current.contains(e.target))) { layerPresses.add(e); latest.current('outside'); } };
    document.addEventListener('pointerdown', down, true);
    return () => document.removeEventListener('pointerdown', down, true);
  }, [open]);
}
export const focusIn = (ref) => { const el = ref.current && ref.current.querySelector('button, a[href], input, [tabindex]'); if (el) el.focus(); };
export const withProps = (el, props) => {
  if (!React.isValidElement(el)) return el;
  const next = {};
  Object.keys(props).forEach((k) => { if (props[k] !== undefined) next[k] = props[k]; });
  if (next['aria-describedby'] && el.props['aria-describedby']) next['aria-describedby'] = `${el.props['aria-describedby']} ${next['aria-describedby']}`;
  Object.keys(next).forEach((k) => { if (/^on[A-Z]/.test(k) && el.props[k]) next[k] = (e) => { el.props[k](e); props[k](e); }; });
  return React.cloneElement(el, next);
};

// One highlight per list: it slides to the active row on the snap spring.
export function useRowHighlight(active, rows, barRef, dep) {
  const shown = useRef(false);
  useIso(() => {
    const bar = barRef.current; const el = rows.current[active];
    if (!bar) return undefined;
    if (!el) { bar.removeAttribute('data-on'); shown.current = false; return undefined; }
    const place = () => {
      if (!el.offsetHeight) { shown.current = false; return; } // not laid out yet, as in a Dialog that is about to open
      if (!shown.current) bar.style.transition = 'none';
      bar.style.height = `${el.offsetHeight}px`;
      bar.style.transform = `translateY(${el.offsetTop}px)`;
      if (!shown.current) { bar.getBoundingClientRect(); bar.style.transition = ''; }
      bar.setAttribute('data-on', ''); shown.current = true;
    };
    place();
    if (!window.ResizeObserver) return undefined;
    const ro = new window.ResizeObserver(place); ro.observe(el);
    return () => ro.disconnect();
  }, [active, dep]);
}
// Rows that change place glide there. Children carry data-flip-id.
export function useFlip(ref, key) {
  const reduced = useReducedMotion(); const last = useRef(null);
  useIso(() => {
    const root = ref.current; if (!root) return;
    root.setAttribute('data-flip-root', '');
    const els = Array.from(root.querySelectorAll('[data-flip-id]')).filter((el) => el.parentElement.closest('[data-flip-root]') === root);
    // where each row really is, mid-glide included, so a second change starts from there
    const drift = {}; els.forEach((el) => { const t = window.getComputedStyle(el).transform; drift[el.dataset.flipId] = t && t !== 'none' ? new window.DOMMatrix(t).m42 : 0; });
    els.forEach((el) => { el.style.transition = 'none'; el.style.transform = ''; });
    const base = root.getBoundingClientRect().top; const now = {};
    els.forEach((el) => { now[el.dataset.flipId] = el.getBoundingClientRect().top - base; });
    const was = last.current; last.current = now; const before = was && {}; if (was) Object.keys(was).forEach((k) => { before[k] = was[k] + (drift[k] || 0); });
    const moved = before && !reduced ? els.filter((el) => before[el.dataset.flipId] !== undefined && Math.abs(before[el.dataset.flipId] - now[el.dataset.flipId]) > 0.5) : [];
    moved.forEach((el) => { el.style.transform = `translateY(${before[el.dataset.flipId] - now[el.dataset.flipId]}px)`; });
    if (moved.length) root.getBoundingClientRect();
    els.forEach((el) => { el.style.transition = ''; el.style.transform = ''; });
  }, [key, reduced]);
}

// ---------- Kbd ----------
export function Kbd({ className, children, ...rest }) { return h('kbd', { className: cx('dt-kbd', className), ...rest }, children); }

