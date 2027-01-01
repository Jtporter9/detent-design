import * as React from 'react';
import { useId, useState, useRef } from 'react';
import { cx, KineticText, Icon, useControlled, Tabs, SlidingNumber, Button, clamp, useReducedMotion, useIso } from './core.js';
import { mod, useEscape } from './layers.js';
import { Avatar, Accordion } from './data.js';
import { useArrival } from './charts.js';

const h = React.createElement;
// ====================================================================================
// Marketing blocks
// ====================================================================================
function BlockHead({ title, text, as = 'h2', id, className }) { return title === undefined && text === undefined ? null : h('div', { className: cx('dt-block__head', className) }, title !== undefined ? h(as, { id, className: 'dt-block__title' }, title) : null, text !== undefined ? h('p', { className: 'dt-block__text' }, text) : null); }
const Block = React.forwardRef(function Block({ kind, title, text, className, children, headAs, noHead, ...rest }, ref) { const id = useId(); return h('section', { ref, className: cx('dt-block', `dt-${kind}`, className), 'aria-labelledby': title !== undefined ? id : undefined, ...rest }, h('div', { className: 'dt-block__in' }, noHead ? null : h(BlockHead, { title, text, id, as: headAs }), typeof children === 'function' ? children(id) : children)); });

// ---------- Hero ----------
export function Hero({ title, text, actions, media, layout = 'split', flip = false, animate = true, as = 'h1', className, children, ...rest }) {
  const from = layout === 'split' ? (flip ? 'right' : 'left') : 'bottom';
  const words = typeof title === 'string' && animate ? h(KineticText, { text: title, as, className: 'dt-hero__title' }) : h(as, { className: 'dt-hero__title' }, title);
  const pic = media === undefined ? null : h('div', { className: 'dt-hero__media', 'data-from': from }, h('div', null, media));
  return h('section', { className: cx('dt-block dt-hero', className), 'data-layout': media === undefined ? 'plain' : layout, 'data-flip': flip ? '' : undefined, 'data-play': animate ? '' : undefined, ...rest }, h('div', { className: 'dt-block__in dt-hero__in' }, layout === 'cover' ? pic : null, h('div', { className: 'dt-hero__copy' }, words, text !== undefined ? h('p', { className: 'dt-hero__text' }, text) : null, actions !== undefined ? h('div', { className: 'dt-hero__actions' }, actions) : null, children), layout === 'cover' ? null : pic));
}

// ---------- FeatureGrid ----------
export function FeatureGrid({ title, text, items, columns = 3, headAs, className, ...rest }) {
  const lead = items.find((i) => i.media !== undefined); const others = items.filter((i) => i !== lead); const H = headAs === 'h3' ? 'h4' : 'h3';
  const one = (i, big) => h('li', { key: i.id || String(i.title), className: big ? 'dt-feat__lead' : 'dt-feat__item' }, big ? h('div', { className: 'dt-feat__media' }, i.media) : i.icon ? h(Icon, { name: i.icon, className: 'dt-feat__icon' }) : null, h('div', null, h(H, { className: 'dt-feat__title' }, i.title), h('p', { className: 'dt-feat__text' }, i.text), i.href ? h('a', { href: i.href, className: 'dt-link' }, i.linkText || 'Read more', h('span', { className: 'dt-sr' }, typeof i.title === 'string' ? `: ${i.title}` : '')) : null));
  return h(Block, { kind: 'feat', title, text, headAs, className, ...rest }, h('ul', { className: 'dt-feat__list', 'data-lead': lead ? '' : undefined, style: { '--dt-n': columns } }, lead ? one(lead, true) : null, others.map((i) => one(i, false))));
}

