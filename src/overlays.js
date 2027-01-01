import * as React from 'react';
import { useRef, useId, useEffect, useState, useMemo } from 'react';
import { useControlled, cx, Icon, clamp, useReducedMotion, motion } from './core.js';
import { focusIn, useAnchored, useDismiss, withProps, useEscape, Kbd, useRowHighlight, mod, layerPresses } from './layers.js';

const h = React.createElement;
// ---------- Popover ----------
export function Popover({ trigger, label, side = 'bottom', align = 'start', open, defaultOpen = false, onOpenChange, className, children, ...rest }) {
  const [on, setOn] = useControlled(open, defaultOpen, onOpenChange);
  const anchor = useRef(null); const panel = useRef(null); const was = useRef(on); const id = useId();
  const close = (why) => { setOn(false); if (why !== 'outside') focusIn(anchor); };
  useAnchored(on, anchor, panel, { side, align });
  useDismiss(on, [anchor, panel], close);
  // focus goes in when it opens later, never when the page loads with it open
  useEffect(() => { if (on && !was.current && panel.current) panel.current.focus(); was.current = on; }, [on]);
  const onBlur = (e) => { if (on && e.relatedTarget && !anchor.current.contains(e.relatedTarget)) close('outside'); };
  return h('span', { className: 'dt-anchor', ref: anchor, onBlur },
    withProps(trigger, { 'aria-haspopup': 'dialog', 'aria-expanded': on ? 'true' : 'false', 'aria-controls': on ? id : undefined, onClick: () => setOn(!on) }),
    on ? h('div', { ref: panel, id, popover: 'manual', role: 'dialog', 'aria-label': label, tabIndex: -1, className: cx('dt-pop dt-popover', className), ...rest }, typeof children === 'function' ? children(close) : children) : null);
}

// ---------- Tooltip ----------
export function Tooltip({ label, side = 'top', delay = 300, defaultOpen = false, shortcut, children }) {
  const [on, setOn] = useState(defaultOpen);
  const anchor = useRef(null); const panel = useRef(null); const timer = useRef(0); const id = useId();
  const show = (wait) => { window.clearTimeout(timer.current); if (wait) timer.current = window.setTimeout(() => setOn(true), wait); else setOn(true); };
  const hide = () => { window.clearTimeout(timer.current); setOn(false); };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useAnchored(on, anchor, panel, { side, align: 'center', gap: 8 });
  useEscape(on, hide);
  return h('span', { className: 'dt-anchor', ref: anchor, onPointerEnter: (e) => { if (e.pointerType !== 'touch') show(delay); }, onPointerLeave: hide, onPointerDown: hide, onFocus: (e) => { if (e.target.matches(':focus-visible')) show(0); }, onBlur: hide },
    withProps(children, { 'aria-describedby': on ? id : undefined }),
    on ? h('span', { ref: panel, id, popover: 'manual', role: 'tooltip', className: 'dt-pop dt-tip' }, label, shortcut ? h(Kbd, null, shortcut) : null) : null);
}

// ---------- Command ----------
export function Command({ items, onSelect, label = 'Commands', placeholder = 'Search', emptyText = 'Nothing matches that', autoFocus = false, className }) {
  const [q, setQ] = useState(''); const [active, setActive] = useState(0);
  const rows = useRef({}); const bar = useRef(null); const list = useRef(null); const id = useId();
  const found = useMemo(() => { const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean); return items.filter((it) => { const hay = `${it.label} ${it.group || ''} ${it.keywords || ''}`.toLowerCase(); return words.every((w) => hay.includes(w)); }); }, [q, items]);
  const groups = []; found.forEach((it) => { const g = it.group || ''; let hit = groups.find((x) => x.name === g); if (!hit) { hit = { name: g, items: [] }; groups.push(hit); } hit.items.push(it); });
  const flat = groups.reduce((all, g) => all.concat(g.items), []);
  const at = flat.length ? clamp(active, 0, flat.length - 1) : -1;
  useRowHighlight(at, rows, bar, found);
  useEffect(() => { const el = rows.current[at]; const box = list.current; if (!el || !box) return; if (el.offsetTop < box.scrollTop) box.scrollTop = Math.max(0, el.offsetTop - 32); else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + 8; }, [at, found]);
  const run = (it) => { if (!it) return; if (it.onSelect) it.onSelect(); if (onSelect) onSelect(it.id); };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' && flat.length) { e.preventDefault(); setActive(mod(at + 1, flat.length)); }
    else if (e.key === 'ArrowUp' && flat.length) { e.preventDefault(); setActive(mod(at - 1, flat.length)); }
    else if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); run(flat[at]); }
  };
  let n = -1;
  return h('div', { className: cx('dt-command', className) },
    h('div', { className: 'dt-command__bar' }, h(Icon, { name: 'search' }),
      h('input', { className: 'dt-command__input', role: 'combobox', 'aria-label': label, 'aria-expanded': flat.length ? 'true' : 'false', 'aria-controls': `${id}-list`, 'aria-activedescendant': at >= 0 ? `${id}-${at}` : undefined, 'aria-autocomplete': 'list', placeholder, value: q, autoFocus, 'data-autofocus': autoFocus ? '' : undefined, autoComplete: 'off', spellCheck: false, onChange: (e) => { setQ(e.target.value); setActive(0); }, onKeyDown })),
    h('div', { ref: list, id: `${id}-list`, role: 'listbox', 'aria-label': label, hidden: !flat.length, className: 'dt-list dt-command__list' },
      h('span', { ref: bar, className: 'dt-list__bar', 'aria-hidden': 'true' }),
      groups.map((g) => h('div', { key: g.name, role: 'group', 'aria-label': g.name || undefined }, g.name ? h('div', { className: 'dt-list__head', 'aria-hidden': 'true' }, g.name) : null,
        g.items.map((it) => { n += 1; const i = n; return h('div', { key: it.id, id: `${id}-${i}`, role: 'option', 'aria-selected': i === at ? 'true' : 'false', ref: (el) => { rows.current[i] = el; }, className: 'dt-list__row', onPointerMove: () => { if (at !== i) setActive(i); }, onClick: () => run(it) }, it.icon ? h(Icon, { name: it.icon }) : null, h('span', { className: 'dt-list__label' }, it.label), it.shortcut ? h(Kbd, null, it.shortcut) : null); })))),
    flat.length ? null : h('p', { className: 'dt-command__empty' }, emptyText),
    h('span', { className: 'dt-sr', role: 'status' }, flat.length === 1 ? '1 result' : `${flat.length} results`));
}

