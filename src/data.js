import * as React from 'react';
import { useRef, useState, useId, useEffect, useMemo } from 'react';
import { useReducedMotion, useIso, cx, Button, Icon, useControlled, Checkbox, SlidingNumber } from './core.js';
import { Menu } from './aria.js';
import { useFlip, HUES } from './layers.js';

const h = React.createElement;
// A menu row standing in for a link: onSelect runs first and can stop the page load with preventDefault, as on the link itself.
const follow = (it, select) => { const e = { defaultPrevented: false, preventDefault() { e.defaultPrevented = true; } }; select(it, e); if (it.href && !e.defaultPrevented) window.location.assign(it.href); };

// ---------- SpotlightNav ----------
export function SpotlightNav({ items, current, onSelect, brand, action, label = 'Main', minWidth = 620, className, ...rest }) {
  const root = useRef(null); const list = useRef(null); const lamp = useRef(null); const els = useRef({}); const lit = useRef(false);
  const [hot, setHot] = useState(null); const [narrow, setNarrow] = useState(false); const reduced = useReducedMotion();
  useIso(() => {
    const el = root.current; if (!el) return undefined;
    const m = () => { const w = el.getBoundingClientRect().width; if (w) setNarrow(w < minWidth); }; m();
    if (!window.ResizeObserver) return undefined; const ro = new window.ResizeObserver(m); ro.observe(el); return () => ro.disconnect();
  }, [minWidth]);
  const at = hot !== null ? hot : current; const place = useRef(null); const spot = useRef('');
  place.current = (glide) => {
    const bar = lamp.current; const el = els.current[at]; if (!bar) { lit.current = false; return; }
    if (!el) { bar.removeAttribute('data-on'); lit.current = false; return; }
    const where = `${el.offsetLeft}/${el.offsetWidth}`; if (!glide && where === spot.current) return; spot.current = where;
    const first = bar.getBoundingClientRect(); bar.style.transition = 'none'; bar.style.width = `${el.offsetWidth}px`; bar.style.transform = `translateX(${el.offsetLeft}px)`;
    if (glide && lit.current && !reduced) { const last = bar.getBoundingClientRect(); if (last.width) { bar.style.transform = `translateX(${el.offsetLeft + first.left - last.left}px) scaleX(${first.width / last.width})`; bar.getBoundingClientRect(); } bar.style.transition = ''; bar.style.transform = `translateX(${el.offsetLeft}px)`; }
    bar.setAttribute('data-on', ''); lit.current = true;
  };
  useIso(() => { place.current(true); }, [at, narrow, reduced]);
  // labels change width when the web font arrives or the items change: the lamp follows without a glide
  useIso(() => {
    if (narrow || !list.current || !window.ResizeObserver) return undefined;
    const ro = new window.ResizeObserver(() => place.current(false)); Object.keys(els.current).forEach((k) => { if (els.current[k]) ro.observe(els.current[k]); });
    return () => ro.disconnect();
  }, [narrow, items]);
  const go = (it, e) => { if (it.onSelect) it.onSelect(e); if (onSelect) onSelect(it.id, e); };
  const link = (it) => {
    const p = { ref: (el) => { els.current[it.id] = el; }, className: 'dt-spot__link', 'aria-current': it.id === current ? 'page' : undefined, onPointerEnter: (e) => { if (e.pointerType === 'mouse') setHot(it.id); }, onFocus: () => setHot(it.id), onBlur: () => setHot(null), onClick: (e) => go(it, e) };
    return h('li', { key: it.id }, it.href ? h('a', { href: it.href, ...p }, it.label) : h('button', { type: 'button', ...p }, it.label));
  };
  return h('div', { ref: root, className: cx('dt-spot', className), ...rest }, brand !== undefined ? h('div', { className: 'dt-spot__brand' }, brand) : null,
    narrow ? null : h('nav', { 'aria-label': label, className: 'dt-spot__nav', onPointerLeave: () => setHot(null) }, h('ul', { ref: list, className: 'dt-spot__list' }, h('li', { ref: lamp, className: 'dt-spot__lamp', 'aria-hidden': 'true', role: 'presentation' }), items.map(link))),
    h('div', { className: 'dt-spot__end' }, action, narrow ? h(Menu, { label, align: 'end', trigger: h(Button, { size: 'sm', 'aria-label': 'Menu', className: 'dt-spot__menu' }, h(Icon, { name: 'menu' })), items: items.map((it) => ({ id: it.id, label: it.label, checked: it.id === current, onSelect: () => follow(it, go) })) }) : null));
}