// ---------- Pricing ----------
export function Pricing({ title, text, plans, periods, period, defaultPeriod, onPeriodChange, currency = 'USD', locale, compare, compareLabel = 'Compare the plans', footnote, headAs, className, ...rest }) {
  const [now, setNow] = useControlled(period, defaultPeriod || (periods && periods[0].value), onPeriodChange); const cur = periods && periods.find((p) => p.value === now); const H = headAs === 'h3' ? 'h4' : 'h3';
  const cell = (v) => (v === true ? [h(Icon, { key: 'i', name: 'check' }), h('span', { key: 's', className: 'dt-sr' }, 'Yes')] : v === false || v === undefined ? [h('span', { key: 'i', 'aria-hidden': 'true', className: 'dt-price__no' }, h(Icon, { name: 'minus' })), h('span', { key: 's', className: 'dt-sr' }, 'No')] : v);
  return h(Block, { kind: 'price', title, text, headAs, className, ...rest }, periods ? h('div', { className: 'dt-price__period' }, h(Tabs, { label: 'Billing period', value: now, onValueChange: setNow, items: periods.map((p) => ({ value: p.value, label: p.label })) }), cur && cur.note ? h('span', { className: 'dt-price__save' }, cur.note) : null) : null,
    h('ul', { className: 'dt-price__plans', style: { '--dt-n': plans.length } }, plans.map((p) => { const amount = p.price && typeof p.price === 'object' ? p.price[now] : p.price; return h('li', { key: p.id || p.name, className: 'dt-price__plan', 'data-featured': p.featured ? '' : undefined },
      h('div', { className: 'dt-price__top' }, h(H, { className: 'dt-price__name' }, p.name, p.note !== undefined ? h('span', { className: 'dt-price__note' }, p.note) : null), h('p', { className: 'dt-price__for' }, p.text)),
      h('p', { className: 'dt-price__sum' }, typeof amount === 'number' ? h(SlidingNumber, { value: amount, locale, format: { style: 'currency', currency, maximumFractionDigits: Number.isInteger(amount) ? 0 : 2, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 } }) : h('span', null, amount), (p.per || (cur && cur.per)) && typeof amount === 'number' ? h('span', { className: 'dt-price__per' }, p.per || cur.per) : null),
      h('div', { className: 'dt-price__act' }, p.action || h(Button, { block: true, variant: p.featured ? 'primary' : 'secondary', href: p.href, onClick: p.onSelect }, p.actionLabel || `Choose ${p.name}`)), h('ul', { className: 'dt-price__list' }, (p.features || []).map((f, i) => h('li', { key: i }, h(Icon, { name: 'check', size: 'sm' }), h('span', null, f))))); })),
    compare ? h('div', { className: 'dt-price__compare', tabIndex: 0, role: 'region', 'aria-label': compareLabel }, h('table', { className: 'dt-table' }, h('caption', { className: 'dt-price__cap' }, compareLabel), h('thead', null, h('tr', null, h('td', null), plans.map((p) => h('th', { key: p.name, scope: 'col' }, p.name)))), h('tbody', null, compare.map((r) => h('tr', { key: r.label }, h('th', { scope: 'row' }, r.label), plans.map((p, i) => h('td', { key: p.name }, cell(r.values[i])))))))) : null, footnote !== undefined ? h('p', { className: 'dt-price__foot' }, footnote) : null);
}

// ---------- Testimonials ----------
export function Testimonials({ title, text, quotes, headAs, className, ...rest }) {
  const [at, setAt] = useState(0); const id = useId(); const picked = useRef(false); const refs = useRef([]); const n = quotes.length; const go = (i) => { picked.current = true; setAt(i); };
  const onKeyDown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; const to = d ? mod(at + d, n) : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1; if (to < 0) return; e.preventDefault(); go(to); refs.current[to].focus(); };
  return h(Block, { kind: 'quote', title, text, headAs, className, ...rest }, h('div', { className: 'dt-quote__stage' }, quotes.map((q, i) => h('figure', { key: q.id || i, id: `${id}-${i}`, role: n > 1 ? 'tabpanel' : undefined, 'aria-labelledby': n > 1 ? `${id}-${i}-t` : undefined, 'data-on': i === at ? '' : undefined, 'data-play': picked.current ? '' : undefined, 'aria-hidden': i === at ? undefined : 'true', className: 'dt-quote__item' }, h('blockquote', null, h('p', null, q.quote)), n > 1 ? null : h('figcaption', { className: 'dt-quote__who' }, h(Avatar, { name: q.name, src: q.src }), h('span', null, h('strong', null, q.name), h('span', null, q.role)))))),
    n > 1 ? h('div', { role: 'tablist', 'aria-label': 'Who said it', className: 'dt-quote__tabs', onKeyDown }, quotes.map((q, i) => h('button', { key: q.id || i, ref: (el) => { refs.current[i] = el; }, type: 'button', role: 'tab', id: `${id}-${i}-t`, 'aria-selected': i === at ? 'true' : 'false', 'aria-controls': `${id}-${i}`, tabIndex: i === at ? 0 : -1, className: 'dt-quote__tab', onClick: () => go(i) }, h(Avatar, { name: q.name, src: q.src }), h('span', null, h('strong', null, q.name), h('span', null, q.role))))) : null);
}

