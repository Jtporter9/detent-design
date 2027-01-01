import * as React from 'react';
import { useState, useRef, useEffect, useId } from 'react';
import { useControlled, cx, Icon, clamp, Loader, Stepper, Button, useReducedMotion, useIso, RM_QUERY, Badge } from './core.js';
import { useRoving } from './inputs.js';
import { Alert, Avatar } from './data.js';

const h = React.createElement;
// ====================================================================================
// App set: dates, search, long forms, sorting, boards, activity, chat
// ====================================================================================

export function TimeSlots({ label = 'Choose a time', slots, value, defaultValue, onValueChange, emptyText = 'No times left on this day', name, className, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const list = slots.map((s) => (typeof s === 'string' ? { value: s } : s)); const id = useId();
  const free = list.filter((s) => !s.disabled).map((s) => s.value); const rove = useRoving(free, picked, setPicked);
  return h('div', { className: cx('dt-field', className), ...rest }, h('span', { id, className: 'dt-field__label' }, label),
    list.length ? h('div', { role: 'radiogroup', 'aria-labelledby': id, className: 'dt-slots', onKeyDown: rove.onKeyDown }, list.map((s) => h('button', { key: s.value, type: 'button', role: 'radio', disabled: s.disabled, 'aria-checked': s.value === picked ? 'true' : 'false', tabIndex: s.disabled ? -1 : rove.tab(s.value), ref: (el) => { rove.refs.current[s.value] = el; }, className: 'dt-slot', onClick: () => setPicked(s.value) }, s.label || s.value))) : h('p', { className: 'dt-field__msg' }, emptyText),
    name ? h('input', { type: 'hidden', name, value: picked || '' }) : null);
}

// ---------- FormSteps ----------
export function FormSteps({ steps, onSubmit, submitLabel = 'Send', nextLabel = 'Next', backLabel = 'Back', done, label = 'Form', className, ...rest }) {
  const [at, setAt] = useState(0); const [dir, setDir] = useState(0); const [state, setState] = useState('idle'); const [error, setError] = useState(''); const form = useRef(null); const heads = useRef([]); const moved = useRef(false); const n = steps.length;
  useEffect(() => { if (moved.current && heads.current[at]) heads.current[at].focus(); }, [at]); useEffect(() => { if (state === 'sent' && heads.current.done) heads.current.done.focus(); }, [state]);
  const go = (i) => { setError(''); moved.current = true; setDir(i > at ? 1 : -1); setAt(i); };
  const submit = async (e) => {
    e.preventDefault(); if (state === 'loading') return; const box = form.current.querySelector(`[data-form-step="${at}"]`); const wrong = Array.from(box.querySelectorAll('input, select, textarea')).find((el) => !el.checkValidity()); if (wrong) { wrong.reportValidity(); return; }
    const data = new window.FormData(form.current); setError('');
    try {
      if (steps[at].validate) { const r = await steps[at].validate(data); if (typeof r === 'string' && r) { setError(r); return; } }
      if (at < n - 1) { go(at + 1); return; } setState('loading'); if (onSubmit) await onSubmit(data); setState(done !== undefined ? 'sent' : 'idle');
    } catch (err) { setState('idle'); setError((err && err.message) || 'That did not go through. Try again.'); }
  };
  if (state === 'sent') return h('div', { className: cx('dt-form', className), ...rest }, h('div', { className: 'dt-form__done', tabIndex: -1, ref: (el) => { heads.current.done = el; } }, done));
  return h('form', { ref: form, noValidate: true, 'aria-label': label, className: cx('dt-form', className), onSubmit: submit, ...rest }, h(Stepper, { steps: steps.map((s) => ({ label: s.label })), current: at, onStepChange: (i) => { if (i < at) go(i); }, label: `${label}: steps` }),
    h('div', { className: 'dt-form__clip' }, steps.map((s, i) => h('div', { key: s.id || i, 'data-form-step': i, hidden: i !== at, className: 'dt-form__step', style: { '--dt-dir': dir }, role: 'group', 'aria-labelledby': `dt-fs-${i}` }, h('h3', { id: `dt-fs-${i}`, tabIndex: -1, ref: (el) => { heads.current[i] = el; }, className: 'dt-form__title' }, s.title || s.label, h('span', { className: 'dt-sr' }, `, step ${i + 1} of ${n}`)), s.text !== undefined ? h('p', { className: 'dt-form__text' }, s.text) : null, h('div', { className: 'dt-form__fields' }, s.content)))),
    error ? h(Alert, { tone: 'destructive', title: error }) : null,
    h('div', { className: 'dt-form__foot' }, at > 0 ? h(Button, { variant: 'ghost', onClick: () => go(at - 1) }, backLabel) : h('span', null), h(Button, { type: 'submit', variant: 'primary', state: state === 'loading' ? 'loading' : undefined, loadingLabel: 'Sending' }, at === n - 1 ? submitLabel : nextLabel)));
}

// ---------- sorting: one engine under SortableList and Board ----------
// groups: [{ id, ids }]. A lifted copy follows the pointer while the rest make room; nothing is committed until it is dropped.
function useSorter({ groups, commit, nameOf, groupName, lockX = false }) {
  const root = useRef(null); const [plan, setPlan] = useState(null); const [held, setHeld] = useState(null); const [said, setSaid] = useState(''); const reduced = useReducedMotion(); const last = useRef(null); const live = useRef({}); const focus = useRef(null);
  const now = plan || groups; live.current = { groups, plan: now, commit, nameOf, groupName, reduced };
  const where = (p, id) => { const g = p.findIndex((x) => x.ids.includes(id)); return [g, g < 0 ? -1 : p[g].ids.indexOf(id)]; };
  const put = (p, id, g, i) => p.map((x, k) => { const ids = x.ids.filter((v) => v !== id); if (k === g) ids.splice(clamp(i, 0, ids.length), 0, id); return { ...x, ids }; });
  const same = (a, b) => a.every((x, i) => x.ids.join('|') === b[i].ids.join('|'));
  const els = () => Array.from(root.current.querySelectorAll('[data-sort-id]'));
  // every other card glides to its new place, across columns too
  useIso(() => {
    if (!root.current) return; const base = root.current.getBoundingClientRect(); const was = last.current; const at = {}; const ease = window.getComputedStyle(root.current).getPropertyValue('--dt-spring-glide').trim() || 'ease-out';
    els().forEach((el) => {
      const id = el.dataset.sortId; const t = window.getComputedStyle(el).transform; const m = t && t !== 'none' ? new window.DOMMatrix(t) : { e: 0, f: 0 }; (el.getAnimations ? el.getAnimations() : []).forEach((a) => { if (a.id === 'dt-sort') a.cancel(); });
      const r = el.getBoundingClientRect(); const sc = el.closest('[data-sort-scroll]'); const p = [r.left - base.left + (sc ? sc.scrollLeft : 0), r.top - base.top]; at[id] = p; if (!was || !was[id] || reduced || (held && held.id === id && !held.kb) || !el.animate) return;
      const dx = was[id][0] + m.e - p[0]; const dy = was[id][1] + m.f - p[1]; if (Math.abs(dx) + Math.abs(dy) < 1) return;
      const kf = [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }]; let a; try { a = el.animate(kf, { duration: 420, easing: ease }); } catch (err) { a = el.animate(kf, { duration: 300, easing: 'ease-out' }); } a.id = 'dt-sort';
    }); last.current = at;
    if (focus.current) { const el = els().find((x) => x.dataset.sortId === focus.current); const k = el && (el.querySelector('[data-sort-handle]') || el); if (k && document.activeElement !== k) k.focus({ preventScroll: false }); focus.current = null; }
  }, [now.map((g) => `${g.id}:${g.ids.join('|')}`).join('/'), !!held]);
  const place = (g, i) => `${groupName ? `${groupName(live.current.plan[g].id)}, ` : ''}position ${i + 1} of ${live.current.plan[g].ids.length}`;
  const finish = (id, p) => { const L = live.current; const [g, i] = where(p, id); if (!same(p, L.groups)) L.commit(id, p[g].id, i, p); setPlan(null); setHeld(null); setSaid(`${L.nameOf(id)} dropped, ${place(g, i)}`); };
  const stop = useRef(null); useEffect(() => () => { if (stop.current) stop.current(); }, []);

  const onPointerDown = (e, id) => {
    if (e.button || !e.isPrimary || held || stop.current) return; const el = els().find((x) => x.dataset.sortId === id); const onHandle = !!e.target.closest('[data-sort-handle]'); if (!onHandle && e.target.closest('a, button, input, select, textarea, [role="button"]') && e.target.closest('a, button, input, select, textarea, [role="button"]') !== el) return;
    const touch = e.pointerType !== 'mouse' && !onHandle; const x0 = e.clientX, y0 = e.clientY; let px = x0, py = y0, ghost = null, box = null, frame = 0, timer = 0, plan1 = live.current.groups;
    const lift = () => {
      const r = el.getBoundingClientRect(); box = { dx: x0 - r.left, dy: y0 - r.top, w: r.width, h: r.height, x: r.left }; ghost = document.createElement('div'); ghost.className = 'dt-lift'; ghost.setAttribute('aria-hidden', 'true'); ghost.inert = true; const c = el.cloneNode(true); c.removeAttribute('data-sort-id'); c.removeAttribute('id'); c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id')); const inner = document.createElement(el.tagName === 'LI' ? 'ul' : 'div'); inner.className = 'dt-lift__in'; inner.appendChild(c); ghost.appendChild(inner);
      ghost.style.width = `${r.width}px`; root.current.appendChild(ghost); if (ghost.showPopover) { ghost.setAttribute('popover', 'manual'); ghost.showPopover(); } draw(); ghost.getBoundingClientRect(); ghost.setAttribute('data-up', ''); document.documentElement.classList.add('dt-dragging'); setHeld({ id, kb: false }); setPlan(plan1); setSaid(`${live.current.nameOf(id)} lifted`); frame = window.requestAnimationFrame(tick);
    };
    const draw = () => { ghost.style.transform = `translate(${lockX ? box.x : px - box.dx}px, ${py - box.dy}px)`; };
    const aim = () => {
      const cx1 = lockX ? box.x + box.w / 2 : px - box.dx + box.w / 2; const cy1 = py - box.dy + box.h / 2; const gs = Array.from(root.current.querySelectorAll('[data-sort-group]')); let g = 0, best = Infinity; gs.forEach((q, i) => { const r = q.getBoundingClientRect(); const dx = Math.max(r.left - cx1, 0, cx1 - r.right); const dy = Math.max(r.top - cy1, 0, cy1 - r.bottom); const d = dx * 1000 + dy; if (d < best) { best = d; g = i; } });
      const top = gs[g].getBoundingClientRect().top; const others = Array.from(gs[g].querySelectorAll('[data-sort-id]')).filter((q) => q.dataset.sortId !== id); const slot = gs[g].querySelector(`[data-sort-id="${window.CSS.escape(id)}"]`);
      // Compare with resting places, not mid-glide ones. A card counts as passed once the lifted one's leading edge reaches its middle.
      const going = slot ? cy1 - (top + slot.offsetTop - gs[g].offsetTop * (slot.offsetParent === gs[g] ? 0 : 1) + slot.offsetHeight / 2) : 0; const edge = cy1 + (slot ? Math.sign(going) * (box.h / 2) : 0); let i = 0; others.forEach((q) => { const y = top + q.offsetTop - (q.offsetParent === gs[g] ? 0 : gs[g].offsetTop) + q.offsetHeight / 2; if (edge > y) i += 1; });
      const next = put(plan1, id, g, i); if (!same(next, plan1)) { plan1 = next; setPlan(next); }
    };
    const tick = () => {
      const m = 56; const vy = py < m ? (py - m) / 5 : py > window.innerHeight - m ? (py - window.innerHeight + m) / 5 : 0; if (vy) window.scrollBy(0, vy); const sc = root.current.querySelector('[data-sort-scroll]') || (root.current.matches('[data-sort-scroll]') ? root.current : null);
      if (sc && !lockX) { const r = sc.getBoundingClientRect(); const vx = px < r.left + m ? (px - r.left - m) / 5 : px > r.right - m ? (px - r.right + m) / 5 : 0; if (vx) sc.scrollLeft += vx; } draw(); aim(); frame = window.requestAnimationFrame(tick);
    };
    const move = (v) => { if (v.pointerId !== e.pointerId) return; px = v.clientX; py = v.clientY; if (!ghost) { const d = Math.hypot(px - x0, py - y0); if (touch) { if (d > 8) end(); } else if (d > 4) lift(); } else v.preventDefault(); };
    const noScroll = (v) => { if (ghost && v.cancelable) v.preventDefault(); };
    const key = (v) => { if (v.key === 'Escape' && ghost) { v.preventDefault(); v.stopPropagation(); plan1 = live.current.groups; up(v, true); } };
    const noClick = (v) => { v.preventDefault(); v.stopPropagation(); };
    const end = () => { window.clearTimeout(timer); window.cancelAnimationFrame(frame); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', cancel); window.removeEventListener('touchmove', noScroll); window.removeEventListener('keydown', key, true); document.documentElement.classList.remove('dt-dragging'); if (ghost) ghost.remove(); stop.current = null; };
    const cancel = (v) => { plan1 = live.current.groups; up(v, true); };
    const up = (v, canceled) => {
      if (v && v.pointerId !== undefined && v.pointerId !== e.pointerId) return; if (!ghost) { end(); return; } if (v && v.clientX !== undefined && !canceled) { px = v.clientX; py = v.clientY; aim(); } const g = ghost; ghost = null; end(); if (canceled) setPlan(plan1);
      window.addEventListener('click', noClick, { capture: true, once: true }); window.setTimeout(() => window.removeEventListener('click', noClick, true), 0);
      const land = () => { g.remove(); if (stop.current === land) stop.current = null; finish(id, plan1); }; if (live.current.reduced || canceled) { land(); return; }
      // the last move may not have been drawn yet on a slow phone: fly to the place it ends up in
      stop.current = land; window.requestAnimationFrame(() => { const slot = stop.current === land && els().find((q) => q.dataset.sortId === id); if (!slot) return; const r = slot.getBoundingClientRect(); g.removeAttribute('data-up'); g.setAttribute('data-drop', ''); g.style.transform = `translate(${r.left}px, ${r.top}px)`; }); window.setTimeout(() => { if (stop.current === land) land(); }, 230);
    };
    stop.current = end; if (touch) timer = window.setTimeout(lift, 260); else if (onHandle && e.pointerType !== 'mouse') e.preventDefault();
    window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', cancel); window.addEventListener('touchmove', noScroll, { passive: false }); window.addEventListener('keydown', key, true);
  };
  const onKeyDown = (e, id) => {
    if (e.target !== e.currentTarget || e.altKey || e.ctrlKey || e.metaKey) return; const mine = held && held.kb && held.id === id;
    if (e.key === ' ' || (e.key === 'Enter' && mine)) { e.preventDefault(); if (mine) { focus.current = id; finish(id, now); } else if (!held) { setHeld({ id, kb: true }); setPlan(groups); const [g, i] = where(groups, id); setSaid(`${nameOf(id)} lifted, ${place(g, i)}. Arrow keys move it, Space drops it, Escape cancels.`); } return; }
    if (!mine) return; if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); focus.current = id; } setPlan(null); setHeld(null); setSaid(`${nameOf(id)} put back`); return; }
    const [g, i] = where(now, id); const rtl = window.getComputedStyle(root.current).direction === 'rtl'; const side = lockX ? 0 : { ArrowLeft: rtl ? 1 : -1, ArrowRight: rtl ? -1 : 1 }[e.key] || 0; const dy = { ArrowUp: -1, ArrowDown: 1 }[e.key] || 0; if (!side && !dy) { return; } e.preventDefault();
    const g2 = clamp(g + side, 0, now.length - 1); const next = put(now, id, g2, side ? Math.min(i, now[g2].ids.length) : i + dy); if (same(next, now)) return; focus.current = id; setPlan(next); live.current.plan = next; const [a, b] = where(next, id); setSaid(place(a, b));
  };
  const onBlur = (e, id) => { if (held && held.kb && held.id === id && !focus.current) window.setTimeout(() => { const el = root.current && els().find((x) => x.dataset.sortId === id); if (el && !el.contains(document.activeElement)) { setPlan(null); setHeld(null); } }, 0); };
  return { root, now, held, said, bind: (id) => ({ onKeyDown: (e) => onKeyDown(e, id), onBlur: (e) => onBlur(e, id) }), grab: (id) => ({ onPointerDown: (e) => onPointerDown(e, id) }) };
}

