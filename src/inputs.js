import * as React from 'react';
import { useState, useRef, useId, useEffect } from 'react';
import { useControlled, cx, Icon, clamp, SlidingNumber, Wipe } from './core.js';
import { mod, useFlip, HUES, cap1 } from './layers.js';

const h = React.createElement;
export function useRoving(values, picked, choose) {
  const refs = useRef({});
  const onKeyDown = (e) => {
    if (!values.length || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const at = values.findIndex((v) => refs.current[v] === e.target); const i = at >= 0 ? at : values.indexOf(picked);
    const rtl = window.getComputedStyle(e.currentTarget).direction === 'rtl'; let n;
    if (e.key === 'ArrowDown' || e.key === (rtl ? 'ArrowLeft' : 'ArrowRight')) n = mod(i + 1, values.length);
    else if (e.key === 'ArrowUp' || e.key === (rtl ? 'ArrowRight' : 'ArrowLeft')) n = mod(i - 1, values.length);
    if (n === undefined) return;
    e.preventDefault(); if (values[n] !== picked) choose(values[n]); if (refs.current[values[n]]) refs.current[values[n]].focus();
  };
  return { refs, onKeyDown, tab: (v) => (v === (values.includes(picked) ? picked : values[0]) ? 0 : -1) };
}
export function RadioGroup({ label, options, value, defaultValue, onValueChange, variant = 'list', columns = 1, className, style, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const id = useId();
  const rove = useRoving(options.filter((o) => !o.disabled).map((o) => o.value), picked, setPicked);
  return h('div', { role: 'radiogroup', 'aria-labelledby': label !== undefined ? id : undefined, className: cx('dt-radios', `dt-radios--${variant}`, className), onKeyDown: rove.onKeyDown, style: { '--dt-cols': columns, ...style }, ...rest },
    label !== undefined ? h('span', { id, className: 'dt-field__label dt-radios__label' }, label) : null,
    options.map((o) => h('button', {
      key: o.value, type: 'button', role: 'radio', 'aria-checked': o.value === picked ? 'true' : 'false', disabled: o.disabled, tabIndex: rove.tab(o.value), ref: (el) => { rove.refs.current[o.value] = el; }, className: 'dt-radio', onClick: () => { if (o.value !== picked) setPicked(o.value); },
    }, h('span', { className: 'dt-radio__face' }, h('span', { className: 'dt-radio__key', 'aria-hidden': 'true' }, h('span', { className: 'dt-radio__cap' }, h('span', { className: 'dt-radio__dot' }))),
      h('span', { className: 'dt-radio__text' }, o.label, o.hint !== undefined ? h('span', { className: 'dt-choice__hint' }, o.hint) : null), o.meta !== undefined ? h('span', { className: 'dt-radio__meta' }, o.meta) : null))));
}

// ---------- Slider ----------
const placesOf = (step) => (String(step).split('.')[1] || '').length;
export function Slider({ label, hint, value, defaultValue, onValueChange, min = 0, max = 100, step = 1, format, suffix, disabled = false, showValue = true, className, id, ...rest }) {
  const start = defaultValue !== undefined ? defaultValue : Number((min + Math.round((max - min) / 2 / step) * step).toFixed(placesOf(step)));
  const [v, setV] = useControlled(value, start, onValueChange); const auto = useId(); const fid = id || auto;
  const p = max > min ? clamp((v - min) / (max - min), 0, 1) : 0;
  const spoken = format || suffix ? `${new Intl.NumberFormat(undefined, format).format(v)}${suffix || ''}` : undefined;
  return h('div', { className: cx('dt-field dt-slider', className), 'data-disabled': disabled ? '' : undefined, style: { '--dt-p': p } },
    label !== undefined || showValue ? h('div', { className: 'dt-progress__head' }, h('label', { htmlFor: fid }, label), showValue ? h('span', { className: 'dt-progress__value', 'aria-hidden': 'true' }, h(SlidingNumber, { value: v, format, suffix })) : null) : null,
    h('div', { className: 'dt-slider__box' },
      h('input', { id: fid, type: 'range', className: 'dt-slider__input', min, max, step, value: v, disabled, onChange: (e) => setV(Number(e.target.value)), 'aria-valuetext': spoken, 'aria-describedby': hint !== undefined ? `${fid}-msg` : undefined, ...rest }),
      h('span', { className: 'dt-slider__rail', 'aria-hidden': 'true' }, h('span', { className: 'dt-slider__fill' })),
      h('span', { className: 'dt-slider__move', 'aria-hidden': 'true' }, h('span', { className: 'dt-slider__thumb' }, h('span', { className: 'dt-slider__cap' })))),
    hint !== undefined ? h('p', { id: `${fid}-msg`, className: 'dt-field__msg' }, hint) : null);
}

// ---------- NumberField ----------
// "1,200" and "$40" are numbers to the person typing them; a lone comma is a decimal point
const readNumber = (text) => parseFloat(String(text).replace(/[^\d.,-]/g, '').replace(/,(?=\d{3}(\D|$))/g, '').replace(',', '.'));
export function NumberField({ label, hint, value, defaultValue = 0, onValueChange, min = -Infinity, max = Infinity, step = 1, disabled = false, className, id, ...rest }) {
  const [v, setV] = useControlled(value, defaultValue, onValueChange); const [draft, setDraft] = useState(null);
  const auto = useId(); const fid = id || auto; const now = useRef(v); now.current = v; const hold = useRef(null);
  const places = placesOf(step);
  const set = (n) => { const next = clamp(Number(n.toFixed(places)), min, max); if (next !== now.current) { now.current = next; setV(next); } };
  const latest = useRef(set); latest.current = set;
  const stop = () => { if (!hold.current) return; window.clearTimeout(hold.current.t); window.clearInterval(hold.current.i); ['pointerup', 'pointercancel', 'blur'].forEach((n) => window.removeEventListener(n, hold.current.stop)); hold.current = null; };
  useEffect(() => stop, []); useEffect(() => { if (disabled) stop(); }, [disabled]);
  // what is being typed counts before a step is added to it
  const settled = () => { const n = draft === null ? NaN : readNumber(draft); setDraft(null); return Number.isNaN(n) ? now.current : n; };
  const nudge = (dir) => set(settled() + dir * step);
  const press = (dir) => (e) => {
    if (e.button) return; stop(); nudge(dir);
    // the release is heard on the window: a key that reaches its limit is disabled and would never hear it
    const h0 = { stop }; hold.current = h0; ['pointerup', 'pointercancel', 'blur'].forEach((n) => window.addEventListener(n, stop));
    h0.t = window.setTimeout(() => { h0.i = window.setInterval(() => { const was = now.current; latest.current(was + dir * step); if (now.current === was) stop(); }, 70); }, 400);
  };
  const commit = () => { if (draft !== null) set(settled()); };
  const key = (dir, name, off) => h('button', { type: 'button', className: 'dt-btn dt-number__key', tabIndex: -1, 'aria-label': name, 'aria-controls': fid, disabled: disabled || off, onPointerDown: press(dir), onPointerLeave: stop, onMouseDown: (e) => e.preventDefault(), onClick: (e) => { if (e.detail === 0) nudge(dir); } }, h('span', { className: 'dt-btn__face' }, h(Icon, { name: dir > 0 ? 'plus' : 'minus' })));
  const what = typeof label === 'string' ? label.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase()) : 'value';
  return h('div', { className: cx('dt-field', className) }, label !== undefined ? h('label', { className: 'dt-field__label', htmlFor: fid }, label) : null,
    h('div', { className: 'dt-number' }, key(-1, `Decrease ${what}`, v <= min),
      h('input', { ...rest, id: fid, className: 'dt-field__control dt-number__input', type: 'text', inputMode: places ? 'decimal' : 'numeric', role: 'spinbutton', autoComplete: 'off', disabled, 'aria-valuenow': v, 'aria-valuemin': Number.isFinite(min) ? min : undefined, 'aria-valuemax': Number.isFinite(max) ? max : undefined, 'aria-describedby': hint !== undefined ? `${fid}-msg` : undefined, value: draft === null ? String(v) : draft, onChange: (e) => setDraft(e.target.value), onBlur: commit,
        onKeyDown: (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); nudge(1); } else if (e.key === 'ArrowDown') { e.preventDefault(); nudge(-1); } else if (e.key === 'Enter') commit(); } }),
      key(1, `Increase ${what}`, v >= max)),
    hint !== undefined ? h('p', { id: `${fid}-msg`, className: 'dt-field__msg' }, hint) : null);
}

