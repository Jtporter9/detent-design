// Menu, Select, Combobox and Calendar. What they look like and how they move is ours.
// How they behave for keyboards, touch and screen readers comes from React Aria (Adobe, Apache-2.0), which is
// tested on real devices and assistive technology. Panels stay where they are written and use the browser's top
// layer, so a menu inside a Dialog still works.
import * as React from 'react';
import { useEffect, useId, useRef, useState } from 'react';
import { GregorianCalendar, parseDate } from '@internationalized/date';
import { useMenu, useMenuItem } from 'react-aria/useMenu';
import { useSelect, HiddenSelect } from 'react-aria/useSelect';
import { useListBox, useOption } from 'react-aria/useListBox';
import { useComboBox } from 'react-aria/useComboBox';
import { useCalendar, useCalendarCell, useCalendarGrid } from 'react-aria/useCalendar';
import { useButton } from 'react-aria/useButton';
import { DismissButton } from 'react-aria/Overlay';
import { mergeProps } from 'react-aria/mergeProps';
import { I18nProvider, useLocale } from 'react-aria/I18nProvider';
import { Item } from 'react-stately/Item';
import { useTreeState } from 'react-stately/useTreeState';
import { useSelectState } from 'react-stately/useSelectState';
import { useComboBoxState } from 'react-stately/useComboBoxState';
import { useCalendarState } from 'react-stately/useCalendarState';
import { Icon, Loader, cx, useControlled } from './core.js';
import { Kbd, focusIn, useAnchored, useDismiss, useRowHighlight, withProps } from './layers.js';