export function SortableList({ items, onItemsChange, renderItem, label = 'Sortable list', className, ...rest }) {
  const by = {}; items.forEach((i) => { by[i.id] = i; }); const nameOf = (id) => (by[id] ? by[id].name || (typeof by[id].label === 'string' ? by[id].label : id) : id);
  const s = useSorter({ groups: [{ id: 'list', ids: items.map((i) => i.id) }], lockX: true, nameOf, commit: (id, g, at, p) => { if (onItemsChange) onItemsChange(p[0].ids.map((k) => by[k])); } });
  return h('div', { ref: s.root, className: cx('dt-sort', className), ...rest }, h('ul', { 'data-sort-group': 'list', 'aria-label': label, className: 'dt-sort__list' }, s.now[0].ids.filter((id) => by[id]).map((id) => h('li', { key: id, 'data-sort-id': id, 'data-held': s.held && s.held.id === id ? (s.held.kb ? 'kb' : 'drag') : undefined, className: 'dt-sort__row' },
    h('button', { type: 'button', 'data-sort-handle': '', className: 'dt-iconkey dt-sort__grip', 'aria-label': `Move ${nameOf(id)}`, 'aria-pressed': s.held && s.held.kb && s.held.id === id ? 'true' : 'false', ...s.bind(id), ...s.grab(id) }, h(Icon, { name: 'grip' })), h('div', { className: 'dt-sort__body' }, renderItem ? renderItem(by[id]) : [h('span', { key: 'l' }, by[id].label), by[id].text !== undefined ? h('span', { key: 't', className: 'dt-sort__text' }, by[id].text) : null]), by[id].end || null))), h('span', { className: 'dt-sr', 'aria-live': 'assertive' }, s.said));
}