// ---------- Breadcrumbs ----------
export function Breadcrumbs({ items, max = 4, onSelect, label = 'Breadcrumb', className, ...rest }) {
  const tail = Math.max(3, max) - 2; const folded = items.length > tail + 2 ? items.slice(1, items.length - tail) : [];
  const go = (it, e) => { if (onSelect) onSelect(it.id, e); };
  const crumb = (it, last) => (last ? h('span', { 'aria-current': 'page', className: 'dt-crumb dt-crumb--here' }, it.label) : it.href ? h('a', { href: it.href, className: 'dt-crumb', onClick: (e) => go(it, e) }, it.label) : h('button', { type: 'button', className: 'dt-crumb', onClick: (e) => go(it, e) }, it.label));
  const cells = folded.length ? [items[0], null, ...items.slice(items.length - tail)] : items;
  return h('nav', { 'aria-label': label, className: cx('dt-crumbs', className), ...rest }, h('ol', { className: 'dt-crumbs__list' }, cells.map((it, i) => h('li', { key: it ? it.id : 'fold', className: 'dt-crumbs__item' },
    it ? crumb(it, i === cells.length - 1) : h(Menu, { label: 'Pages in between', trigger: h('button', { type: 'button', className: 'dt-crumb', 'aria-label': `Show ${folded.length} more` }, h(Icon, { name: 'dots' })), items: folded.map((f) => ({ id: f.id, label: f.label, onSelect: () => follow(f, go) })) }),
    i < cells.length - 1 ? h(Icon, { name: 'chevron', size: 'sm', className: 'dt-crumbs__sep' }) : null))));
}

// ---------- Pagination ----------
export function Pagination({ page, count, onPageChange, label = 'Pages', className, ...rest }) {
  // always seven cells once there are more than seven pages, so the next key stays under the pointer
  const run = (from, to) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);
  const cells = count <= 7 ? run(1, count) : page <= 4 ? [...run(1, 5), 'gap-end', count] : page >= count - 3 ? [1, 'gap-start', ...run(count - 4, count)] : [1, 'gap-start', page - 1, page, page + 1, 'gap-end', count];
  const go = (n) => { if (onPageChange && n !== page && n >= 1 && n <= count) onPageChange(n); };
  // aria-disabled, not disabled: focus stays on the key when the last page is reached
  const step = (n, name, side) => h('button', { type: 'button', className: `dt-btn dt-btn--sm dt-page dt-page--${side}`, 'aria-label': name, 'aria-disabled': n < 1 || n > count ? 'true' : undefined, onClick: () => go(n) }, h('span', { className: 'dt-btn__face' }, h(Icon, { name: 'chevron' })));
  return h('nav', { 'aria-label': label, className: cx('dt-pages', className), ...rest }, step(page - 1, 'Previous page', 'prev'),
    cells.map((n) => (typeof n === 'string' ? h('span', { key: n, className: 'dt-pages__gap', 'aria-hidden': 'true' }, '…') : h('button', { key: n, type: 'button', className: 'dt-btn dt-btn--sm dt-page', 'aria-label': `Page ${n}`, 'aria-current': n === page ? 'page' : undefined, onClick: () => go(n) }, h('span', { className: 'dt-btn__face' }, n)))),
    step(page + 1, 'Next page', 'next'));
}

// ---------- Accordion ----------
export function Accordion({ items, defaultOpen = [], multiple = false, as = 'h3', className, ...rest }) {
  const [open, setOpen] = useState(() => new Set([].concat(defaultOpen))); const root = useRef(null); const id = useId(); const pressed = useRef({});
  useFlip(root, Array.from(open).join('|'));
  const toggle = (k) => { pressed.current[k] = true; setOpen((was) => { const next = new Set(multiple ? was : []); if (was.has(k)) next.delete(k); else next.add(k); return next; }); };
  return h('div', { ref: root, className: cx('dt-acc', className), ...rest }, items.map((it) => { const on = open.has(it.id); return h('div', { key: it.id, 'data-flip-id': it.id, className: 'dt-acc__item', 'data-open': on ? '' : undefined },
    h(as, { className: 'dt-acc__head' }, h('button', { type: 'button', id: `${id}-${it.id}-b`, 'aria-expanded': on ? 'true' : 'false', 'aria-controls': `${id}-${it.id}`, className: 'dt-acc__btn', onClick: () => toggle(it.id) }, h('span', null, it.title), h('span', { className: 'dt-acc__sign', 'aria-hidden': 'true' }, h('span', null), h('span', null)))),
    h('div', { id: `${id}-${it.id}`, role: 'region', 'aria-labelledby': `${id}-${it.id}-b`, hidden: !on, 'data-reveal': on && pressed.current[it.id] ? '' : undefined, className: 'dt-acc__panel' }, h('div', { className: 'dt-acc__inner' }, it.content))); }));
}