const h = React.createElement;
const textOf = (v) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '');
const entry = (it) => h(Item, { key: it.key, textValue: it.text }, it.text || it.key);
const hasFocus = (ref) => !!(ref.current && ref.current.contains(document.activeElement));
const keepInView = (el, box, pad = 4) => {
  if (!el || !box || box.scrollHeight <= box.clientHeight) return;
  if (el.offsetTop < box.scrollTop) box.scrollTop = el.offsetTop - pad;
  else if (el.offsetTop + el.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = el.offsetTop + el.offsetHeight - box.clientHeight + pad;
};
const Message = ({ id, bad, children }) => (children === undefined ? null : h('p', { id, className: 'dt-field__msg', 'data-tone': bad ? 'error' : undefined }, bad ? h(Icon, { name: 'alert', size: 'sm' }) : null, h('span', null, children)));

// ---------- Menu ----------
function MenuRow({ it, k, state, pick, rows }) {
  const ref = useRef(null); const sw = it.control === 'switch'; const box = sw || it.checked !== undefined;
  const { menuItemProps } = useMenuItem({ key: k, closeOnSelect: false, onAction: () => pick(it) }, state, ref);
  return h('div', { ...menuItemProps, ref: (el) => { ref.current = el; rows.current[k] = el; }, role: box ? 'menuitemcheckbox' : 'menuitem', 'aria-labelledby': undefined, 'aria-describedby': undefined, 'aria-checked': box ? !!it.checked : undefined, className: cx('dt-list__row', it.tone === 'destructive' && 'dt-list__row--destructive') },
    !sw && it.checked !== undefined ? h('span', { className: 'dt-list__mark' }, it.checked ? h(Icon, { name: 'check' }) : null) : it.icon ? h(Icon, { name: it.icon }) : null,
    h('span', { className: 'dt-list__label' }, it.label), it.shortcut ? h(Kbd, null, it.shortcut) : null,
    sw ? h('span', { className: 'dt-list__switch', 'aria-hidden': 'true' }, h('span')) : null);
}
function MenuPanel({ items, label, id, panel, autoFocus, byKey, close, pick, className }) {
  const keyed = items.map((it, i) => ({ it, key: String(it.id !== undefined ? it.id : i), text: textOf(it.label) })); const real = keyed.filter(({ it }) => !it.separator && it.heading === undefined);
  const state = useTreeState({ items: real, children: entry, disabledKeys: real.filter((r) => r.it.disabled).map((r) => r.key), selectionMode: 'none' });
  const { menuProps } = useMenu({ id, 'aria-label': label || 'Menu', autoFocus, shouldFocusWrap: true, items: real, onClose: close }, state, panel);
  const bar = useRef(null); const rows = useRef({}); const active = state.selectionManager.focusedKey; useRowHighlight(active, rows, bar, items);
  // React Aria waits for animations before moving focus, to suit screen readers. After a key press that wait is only a delay.
  useEffect(() => { if (!byKey) return; const usable = real.filter((r) => !r.it.disabled); const to = usable[autoFocus === 'last' ? usable.length - 1 : 0]; if (to) rows.current[to.key].focus(); }, []);
  return h('div', { ...mergeProps(menuProps, { onKeyDown: (e) => { if (e.key === 'Tab') close(); } }), ref: panel, popover: 'manual', className: cx('dt-pop dt-list', className) },
    h('span', { ref: bar, className: 'dt-list__bar', 'aria-hidden': 'true' }),
    keyed.map(({ it, key }) => (it.separator ? h('div', { key, role: 'separator', className: 'dt-list__sep' }) : it.heading !== undefined ? h('div', { key, role: 'presentation', className: 'dt-list__head' }, it.heading) : h(MenuRow, { key, k: key, it, state, pick, rows }))));
}
export function Menu({ trigger, items, label, side = 'bottom', align = 'start', defaultOpen = false, onSelect, className }) {
  const [on, setOn] = useState(defaultOpen); const [auto, setAuto] = useState(false); const anchor = useRef(null); const panel = useRef(null); const id = useId();
  const close = (why) => { setOn(false); if (why !== 'outside') focusIn(anchor); };
  const key = useRef(false); const openAt = (where) => { setAuto(where); setOn(true); };
  useAnchored(on, anchor, panel, { side, align }); useDismiss(on, [anchor, panel], close);
  const pick = (it) => { if (it.control !== 'switch') close(); if (it.onSelect) it.onSelect(); if (onSelect) onSelect(it.id); };
  const mark = () => { key.current = true; window.setTimeout(() => { key.current = false; }, 0); };
  const onKeyDown = (e) => { mark(); if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || (panel.current && panel.current.contains(e.target))) return; e.preventDefault(); if (!on) { openAt(e.key === 'ArrowUp' ? 'last' : 'first'); return; } const all = panel.current.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])'); all[e.key === 'ArrowUp' ? all.length - 1 : 0].focus(); };
  return h('span', { className: 'dt-anchor', ref: anchor, onKeyDown, onKeyUp: mark },
    // a click with no pointer behind it comes from a keyboard or a screen reader: start on the first row
    withProps(trigger, { 'aria-haspopup': 'menu', 'aria-expanded': on ? 'true' : 'false', 'aria-controls': on ? id : undefined, onClick: (e) => { if (on) close(); else openAt(e.detail === 0 ? 'first' : true); } }),
    on ? h(MenuPanel, { items, label, id, panel, autoFocus: auto, byKey: key.current, close, pick, className }) : null);
}

// ---------- shared by Select and Combobox ----------
function OptionRow({ k, state, rows, disabled, children, before }) {
  const ref = useRef(null); const { optionProps, labelProps, isSelected } = useOption({ key: k }, state, ref);
  return h('div', { ...optionProps, ref: (el) => { ref.current = el; rows.current[k] = el; }, 'aria-disabled': disabled ? 'true' : undefined, className: 'dt-list__row' }, before, children(labelProps), h('span', { className: 'dt-list__mark' }, isSelected ? h(Icon, { name: 'check' }) : null));
}
function ListPanel({ state, listProps, panel, autoFocus, close, onTab, empty, options, render, label }) {
  const { listBoxProps } = useListBox({ ...listProps, autoFocus, shouldFocusWrap: false }, state, panel);
  const bar = useRef(null); const rows = useRef({}); const active = state.selectionManager.focusedKey; const dep = options.map((o) => o.value).join();
  useRowHighlight(active, rows, bar, dep); useEffect(() => { keepInView(rows.current[active], panel.current); }, [active, dep]);
  return h('div', { ...mergeProps(listBoxProps, { onKeyDown: (e) => { if (e.key === 'Tab' && onTab) onTab(); } }), 'aria-label': listBoxProps['aria-labelledby'] ? undefined : label, ref: panel, popover: 'manual', className: 'dt-pop dt-list' },
    h('span', { ref: bar, className: 'dt-list__bar', 'aria-hidden': 'true' }),
    options.length ? options.map((o) => h(OptionRow, { key: o.value, k: o.value, state, rows, disabled: o.disabled }, (lp) => render(o, lp))) : h('p', { className: 'dt-list__head' }, empty));
}