export function Board({ columns, cards, onCardsChange, renderCard, onCardClick, label = 'Board', emptyText = 'Nothing here', className, ...rest }) {
  const by = {}; cards.forEach((c) => { by[c.id] = c; }); const col = {}; columns.forEach((c) => { col[c.id] = c; }); const nameOf = (id) => (by[id] ? by[id].name || (typeof by[id].title === 'string' ? by[id].title : id) : id);
  const s = useSorter({ groups: columns.map((c) => ({ id: c.id, ids: cards.filter((k) => k.column === c.id).map((k) => k.id) })), nameOf, groupName: (g) => col[g].title, commit: (id, g, at, p) => { if (onCardsChange) onCardsChange(p.flatMap((x) => x.ids.map((k) => (by[k].column === x.id ? by[k] : { ...by[k], column: x.id }))), { id, column: g, index: at }); } });
  return h('div', { ref: s.root, role: 'group', 'aria-label': label, className: cx('dt-board', className), ...rest }, h('div', { className: 'dt-board__scroll', 'data-sort-scroll': '' }, s.now.map((g) => { const c = col[g.id]; const over = c.limit !== undefined && g.ids.length > c.limit;
    return h('section', { key: g.id, 'data-sort-group': g.id, className: 'dt-board__col', 'aria-label': `${c.title}, ${g.ids.length}` }, h('header', { className: 'dt-board__head' }, h('h3', null, c.title), h('span', { className: 'dt-board__n', 'data-over': over ? '' : undefined }, c.limit !== undefined ? `${g.ids.length} of ${c.limit}${over ? ', over' : ''}` : g.ids.length), c.action || null),
      h('ul', { className: 'dt-board__cards' }, g.ids.filter((id) => by[id]).map((id) => h('li', { key: id, 'data-sort-id': id, 'data-held': s.held && s.held.id === id ? (s.held.kb ? 'kb' : 'drag') : undefined, className: 'dt-bcard', tabIndex: 0, 'aria-label': `${nameOf(id)}. Press Space to move`, onClick: onCardClick ? (e) => { if (!e.target.closest('a, button')) onCardClick(id); } : undefined, ...s.grab(id), ...s.bind(id) }, renderCard ? renderCard(by[id]) : [h('p', { key: 't', className: 'dt-bcard__title' }, by[id].title), by[id].text !== undefined ? h('p', { key: 'x', className: 'dt-bcard__text' }, by[id].text) : null, by[id].meta !== undefined ? h('div', { key: 'm', className: 'dt-bcard__meta' }, by[id].meta) : null])), g.ids.length ? null : h('li', { key: 'empty', className: 'dt-board__empty' }, emptyText))); })), h('span', { className: 'dt-sr', 'aria-live': 'assertive' }, s.said));
}