// ---------- Avatar ----------
const hueOf = (name) => { let n = 0; for (const c of String(name)) n = (n * 31 + c.codePointAt(0)) % 9973; return HUES[n % (HUES.length - 1)]; };
const initials = (name) => { const w = String(name).trim().split(/\s+/); return (w.length > 1 ? [Array.from(w[0])[0], Array.from(w[w.length - 1])[0]] : Array.from(w[0] || '').slice(0, 2)).join('').toUpperCase(); };
export function Avatar({ name, src, hue, size = 'md', className, ...rest }) {
  const [broken, setBroken] = useState(null); // the address that failed, so a new one is tried again
  return h('span', { role: 'img', 'aria-label': name, 'data-accent': hue || hueOf(name), className: cx('dt-avatar', size !== 'md' && `dt-avatar--${size}`, className), ...rest }, src && broken !== src ? h('img', { src, alt: '', onError: () => setBroken(src) }) : h('span', { 'aria-hidden': 'true' }, initials(name)));
}
export function AvatarGroup({ people, max = 4, size = 'md', label, className, ...rest }) {
  const shown = people.length > max ? people.slice(0, max) : people; const more = people.length - shown.length;
  return h('ul', { className: cx('dt-avatars', size === 'sm' && 'dt-avatars--sm', className), 'aria-label': label, ...rest }, shown.map((p, i) => h('li', { key: `${p.name}-${i}` }, h(Avatar, { size, ...p }))), more ? h('li', { key: 'more' }, h('span', { className: cx('dt-avatar dt-avatar--more', size !== 'md' && `dt-avatar--${size}`), role: 'img', 'aria-label': `${more} more` }, `+${more}`)) : null);
}

// ---------- Table ----------
export function Table({ columns, rows, rowKey = 'id', caption, defaultSort, selectable = false, selected, defaultSelected = [], onSelectedChange, emptyText = 'Nothing here yet', className, ...rest }) {
  const [sort, setSort] = useState(defaultSort || null); const [sel, setSel] = useControlled(selected, defaultSelected, onSelectedChange); const body = useRef(null);
  const list = useMemo(() => { if (!sort) return rows; const col = columns.find((c) => c.key === sort.key) || {}; const get = col.sortValue || ((r) => r[sort.key]); const way = sort.dir === 'desc' ? -1 : 1; const blank = (v) => v === undefined || v === null || v === '';
    // equal rows keep their order both ways; blanks stay at the end both ways
    return [...rows].sort((a, b) => { const x = get(a), y = get(b); if (blank(x) || blank(y)) return blank(x) - blank(y); return way * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })); }); }, [rows, columns, sort]);
  useFlip(body, list.map((r) => r[rowKey]).join('|'));
  const by = (key) => setSort((s) => ({ key, dir: s && s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }));
  const all = rows.length > 0 && rows.every((r) => sel.includes(r[rowKey])); const some = rows.some((r) => sel.includes(r[rowKey]));
  const cell = (c) => cx(c.align === 'end' && 'dt-table__end');
  return h('div', { className: cx('dt-table-wrap', className), tabIndex: 0, role: 'region', 'aria-label': typeof caption === 'string' ? caption : 'Table', ...rest }, h('table', { className: 'dt-table' }, caption !== undefined ? h('caption', { className: 'dt-sr' }, caption) : null,
    h('thead', null, h('tr', null, selectable ? h('th', { scope: 'col', className: 'dt-table__pick' }, h(Checkbox, { 'aria-label': 'Select every row', checked: all ? true : some ? 'mixed' : false, onCheckedChange: () => setSel(all ? [] : rows.map((r) => r[rowKey])) })) : null,
      columns.map((c) => h('th', { key: c.key, scope: 'col', className: cell(c), 'aria-sort': sort && sort.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined }, c.sortable ? h('button', { type: 'button', className: 'dt-table__sort', 'data-dir': sort && sort.key === c.key ? sort.dir : undefined, onClick: () => by(c.key) }, h('span', null, c.label), h(Icon, { name: 'chevron', size: 'sm' })) : c.label)))),
    h('tbody', { ref: body }, list.length ? list.map((r) => { const k = r[rowKey]; const on = sel.includes(k); return h('tr', { key: k, 'data-flip-id': k, 'data-selected': on ? '' : undefined }, selectable ? h('td', { className: 'dt-table__pick' }, h(Checkbox, { 'aria-label': `Select ${r[columns[0].key]}`, checked: on, onCheckedChange: (v) => setSel(v ? [...sel, k] : sel.filter((x) => x !== k)) })) : null,
      columns.map((c, i) => h(i ? 'td' : 'th', { key: c.key, scope: i ? undefined : 'row', className: cell(c) }, c.render ? c.render(r) : r[c.key]))); }) : h('tr', null, h('td', { colSpan: columns.length + (selectable ? 1 : 0), className: 'dt-table__empty' }, emptyText)))));
}