// ---------- Select ----------
export function Select({ label, hint, error, options, value, defaultValue, onValueChange, placeholder = 'Choose one', name, disabled = false, defaultOpen = false, className, id, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const [on, setOpen] = useState(defaultOpen); const [auto, setAuto] = useState(false);
  const anchor = useRef(null); const panel = useRef(null); const button = useRef(null); const bad = !!error; const mid = useId(); const msg = bad ? error : hint;
  const setOn = (next) => { if (!next && hasFocus(panel)) button.current.focus(); if (next) setAuto(true); setOpen(next); };
  const choose = (k) => { if (k !== null && k !== undefined && k !== picked) setPicked(k); };
  const state = useSelectState({ items: options.map((o) => ({ key: o.value, text: textOf(o.label) })), children: entry, disabledKeys: options.filter((o) => o.disabled).map((o) => o.value), selectedKey: picked === undefined ? null : picked, onSelectionChange: choose, isDisabled: disabled, isOpen: on, onOpenChange: setOn });
  const { labelProps, triggerProps, valueProps, menuProps, hiddenSelectProps } = useSelect({ label, 'aria-label': rest['aria-label'], 'aria-labelledby': rest['aria-labelledby'], name, isDisabled: disabled }, state, button);
  const { buttonProps } = useButton({ ...triggerProps, onPressStart: undefined, onPress: (e) => { if (e.pointerType !== 'keyboard') state.toggle(e.pointerType === 'virtual' ? 'first' : null); } }, button);
  useAnchored(on, anchor, panel, { matchWidth: true }); useDismiss(on, [anchor, panel], () => setOn(false));
  const at = options.find((o) => o.value === picked);
  return h('div', { className: cx('dt-field', className) },
    label !== undefined ? h('span', { ...labelProps, className: 'dt-field__label' }, label) : null,
    h(HiddenSelect, { ...hiddenSelectProps, state, triggerRef: button, label: textOf(label), name, isDisabled: disabled }),
    h('span', { ref: anchor, className: 'dt-anchor dt-anchor--block' },
      h('button', { ...mergeProps(buttonProps, rest), id: id || buttonProps.id, ref: button, className: 'dt-btn dt-btn--block dt-select', 'data-open': on ? '' : undefined, 'data-invalid': bad ? '' : undefined, 'aria-describedby': msg !== undefined ? mid : undefined },
        h('span', { className: 'dt-btn__face' }, h('span', { ...valueProps, className: 'dt-select__value', 'data-empty': at ? undefined : '' }, at ? at.label : placeholder), h(Icon, { name: 'chevron', className: 'dt-select__chevron' }))),
      on ? h(React.Fragment, null, h(ListPanel, { state, listProps: menuProps, panel, autoFocus: auto ? state.focusStrategy || true : false, options, label: textOf(label), onTab: () => { choose(state.selectionManager.focusedKey); setOn(false); }, render: (o, lp) => h('span', { ...lp, className: 'dt-list__label' }, o.label, o.hint !== undefined ? h('span', { className: 'dt-list__hint' }, o.hint) : null) }), h(DismissButton, { onDismiss: () => setOn(false) })) : null),
    h(Message, { id: mid, key: bad ? 'e' : 'h', bad }, msg));
}

// ---------- Combobox ----------
const fold = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// The typed letters stand out in each row by weight.
function Marked({ text, words }) {
  const s = String(text); const low = fold(s); if (!words.length || low.length !== s.length) return s;
  const hit = Array(s.length).fill(false); words.forEach((w) => { const i = low.indexOf(w); if (i >= 0) hit.fill(true, i, i + w.length); }); const out = []; let i = 0;
  while (i < s.length) { let j = i; while (j < s.length && hit[j] === hit[i]) j += 1; out.push(hit[i] ? h('b', { key: i, className: 'dt-hit' }, s.slice(i, j)) : s.slice(i, j)); i = j; } return out;
}
export function Combobox({ label, hint, error, options, value, defaultValue, onValueChange, multiple = false, placeholder = 'Type to search', emptyText = 'Nothing matches that', filter = true, loading = false, onQueryChange, name, disabled = false, id, className, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue === undefined && multiple ? [] : defaultValue, onValueChange); const many = multiple ? picked || [] : null;
  const seen = useRef({}); options.forEach((o) => { seen.current[o.value] = o; }); const nameOf = (v) => (seen.current[v] ? seen.current[v].label : v);
  const [q, setQ] = useState(null); const [said, setSaid] = useState(''); const typing = useRef(false); const last = useRef(null);
  const anchor = useRef(null); const panel = useRef(null); const input = useRef(null); const button = useRef(null); const bad = !!error; const msg = bad ? error : hint; const mid = useId();
  const words = fold(q || '').split(/\s+/).filter(Boolean); const list = filter && words.length ? options.filter((o) => { const t = fold(`${o.label} ${o.hint || ''} ${o.keywords || ''}`); return words.every((w) => t.includes(w)); }) : options;
  const text = q !== null ? q : multiple || !picked ? '' : nameOf(picked); const dep = list.map((o) => o.value).join();
  const state = useComboBoxState({
    items: list.map((o) => ({ key: o.value, text: textOf(o.label) })), children: entry, disabledKeys: options.filter((o) => o.disabled).map((o) => o.value), isDisabled: disabled, allowsEmptyCollection: true, menuTrigger: 'manual',
    selectionMode: multiple ? 'multiple' : 'single', value: multiple ? many : picked === undefined ? null : picked,
    onChange: (next) => { if (multiple) { const add = next.find((v) => !many.includes(v)); if (add !== undefined || next.length !== many.length) setPicked([...next]); const gone = many.find((v) => !next.includes(v)); if (add !== undefined || gone !== undefined) setSaid(`${nameOf(add !== undefined ? add : gone)} ${add !== undefined ? 'added' : 'removed'}`); setQ(null); if (onQueryChange && q) onQueryChange(''); } else { setQ(null); if (next !== null && next !== picked) setPicked(next); } },
    inputValue: text, onInputChange: (s) => { if (typing.current) { setQ(s); if (onQueryChange) onQueryChange(s); } else setQ(null); },
  });
  const { labelProps, inputProps, listBoxProps } = useComboBox({ label, 'aria-label': rest['aria-label'], isDisabled: disabled, placeholder: multiple && many.length ? '' : placeholder, inputRef: input, buttonRef: button, listBoxRef: panel, popoverRef: panel }, state);
  const on = state.isOpen; const close = () => { state.revert(); setQ(null); };
  useAnchored(on, anchor, panel, { matchWidth: true }); useDismiss(on, [anchor, panel], close);
  // the best match is ready to take with Enter
  useEffect(() => { if (!on) return; const now = !multiple && q === null && list.find((o) => o.value === picked); const first = now || list.find((o) => !o.disabled); last.current = first ? first.value : null; state.selectionManager.setFocusedKey(last.current); }, [on, dep, q]);
  // a key pressed right after a letter can land before React has settled, which would lose the row: put it back
  useEffect(() => { const now = state.selectionManager.focusedKey; if (!on) last.current = null; else if (now !== null) last.current = now; else if (last.current !== null && list.some((o) => o.value === last.current)) state.selectionManager.setFocusedKey(last.current); });
  const drop = (v) => { setPicked(many.filter((x) => x !== v)); setSaid(`${nameOf(v)} removed`); if (input.current) input.current.focus(); };
  const show = () => { if (!disabled && !on) state.open(null, 'manual'); };
  // Safari drops a selection made on focus when the mouse button comes up, unless that mouseup is prevented
  const fresh = useRef(false);
  const own = {
    onChange: (e) => { typing.current = true; inputProps.onChange(e); typing.current = false; show(); },
    onKeyDown: (e) => { if (e.key === 'Tab') { if (on) close(); return; } if (e.key === 'Backspace' && multiple && !text && many.length) { drop(many[many.length - 1]); return; } inputProps.onKeyDown(e); },
  };
  return h('div', { className: cx('dt-field', className) }, label !== undefined ? h('label', { ...labelProps, htmlFor: id || inputProps.id, className: 'dt-field__label' }, label) : null,
    h('div', { ref: anchor, className: 'dt-combo', 'data-bad': bad ? '' : undefined, 'data-off': disabled ? '' : undefined, onPointerDown: (e) => { if (e.target === e.currentTarget) { e.preventDefault(); input.current.focus(); show(); } } },
      multiple ? many.map((v) => h('span', { key: v, className: 'dt-chip' }, nameOf(v), h('button', { type: 'button', disabled, 'aria-label': `Remove ${nameOf(v)}`, onClick: () => drop(v) }, h(Icon, { name: 'x', size: 'sm' })))) : null,
      h('input', { ...mergeProps({ ...inputProps, ...own }, { onPointerDown: (e) => { fresh.current = document.activeElement !== e.target; }, onMouseUp: (e) => { if (!multiple && fresh.current) e.preventDefault(); fresh.current = false; }, onClick: show, onFocus: (e) => { if (!multiple && e.nativeEvent.isTrusted) e.target.select(); } }, rest), id: id || inputProps.id, ref: input, className: 'dt-combo__input', 'aria-invalid': bad ? 'true' : undefined, 'aria-describedby': msg !== undefined ? mid : undefined }),
      loading ? h(Loader, { label: 'Searching' }) : h(Icon, { name: 'search', className: 'dt-combo__icon' })),
    on ? h(ListPanel, { state, listProps: listBoxProps, panel, options: list, label: textOf(label) || 'Options', empty: loading ? 'Searching' : emptyText, render: (o, lp) => h('span', { ...lp, className: 'dt-list__label' }, h(Marked, { text: o.label, words }), o.hint !== undefined ? h('span', { className: 'dt-list__hint' }, o.hint) : null) }) : null,
    h('span', { className: 'dt-sr', 'aria-live': 'polite' }, said),
    name ? (multiple ? many : [picked === undefined ? '' : picked]).map((v) => h('input', { key: v, type: 'hidden', name, disabled, value: v })) : null,
    h(Message, { id: mid, key: bad ? 'e' : 'h', bad }, msg));
}

// ---------- Calendar ----------
const two = (n) => String(n).padStart(2, '0'); const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const todayIso = () => { const t = new Date(); return `${t.getFullYear()}-${two(t.getMonth() + 1)}-${two(t.getDate())}`; };
const gregorian = () => new GregorianCalendar();
const dateOf = (s) => (s ? parseDate(s) : undefined);
function Day({ date, state, now }) {
  const ref = useRef(null); const { cellProps, buttonProps, isSelected, isDisabled, isUnavailable, isOutsideVisibleRange } = useCalendarCell({ date }, state, ref); const today = date.toString() === now;
  return h('span', cellProps, isOutsideVisibleRange ? null : h('div', { ...buttonProps, ref, className: 'dt-day', 'aria-current': today ? 'date' : undefined, 'aria-disabled': isDisabled || isUnavailable ? 'true' : undefined, 'data-on': isSelected ? '' : undefined }, date.day));
}
function StepKey({ label, icon, ...props }) { const ref = useRef(null); const { buttonProps } = useButton(props, ref); return h('button', { ...buttonProps, ref, 'aria-label': label, className: 'dt-iconkey' }, h(Icon, { name: icon })); }
function CalendarBody({ value, defaultValue, onValueChange, min, max, isDisabled, today, weekStart = 0, label = 'Choose a date', autoFocus = false, className, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const { locale } = useLocale(); const now = today || todayIso();
  const start = picked || (min && now < min ? min : max && now > max ? max : now); const [focus, setFocus] = useState(() => parseDate(start));
  useEffect(() => { if (picked) setFocus(parseDate(picked)); }, [picked]);
  const opts = { locale, createCalendar: gregorian, value: picked ? parseDate(picked) : null, onChange: (d) => setPicked(d.toString()), minValue: dateOf(min), maxValue: dateOf(max), isDateUnavailable: isDisabled ? (d) => !!isDisabled(d.toString()) : undefined, focusedValue: focus, onFocusChange: setFocus, firstDayOfWeek: DAYS[weekStart], autoFocus, 'aria-label': label };
  const state = useCalendarState(opts); const { calendarProps, prevButtonProps, nextButtonProps, title } = useCalendar(opts, state); const { gridProps, headerProps } = useCalendarGrid({ weekdayStyle: 'short', firstDayOfWeek: DAYS[weekStart] }, state);
  const month = state.visibleRange.start.toString().slice(0, 7); const was = useRef(month); const dir = useRef(0); if (was.current !== month) { dir.current = month > was.current ? 1 : -1; was.current = month; }
  const first = state.getDatesInWeek(0); const wd = (d, style) => new Intl.DateTimeFormat(locale, { weekday: style, timeZone: 'UTC' }).format(new Date(Date.UTC(d.year, d.month - 1, d.day)));
  return h('div', { ...mergeProps(calendarProps, rest), className: cx('dt-cal', className) },
    h('div', { className: 'dt-cal__head' }, h('p', { className: 'dt-cal__month', 'aria-hidden': 'true' }, title), h(StepKey, { ...prevButtonProps, label: 'Previous month', icon: 'back' }), h(StepKey, { ...nextButtonProps, label: 'Next month', icon: 'next' })),
    h('div', { className: 'dt-cal__clip' }, h('div', { ...gridProps, key: month, className: 'dt-cal__grid', style: { '--dt-dir': dir.current } },
      h('div', { role: 'row', className: 'dt-cal__row' }, first.map((d, i) => h('span', { key: i, role: 'columnheader', className: 'dt-cal__wd', 'aria-label': d ? wd(d, 'long') : undefined }, d ? wd(d, 'short').slice(0, 2) : null))),
      [0, 1, 2, 3, 4, 5].map((w) => h('div', { key: w, role: 'row', className: 'dt-cal__row' }, state.getDatesInWeek(w).map((d, i) => (d ? h(Day, { key: d.toString(), date: d, state, now }) : h('span', { key: i, role: 'gridcell' }))))))));
}
export function Calendar({ locale, ...rest }) { return locale ? h(I18nProvider, { locale }, h(CalendarBody, rest)) : h(CalendarBody, rest); }

export function DatePicker({ label, hint, error, value, defaultValue, onValueChange, placeholder = 'Choose a date', format = { month: 'short', day: 'numeric', year: 'numeric', weekday: 'short' }, locale, name, disabled = false, defaultOpen = false, id, className, ...cal }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const [on, setOn] = useState(defaultOpen); const [auto, setAuto] = useState(false); const anchor = useRef(null); const panel = useRef(null); const own = useId(); const fid = id || own; const bad = !!error; const msg = bad ? error : hint;
  const close = (why) => { setOn(false); if (why !== 'outside') focusIn(anchor); }; const open = () => { setAuto(true); setOn(true); };
  useAnchored(on, anchor, panel, {}); useDismiss(on, [anchor, panel], close);
  const shown = picked ? new Intl.DateTimeFormat(locale, { ...format, timeZone: 'UTC' }).format(new Date(`${picked}T00:00:00Z`)) : placeholder;
  return h('div', { className: cx('dt-field', className) }, label !== undefined ? h('span', { id: `${fid}-label`, className: 'dt-field__label', onClick: () => focusIn(anchor) }, label) : null,
    h('span', { ref: anchor, className: 'dt-anchor dt-anchor--block', onBlur: (e) => { if (on && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close('outside'); } },
      h('button', { id: fid, type: 'button', disabled, className: 'dt-btn dt-btn--block dt-select dt-select--date', 'data-open': on ? '' : undefined, 'data-invalid': bad ? '' : undefined, 'aria-haspopup': 'dialog', 'aria-expanded': on ? 'true' : 'false', 'aria-labelledby': label !== undefined ? `${fid}-label ${fid}-value` : undefined, 'aria-describedby': msg !== undefined ? `${fid}-msg` : undefined, onClick: () => (on ? close() : open()), onKeyDown: (e) => { if (!on && e.key === 'ArrowDown') { e.preventDefault(); open(); } } },
        h('span', { className: 'dt-btn__face' }, h('span', { id: `${fid}-value`, className: 'dt-select__value', 'data-empty': picked ? undefined : '' }, shown), h(Icon, { name: 'calendar' }))),
      on ? h('div', { ref: panel, popover: 'manual', role: 'dialog', 'aria-label': textOf(label) || placeholder, className: 'dt-pop dt-calpop' }, h(Calendar, { ...cal, locale, autoFocus: auto, value: picked, onValueChange: (d) => { setPicked(d); close(); } }), h(DismissButton, { onDismiss: () => close() })) : null),
    name ? h('input', { type: 'hidden', name, disabled, value: picked || '' }) : null,
    h(Message, { id: `${fid}-msg`, key: bad ? 'e' : 'h', bad }, msg));
}