// ---------- Timeline ----------
export function Timeline({ items, label = 'Activity', className, ...rest }) {
  const first = useRef(null); if (first.current === null) first.current = new Set(items.map((i) => i.id)); let day;
  return h('ol', { 'aria-label': label, className: cx('dt-time', className), ...rest }, items.map((it, i) => { const head = it.day !== undefined && it.day !== day ? it.day : null; day = it.day;
    return h('li', { key: it.id, className: 'dt-time__item', 'data-new': first.current.has(it.id) ? undefined : '', 'data-last': i === items.length - 1 ? '' : undefined }, head ? h('p', { className: 'dt-time__day' }, head) : null, h('div', { className: 'dt-time__row' }, h('span', { className: 'dt-time__mark', 'data-tone': it.tone, 'aria-hidden': 'true' }, it.person ? h(Avatar, { name: it.person, size: 'sm' }) : h(Icon, { name: it.icon || 'check', size: 'sm' })), h('div', { className: 'dt-time__body' }, h('p', { className: 'dt-time__title' }, it.title, it.time !== undefined ? h('time', { dateTime: it.dateTime }, it.time) : null), it.text !== undefined ? h('p', { className: 'dt-time__text' }, it.text) : null, it.content || null))); }));
}

// ---------- Chat ----------
const isPlain = (m) => m.kind === 'plain' && m.from !== 'me';
export function Chat({ messages, onSend, typing, suggestions, header, placeholder = 'Write a message', label = 'Conversation', disabled = false, height = 480, className, ...rest }) {
  const [text, setText] = useState(''); const log = useRef(null); const area = useRef(null); const stick = useRef(true); const [below, setBelow] = useState(false); const first = useRef(null); if (first.current === null) first.current = new Set(messages.map((m) => m.id)); const last = messages[messages.length - 1];
  const down = (smooth) => { const el = log.current; if (el) el.scrollTo({ top: el.scrollHeight, behavior: smooth && !window.matchMedia(RM_QUERY).matches ? 'smooth' : 'auto' }); };
  useIso(() => { if (stick.current || (last && last.from === 'me')) { down(false); stick.current = true; setBelow(false); } else setBelow(true); }, [messages.length, last && last.text, !!typing]);
  useIso(() => { const el = area.current; if (el) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight + 2, 140)}px`; } }, [text]);
  const send = (s) => { const v = s.trim(); if (!v || disabled || !onSend) return; onSend(v); setText(''); stick.current = true; if (area.current) area.current.focus(); };
  return h('section', { 'aria-label': label, className: cx('dt-chat', className), style: { height }, ...rest }, header !== undefined ? h('header', { className: 'dt-chat__head' }, header) : null,
    h('div', { className: 'dt-chat__body' }, h('div', { ref: log, role: 'log', 'aria-label': 'Messages', tabIndex: 0, className: 'dt-chat__log', onScroll: () => { const el = log.current; const at = el.scrollHeight - el.scrollTop - el.clientHeight < 40; stick.current = at; if (at && below) setBelow(false); } },
      messages.map((m, i) => { const prev = messages[i - 1], next = messages[i + 1]; const plain = isPlain(m); const same = (o) => o && o.from === m.from && o.name === m.name && isPlain(o) === plain; const start = !same(prev); const end = !same(next); const who = m.from === 'me' ? 'You' : m.name || (plain ? 'Assistant' : 'Them'); return h('div', { key: m.id, className: 'dt-msg', 'data-from': m.from === 'me' ? 'me' : 'them', 'data-kind': plain ? 'plain' : undefined, 'data-start': start ? '' : undefined, 'data-marked': m.marked ? '' : undefined, 'data-deleted': m.deleted ? '' : undefined, 'data-new': first.current.has(m.id) ? undefined : '' }, h('span', { className: start && (m.name || plain) && m.from !== 'me' ? 'dt-msg__name' : 'dt-sr' }, who, plain ? h(Badge, null, 'AI') : null), h('div', { className: 'dt-msg__bubble' }, m.text), m.extra ? h('div', { className: 'dt-msg__extra' }, m.extra) : null, end && (m.time !== undefined || m.status !== undefined) ? h('p', { className: 'dt-msg__time', 'data-tone': m.failed ? 'error' : undefined }, m.time, m.status !== undefined ? h('span', null, m.status) : null) : null); }),
      typing ? h('div', { className: 'dt-msg dt-msg--typing', 'data-from': 'them', 'data-new': '' }, h('div', { className: 'dt-msg__bubble' }, h(Loader, { variant: 'keys', label: typeof typing === 'string' ? typing : 'Typing' }))) : null),
    below ? h('div', { className: 'dt-chat__below' }, h(Button, { size: 'sm', onClick: () => { stick.current = true; down(true); setBelow(false); } }, 'New messages')) : null),
    suggestions && suggestions.length ? h('div', { className: 'dt-chat__sugg', role: 'group', 'aria-label': 'Suggested replies' }, suggestions.map((s) => h(Button, { key: s, size: 'sm', disabled, onClick: () => send(s) }, s))) : null,
    onSend ? h('form', { className: 'dt-chat__form', onSubmit: (e) => { e.preventDefault(); send(text); } }, h('textarea', { ref: area, rows: 1, value: text, placeholder, disabled, 'aria-label': placeholder, className: 'dt-field__control', onChange: (e) => setText(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(text); } } }), h(Button, { type: 'submit', variant: 'primary', disabled: disabled || !text.trim(), 'aria-label': 'Send', className: 'dt-chat__send' }, h(Icon, { name: 'send' }))) : null);
}
