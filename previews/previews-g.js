module.exports = {
EdgeGlow: ['Micro', 380, `
var STEPS = [{ t: 'Ready', on: false, r: 'idle' }, { t: 'Listening', on: true, r: 'loading' }, { t: 'Checking times', on: true, r: 'loading' }, { t: 'Booking', on: true, r: 'loading' }, { t: 'Booked', on: false, r: 'done' }];
function Demo() {
  var s = useState(1), at = s[0], set = s[1], timer = React.useRef(0), now = STEPS[at];
  function play() { clearTimeout(timer.current); set(0); var i = 0; (function next() { timer.current = setTimeout(function () { i += 1; set(i); if (i < 4) next(); }, i ? 1500 : 350); })(); }
  React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
  var slip = h(D.ArcMove, { id: 'visit', className: 'dt-badge', style: { width: 'fit-content' } }, 'Tuesday 10:30');
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '520px', gap: '20px' } }, h(D.EdgeGlow, { active: now.on, radius: 14 }, h('div', { style: { display: 'flex', alignItems: 'center', gap: '16px', boxSizing: 'border-box', minHeight: '104px', padding: '20px 24px', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', background: 'var(--card)' } }, h(D.RingCheck, { state: now.r, label: now.t, doneLabel: 'Booked' }), h('div', { style: { flex: 1 } }, h(D.TextMorph, { text: now.t, style: { fontSize: '20px', lineHeight: '28px', fontWeight: 500 } }), h('div', { style: { color: 'var(--foreground-soft)', fontSize: '14px' } }, 'Sample call')), at === 2 || at === 3 ? slip : null)),
    h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: '40px', padding: '4px 0', borderTop: '1px solid var(--border)', paddingTop: '16px' } }, h('span', null, 'Next visit'), at === 4 ? slip : h('span', { style: { color: 'var(--foreground-soft)' } }, 'Nothing yet')), h('div', { className: 'dt-row' }, h(D.Button, { variant: 'primary', onClick: play }, 'Play a call'), h('p', { className: 'dt-stage__note' }, 'Glow, ring, words and arc working together')));
}`],
ArcMove: ['Micro', 260, `
function Demo() {
  var s = useState('new'), at = s[0], set = s[1];
  var chip = h(D.ArcMove, { id: 'chip', style: { padding: '8px 14px', borderRadius: 'var(--radius-md)', background: 'var(--primary)', color: 'var(--on-primary)', fontWeight: 500 } }, 'Dana, 2:30');
  function slot(id, t) { return h('div', { style: { flex: '1 1 0', minWidth: 0 } }, h('p', { style: { margin: '0 0 8px', color: 'var(--foreground-soft)', fontSize: '14px' } }, t), h('div', { style: { display: 'grid', placeItems: 'center', height: '76px', border: '1px dashed var(--input)', borderRadius: 'var(--radius-lg)' } }, at === id ? chip : null)); }
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '20px' } }, h('div', { style: { display: 'flex', gap: '16px' } }, slot('new', 'Waiting'), slot('mid', 'Today'), slot('done', 'Seen')), h('div', { className: 'dt-row' }, h(D.Button, { onClick: function () { set(at === 'new' ? 'mid' : at === 'mid' ? 'done' : 'new'); } }, 'Move the visit'), h('p', { className: 'dt-stage__note' }, 'Sample visit')));
}`],
TextMorph: ['Micro', 220, `
function Demo() {
  var words = ['Answering', 'Booking', 'Texting back', 'Booked'], s = useState(0);
  return h('div', { className: 'dt-stage dt-stage--stack' }, h(D.TextMorph, { text: words[s[0]], style: { fontFamily: 'var(--font-display)', fontSize: '40px', lineHeight: '48px', fontWeight: 600 } }), h(D.Button, { onClick: function () { s[1]((s[0] + 1) % words.length); } }, 'Next word'));
}`],
Stagger: ['Micro', 330, `
function Demo() {
  var s = useState(true), on = s[0];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { justifyContent: 'flex-end', minHeight: '330px', gap: '12px' } }, h(D.Stagger, { open: on, start: 'last', style: { display: 'grid', gap: '8px', justifyItems: 'start' } }, [['phone', 'Call back'], ['send', 'Send a text'], ['calendar', 'Book a visit'], ['users', 'Hand to a person']].reverse().map(function (r, i) { return h(D.Button, { key: r[1], icon: r[0] }, r[1]); })), h(D.Button, { variant: 'primary', 'aria-expanded': on ? 'true' : 'false', onClick: function () { s[1](!on); } }, on ? 'Close' : 'Actions'));
}`],
Genie: ['Micro', 420, `
function Demo() {
  var s = useState(true), to = React.useRef(null);
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '48px' } }, h(D.Genie, { open: s[0], target: to, style: { width: '360px', maxWidth: '100%' } }, h(D.Card, { title: 'Tuesday 17 March, 10:30', text: 'Cleaning with Dana, 45 minutes. A sample booking.' }, h(D.Button, { variant: 'primary', size: 'sm', onClick: function () { s[1](false); } }, 'Put it away'))), h('div', { style: { display: 'flex', justifyContent: 'center' } }, h('span', { ref: to, tabIndex: -1, style: { display: 'inline-block' } }, h(D.Button, { onClick: function () { s[1](!s[0]); } }, 'Bookings'))));
}`],
IconSwap: ['Micro', 170, `
function Demo() {
  var s = useState({ a: false, b: false, c: false, d: false }); var v = s[0];
  function key(k, off, on, l1, l2) { return h('button', { type: 'button', className: 'dt-iconkey', style: { width: 44, height: 44, border: '1px solid var(--input)' }, 'aria-label': v[k] ? l2 : l1, onClick: function () { var n = Object.assign({}, v); n[k] = !v[k]; s[1](n); } }, h(D.IconSwap, { name: v[k] ? on : off })); }
  return h('div', { className: 'dt-stage dt-stage--stack' }, h('div', { className: 'dt-row' }, key('a', 'play', 'pause', 'Play', 'Pause'), key('b', 'mic', 'micoff', 'Mute', 'Unmute'), key('c', 'copy', 'check', 'Copy', 'Copied'), key('d', 'menu', 'x', 'Open menu', 'Close menu')), h('p', { className: 'dt-stage__note' }, 'Press any of them'));
}`],
ExpandSearch: ['Micro', 200, `
function Demo() {
  var s = useState('');
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } }, h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', padding: '8px 8px 8px 20px', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', background: 'var(--card)' } }, h('strong', { style: { fontWeight: 500 } }, 'Calls'), h(D.ExpandSearch, { side: 'end', label: 'Search calls', placeholder: 'Name or number', value: s[0], onValueChange: s[1] })), h('div', null, h(D.ExpandSearch, { defaultOpen: true, label: 'Search help', placeholder: 'Search help' })));
}`],
RingCheck: ['Micro', 220, `
function Demo() {
  var s = useState({ p: 0.4, d: false }), v = s[0], t = React.useRef(0); React.useEffect(function () { return function () { clearInterval(t.current); }; }, []);
  function run() { clearInterval(t.current); var p = 0; s[1]({ p: 0, d: false }); t.current = setInterval(function () { p += 0.12; if (p >= 1) { clearInterval(t.current); s[1]({ p: 1, d: true }); } else s[1]({ p: p, d: false }); }, 140); }
  return h('div', { className: 'dt-stage dt-stage--stack' }, h('div', { className: 'dt-row', style: { gap: '28px' } }, h(D.RingCheck, { state: v.d ? 'done' : 'loading', value: v.p, size: 72, label: 'Sending', doneLabel: 'Text sent' }), h(D.RingCheck, { state: 'loading' }), h(D.RingCheck, { state: 'idle' }), h(D.RingCheck, { state: 'done' })), h(D.Button, { onClick: run }, v.d ? 'Send again' : 'Send a text'));
}`],
};