// ---------- LogoRow, Faq, Footer ----------
export function LogoRow({ title, logos, className, ...rest }) {
  return h(Block, { kind: 'logos', className, 'aria-label': typeof title === 'string' ? title : 'Logos', ...rest }, title !== undefined ? h('p', { className: 'dt-logos__title' }, title) : null, h('ul', { className: 'dt-logos__row' }, logos.map((l) => { const mark = l.src ? h('img', { src: l.src, alt: l.name, loading: 'lazy' }) : l.mark || h('span', null, l.name); return h('li', { key: l.name }, l.href ? h('a', { href: l.href }, mark) : mark); })));
}
export function Faq({ title, text, items, action, defaultOpen, headAs, className, ...rest }) {
  return h(Block, { kind: 'faq', title, text, headAs, noHead: true, className, ...rest }, (id) => [h('div', { key: 'h', className: 'dt-faq__side' }, h(BlockHead, { title, text, id, as: headAs }), action || null), h(Accordion, { key: 'a', items: items.map((i, k) => ({ id: i.id || String(k), title: i.question, content: i.answer })), defaultOpen: defaultOpen || [], as: headAs === 'h3' ? 'h4' : 'h3' })]);
}
export function Footer({ brand, text, columns = [], action, legal, links = [], className, ...rest }) {
  const link = (l) => h('li', { key: l.label }, h('a', { href: l.href || '#', className: 'dt-foot__link', onClick: l.onClick }, l.label));
  return h('footer', { className: cx('dt-block dt-foot', className), ...rest }, h('div', { className: 'dt-block__in' }, h('div', { className: 'dt-foot__top' }, h('div', { className: 'dt-foot__brand' }, h('div', { className: 'dt-foot__name' }, brand), text !== undefined ? h('p', null, text) : null, action || null), columns.map((c) => h('nav', { key: c.title, 'aria-label': c.title }, h('p', { className: 'dt-foot__title' }, c.title), h('ul', null, c.links.map(link))))), legal !== undefined || links.length ? h('div', { className: 'dt-foot__end' }, h('p', null, legal), links.length ? h('ul', null, links.map(link)) : null) : null));
}

// ---------- BeforeAfter ----------
export function BeforeAfter({ before, after, beforeLabel = 'Before', afterLabel = 'After', defaultValue = 50, ratio = '3 / 2', label = 'Compare before and after', caption, className, ...rest }) {
  const box = useRef(null); const [at, setAt] = useState(defaultValue); const [held, setHeld] = useState(false); const state = useArrival(box, { amount: 0.5 }); const v = state === 'wait' ? 88 : at; const pic = (p) => (typeof p === 'string' ? h('img', { src: p, alt: '', draggable: false }) : p);
  const set = (e) => { const r = box.current.getBoundingClientRect(); const x = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100); setAt(x); };
  return h('figure', { className: cx('dt-ba', className), ...rest }, h('div', { ref: box, className: 'dt-ba__box', 'data-held': held ? '' : undefined, style: { aspectRatio: ratio, '--dt-x': `${v}%` }, onPointerDown: (e) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') e.preventDefault(); box.current.querySelector('input').focus({ preventScroll: true }); if (e.target.closest('.dt-ba__bar')) setHeld(true); else set(e); }, onPointerMove: (e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) { if (!held) setHeld(true); set(e); } }, onLostPointerCapture: () => setHeld(false) },
    h('div', { className: 'dt-ba__pic' }, pic(after)), h('div', { className: 'dt-ba__pic dt-ba__pic--before' }, pic(before)), h('span', { className: 'dt-ba__tag', 'data-off': v < 18 ? '' : undefined }, beforeLabel), h('span', { className: 'dt-ba__tag dt-ba__tag--after', 'data-off': v > 82 ? '' : undefined }, afterLabel),
    h('input', { type: 'range', className: 'dt-ba__range', min: 0, max: 100, step: 5, value: Math.round(at), 'aria-label': label, 'aria-valuetext': `${Math.round(at)}% ${beforeLabel}`, onChange: (e) => setAt(Number(e.target.value)) }), h('div', { className: 'dt-ba__slide', 'aria-hidden': 'true' }, h('div', { className: 'dt-ba__bar' }, h('span', null, h(Icon, { name: 'back', size: 'sm' }), h(Icon, { name: 'next', size: 'sm' }))))), caption !== undefined ? h('figcaption', null, caption) : null);
}