// ---------- FileDrop ----------
const sizeText = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`);
// The browser applies accept to its own picker only; dropped files are checked here.
const accepts = (accept, f) => !accept || accept.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean).some((a) => (a[0] === '.' ? f.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? (f.type || '').startsWith(a.slice(0, -1)) : f.type === a));
export function FileDrop({ label = 'Drop files here', hint, browseLabel = 'or choose from your computer', accept, multiple = true, disabled = false, defaultFiles = [], onFilesChange, className }) {
  const [files, setFiles] = useState(defaultFiles); const [over, setOver] = useState(false); const depth = useRef(0); const list = useRef(null); const id = useId(); const input = useRef(null); const [refused, setRefused] = useState([]);
  useFlip(list, files.map((f) => f.name).join('|'));
  const change = (next) => { setFiles(next); if (onFilesChange) onFilesChange(next); };
  const add = (incoming) => {
    const all = Array.from(incoming); if (!all.length || disabled) return;
    const got = all.filter((f) => accepts(accept, f)); setRefused(all.filter((f) => !got.includes(f)).map((f) => f.name)); if (!got.length) return;
    if (!multiple) { change(got.slice(0, 1)); return; }
    const names = new Set(files.map((f) => f.name)); const fresh = got.filter((f) => !names.has(f.name) && names.add(f.name)); if (fresh.length) change([...files, ...fresh]);
  };
  // focus goes to the neighbour, or back to the drop area, so the keyboard keeps its place
  const remove = (i) => { const keys = list.current.querySelectorAll('.dt-iconkey'); const next = keys[i + 1] || keys[i - 1] || input.current; if (next) next.focus(); change(files.filter((_, n) => n !== i)); };
  return h('div', { className: cx('dt-drop-wrap', className) },
    h('label', { className: 'dt-drop', 'data-over': over ? '' : undefined, 'data-disabled': disabled ? '' : undefined, onDragEnter: (e) => { e.preventDefault(); depth.current += 1; if (!disabled) setOver(true); }, onDragOver: (e) => e.preventDefault(), onDragLeave: () => { depth.current -= 1; if (depth.current <= 0) { depth.current = 0; setOver(false); } }, onDrop: (e) => { e.preventDefault(); depth.current = 0; setOver(false); add(e.dataTransfer.files); } },
      h('input', { ref: input, type: 'file', className: 'dt-sr', accept, multiple, disabled, 'aria-describedby': hint !== undefined ? id : undefined, onChange: (e) => { add(e.target.files); e.target.value = ''; } }),
      h('span', { className: 'dt-drop__key', 'aria-hidden': 'true' }, h('span', { className: 'dt-drop__cap' }, h(Icon, { name: 'upload' }))),
      h('span', { className: 'dt-drop__label' }, label, h('span', { className: 'dt-drop__browse' }, browseLabel)), hint !== undefined ? h('span', { id, className: 'dt-choice__hint' }, hint) : null),
    h('div', { role: 'status', className: 'dt-drop__status' }, refused.length ? h('p', { key: refused.join(), className: 'dt-field__msg', 'data-tone': 'error' }, h(Icon, { name: 'alert', size: 'sm' }), h('span', null, `${refused.join(', ')} not added. This takes ${accept.split(',').map((a) => a.trim()).join(', ')}`)) : null),
    h('ul', { ref: list, className: 'dt-drop__files', 'aria-label': 'Chosen files' }, files.map((f, i) => h('li', { key: f.name, 'data-flip-id': f.name, className: 'dt-drop__file' }, h(Icon, { name: 'file' }), h('span', { className: 'dt-drop__name' }, f.name), h('span', { className: 'dt-drop__size' }, sizeText(f.size)),
      h('button', { type: 'button', className: 'dt-iconkey', 'aria-label': `Remove ${f.name}`, disabled, onClick: () => remove(i) }, h(Icon, { name: 'x' }))))));
}

// ---------- AccentPicker ----------
export function AccentPicker({ label = 'Accent', options = HUES, value, defaultValue = 'navy', onValueChange, showName = true, className, ...rest }) {
  const [picked, setPicked] = useControlled(value, defaultValue, onValueChange); const id = useId(); const rove = useRoving(options, picked, setPicked);
  return h('div', { className: cx('dt-accents', className), ...rest }, h('div', { className: 'dt-progress__head' }, h('span', { id }, label), showName ? h('span', { className: 'dt-progress__value' }, cap1(picked)) : null),
    h('div', { role: 'radiogroup', 'aria-labelledby': id, className: 'dt-accents__row', onKeyDown: rove.onKeyDown }, options.map((o) => h('button', { key: o, type: 'button', role: 'radio', 'data-accent': o, 'aria-checked': o === picked ? 'true' : 'false', 'aria-label': cap1(o), title: cap1(o), tabIndex: rove.tab(o), ref: (el) => { rove.refs.current[o] = el; }, className: 'dt-accents__key', onClick: () => { if (o !== picked) setPicked(o); } }, h('span', { className: 'dt-accents__cap', 'data-wipe': o === picked ? 'in' : 'out' }, h(Wipe, null, h(Icon, { name: 'check' })))))));
}