// ---------- Alert, EmptyState, Skeleton, Stat ----------
const ALERT = { info: ['info', 'Note'], success: ['check', 'Done'], warning: ['alert', 'Warning'], destructive: ['alert', 'Error'] };
export function Alert({ tone = 'info', title, action, onDismiss, dismissLabel = 'Dismiss', className, children, ...rest }) {
  const [icon, word] = ALERT[tone] || ALERT.info;
  return h('div', { role: tone === 'destructive' ? 'alert' : 'status', className: cx('dt-alert', `dt-alert--${tone}`, className), ...rest }, h(Icon, { name: icon, className: 'dt-alert__icon' }), h('div', { className: 'dt-alert__body' }, h('p', { className: 'dt-alert__title' }, h('span', { className: 'dt-sr' }, `${word}: `), title), children !== undefined ? h('div', { className: 'dt-alert__text' }, children) : null, action !== undefined ? h('div', { className: 'dt-alert__action' }, action) : null),
    onDismiss ? h('button', { type: 'button', className: 'dt-iconkey', 'aria-label': dismissLabel, onClick: onDismiss }, h(Icon, { name: 'x' })) : null);
}
export function EmptyState({ title, text, action, icon = 'inbox', className, ...rest }) {
  return h('div', { className: cx('dt-empty', className), ...rest }, h('span', { className: 'dt-empty__tray', 'aria-hidden': 'true' }, [0, 1, 2, 3, 4].map((i) => h('span', { key: i, className: i === 2 ? 'dt-empty__slot' : 'dt-empty__key' }, i === 2 ? h(Icon, { name: icon }) : null))),
    h('p', { className: 'dt-empty__title' }, title), text !== undefined ? h('p', { className: 'dt-empty__text' }, text) : null, action !== undefined ? h('div', { className: 'dt-empty__action' }, action) : null);
}
export function Skeleton({ variant = 'text', lines = 3, rows = 3, label = 'Loading', className, ...rest }) {
  let n = 0; const bar = (w, tall) => h('span', { key: n, className: cx('dt-skel__bar', tall && 'dt-skel__bar--title'), style: { '--dt-step': n++, width: w } });
  const body = variant === 'row' ? Array.from({ length: rows }, (_, i) => h('span', { key: `r${i}`, className: 'dt-skel__row' }, h('span', { className: 'dt-skel__bar dt-skel__tile', style: { '--dt-step': n } }), h('span', { className: 'dt-skel__col' }, bar(['55%', '42%', '63%'][i % 3]), bar(['80%', '71%', '58%'][i % 3])))) : [variant === 'card' ? bar('60%', true) : null, ...Array.from({ length: lines }, (_, i) => bar(i === lines - 1 ? '64%' : ['100%', '94%', '97%'][i % 3]))];
  return h('span', { role: 'status', className: cx('dt-skel', variant === 'card' && 'dt-skel--card', className), ...rest }, h('span', { className: 'dt-sr' }, label), body);
}
export function Stat({ label, value, format, prefix, suffix, change, compare, good, className, ...rest }) {
  const up = change > 0; const flat = !change; const tone = flat || good === undefined ? 'neutral' : (good === 'up') === up ? 'success' : 'destructive';
  return h('div', { className: cx('dt-stat', className), ...rest }, h('p', { className: 'dt-stat__label' }, label), h('p', { className: 'dt-stat__value' }, h(SlidingNumber, { value, format, prefix, suffix })),
    change !== undefined ? h('p', { className: 'dt-stat__change' }, h('span', { className: `dt-stat__delta dt-stat__delta--${tone}` }, flat ? 'No change' : `${up ? '+' : '−'}${Math.abs(change)}%`), compare !== undefined ? ` ${compare}` : null) : null);
}

// ---------- LabelRows ----------
// Two columns shared by every row, so the words start right beside the longest label.
export function LabelRows({ items, label, className, ...rest }) {
  return h('ul', { 'aria-label': label, className: cx('dt-rows', className), ...rest }, items.map((it, i) => h('li', { key: it.id !== undefined ? it.id : i }, it.label !== undefined ? h('span', { className: 'dt-rows__label' }, it.label) : null, h('span', { className: 'dt-rows__text' }, it.text))));
}