// ---------- Gallery ----------
export function Gallery({ title, text, items, rowHeight = 220, headAs, className, ...rest }) {
  const [at, setAt] = useState(-1); const dlg = useRef(null); const thumbs = useRef([]); const reduced = useReducedMotion(); const from = useRef(null); const dir = useRef(0); const swipe = useRef(null); const open = at >= 0; const n = items.length;
  const pic = (it, big) => (it.src ? h('img', { src: big && it.full ? it.full : it.src, alt: it.alt || '', loading: big ? undefined : 'lazy', decoding: 'async', draggable: false }) : it.media);
  const show = (i) => { const el = thumbs.current[i]; from.current = el ? el.getBoundingClientRect() : null; dir.current = 0; setAt(i); }; const go = (d) => { from.current = null; dir.current = d; setAt((i) => mod(i + d, n)); };
  const close = () => { const i = at; const d = dlg.current; const el = thumbs.current[i]; const big = d && d.querySelector('.dt-box__pic'); const done = () => { if (d && d.open) d.close(); setAt(-1); if (el) el.focus({ preventScroll: true }); }; if (reduced || !d || !el || !big || !big.animate) { done(); return; } el.scrollIntoView({ block: 'nearest' }); const a = el.getBoundingClientRect(), b = big.getBoundingClientRect(); d.setAttribute('data-leaving', ''); const m = big.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width})`, opacity: 0.4 }], { duration: 200, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' }); m.onfinish = done; };
  useIso(() => { const d = dlg.current; if (!open || !d) return undefined; if (!d.open) d.showModal(); const was = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; return () => { document.documentElement.style.overflow = was; }; }, [open]);
  useIso(() => {
    const big = open && dlg.current.querySelector('.dt-box__pic'); if (!big || reduced || !big.animate) return; const ease = window.getComputedStyle(big).getPropertyValue('--dt-spring-glide').trim() || 'ease-out'; const run = (kf) => { try { big.animate(kf, { duration: 420, easing: ease }); } catch (err) { big.animate(kf, { duration: 280, easing: 'ease-out' }); } };
    if (from.current) { const a = from.current, b = big.getBoundingClientRect(); from.current = null; run([{ transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / Math.max(1, b.width)})` }, { transform: 'none' }]); } else if (dir.current) run([{ opacity: 0, transform: `translateX(${dir.current * 40}px)` }, { opacity: 1, transform: 'none' }]);
  }, [at]);
  useEscape(open, close); const it = items[at];
  return h(Block, { kind: 'gal', title, text, headAs, className, ...rest }, h('ul', { className: 'dt-gal__rows', style: { '--dt-h': `${rowHeight}px` } }, items.map((g, i) => { const r = g.ratio || 1.5; return h('li', { key: g.id || i, style: { '--dt-r': r } }, h('button', { type: 'button', ref: (el) => { thumbs.current[i] = el; }, className: 'dt-gal__thumb', style: { aspectRatio: String(r) }, 'aria-label': `Open ${g.alt || g.caption || `photo ${i + 1}`}`, onClick: () => show(i) }, pic(g, false))); })),
    open ? h('dialog', { ref: dlg, className: 'dt-box', 'aria-label': 'Photo viewer', onCancel: (e) => { e.preventDefault(); close(); }, onKeyDown: (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && n > 1) { e.preventDefault(); go(d); } }, onClick: (e) => { if (!e.target.closest('.dt-box__pic, button, .dt-box__foot')) close(); } },
      h('div', { className: 'dt-box__head' }, h('span', { 'aria-live': 'polite' }, `${at + 1} of ${n}`), h('button', { type: 'button', className: 'dt-iconkey', 'aria-label': 'Close', autoFocus: true, onClick: close }, h(Icon, { name: 'x' }))),
      h('div', { className: 'dt-box__mid', onPointerDown: (e) => { swipe.current = [e.clientX, e.clientY]; }, onPointerUp: (e) => { const s = swipe.current; swipe.current = null; if (!s || n < 2) return; const dx = e.clientX - s[0]; if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - s[1]) * 1.5) go(dx < 0 ? 1 : -1); } }, h('div', { key: at, className: 'dt-box__pic', role: it.src ? undefined : 'img', 'aria-label': it.src ? undefined : it.alt, style: { '--dt-r': it.ratio || 1.5 } }, pic(it, true)), n > 1 ? [h('button', { key: 'p', type: 'button', className: 'dt-box__nav', 'aria-label': 'Previous photo', onClick: () => go(-1) }, h(Icon, { name: 'back' })), h('button', { key: 'n', type: 'button', className: 'dt-box__nav dt-box__nav--next', 'aria-label': 'Next photo', onClick: () => go(1) }, h(Icon, { name: 'next' }))] : null), h('p', { className: 'dt-box__foot' }, it.caption || '')) : null);
}