// ---------- Dialog and Sheet ----------
// Where focus lands: the marked element, then the first form field, then the first footer key. Otherwise the browser's choice stands.
function firstFocus(el) {
  const field = '.dt-dialog__body input:not([type="hidden"]):not(:disabled), .dt-dialog__body textarea:not(:disabled), .dt-dialog__body select:not(:disabled)';
  const foot = el.scrollHeight <= el.clientHeight ? el.querySelector('.dt-dialog__foot button:not(:disabled), .dt-dialog__foot a[href]') : null;
  const to = el.querySelector('[data-autofocus]') || el.querySelector(field) || foot;
  if (to) to.focus();
}
export function Dialog({ open = false, onOpenChange, title, text, footer, side = 'center', size = 'md', dismissible = true, inline = false, closeLabel = 'Close', className, children, ...rest }) {
  const ref = useRef(null); const reduced = useReducedMotion(); const id = useId(); const [mounted, setMounted] = useState(open); const pressed = useRef(false);
  const ask = () => { if (onOpenChange) onOpenChange(false); };
  useEffect(() => { if (open) setMounted(true); }, [open]);
  useEffect(() => {
    const el = ref.current; if (inline || !el || !el.showModal) return undefined;
    if (open) { el.removeAttribute('data-leaving'); if (!el.open) { el.showModal(); firstFocus(el); } return undefined; }
    if (!el.open) { setMounted(false); return undefined; }
    el.setAttribute('data-leaving', '');
    const t = window.setTimeout(() => { el.close(); el.removeAttribute('data-leaving'); setMounted(false); }, reduced ? 0 : motion.duration.pop);
    return () => window.clearTimeout(t);
  }, [open, mounted, inline, reduced]);
  useEscape(open && !inline, () => { if (dismissible) ask(); });
  const onBackdrop = (e) => { if (e.target !== ref.current) return false; const r = ref.current.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
  const cls = cx('dt-dialog', `dt-dialog--${side}`, size !== 'md' && `dt-dialog--${size}`, inline && 'dt-dialog--inline', className);
  const body = [
    h('div', { key: 'h', className: 'dt-dialog__head' }, h('div', null, h('h2', { id: `${id}-t`, className: 'dt-dialog__title' }, title), text !== undefined ? h('p', { id: `${id}-d`, className: 'dt-dialog__text' }, text) : null),
      dismissible ? h('button', { type: 'button', className: 'dt-iconkey', 'aria-label': closeLabel, onClick: ask }, h(Icon, { name: 'x' })) : null),
    children !== undefined ? h('div', { key: 'b', className: 'dt-dialog__body' }, children) : null,
    footer !== undefined ? h('div', { key: 'f', className: 'dt-dialog__foot' }, footer) : null,
  ];
  if (inline) return h('section', { className: cls, 'aria-labelledby': `${id}-t`, ...rest }, body);
  if (!mounted) return null;
  return h('dialog', {
    ref, className: cls, 'aria-labelledby': `${id}-t`, 'aria-describedby': text !== undefined ? `${id}-d` : undefined,
    onCancel: (e) => { if (e.target !== ref.current) return; e.preventDefault(); if (dismissible) ask(); },
// closed by the browser itself, for example by a form with method="dialog"
    onClose: (e) => { if (e.target === ref.current && open && !ref.current.open) ask(); },
    // the press has to start and end on the backdrop, so dragging a text selection out of the panel does not close it
    onPointerDown: (e) => { pressed.current = onBackdrop(e) && !layerPresses.has(e.nativeEvent); },
    onClick: (e) => { const was = pressed.current; pressed.current = false; if (was && dismissible && onBackdrop(e)) ask(); }, ...rest,
  }, body);
}
export function Sheet({ side = 'right', ...rest }) { return h(Dialog, { side, ...rest }); }

