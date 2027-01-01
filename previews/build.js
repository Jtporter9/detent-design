const fs = require('fs'); const path = require('path');
const out = path.join(__dirname, '../artifact/project/components');
const FONTS = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap';
const heights = fs.existsSync(path.join(__dirname, 'heights.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'heights.json'), 'utf8')) : {};
const page = (name, group, height, script) => `<!-- @dsCard group="${group}" height=${heights[name] || height} -->
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${name}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
</head>
<body>
<div id="root"></div>
<script>
var D = window.Detent, h = React.createElement, useState = React.useState;
${script.trim()}
ReactDOM.createRoot(document.getElementById('root')).render(h(Demo));
</script>
</body>
</html>
`;
const P = {};
P.Button = ['Actions', 232, `
function wait(ms) { return new Promise(function (done) { setTimeout(done, ms); }); }
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack' },
    h('div', { className: 'dt-row' },
      h(D.Button, { variant: 'primary', action: function () { return wait(1400); }, loadingLabel: 'Saving', doneLabel: 'Saved' }, 'Save changes'),
      h(D.Button, null, 'Preview'),
      h(D.Button, { variant: 'ghost' }, 'Cancel'),
      h(D.Button, { variant: 'destructive' }, 'Delete project'),
      h(D.Button, { disabled: true }, 'Not available')),
    h('div', { className: 'dt-row' },
      h(D.Button, { variant: 'primary', size: 'sm' }, 'Small'),
      h(D.Button, { variant: 'primary' }, 'Default'),
      h(D.Button, { variant: 'primary', size: 'lg' }, 'Large'),
      h(D.Button, { size: 'lg' }, h(D.Icon, { name: 'plus' }), 'New invoice')),
    h('p', { className: 'dt-stage__note' }, 'Press and hold a button to see it squeeze. In this demo Save changes waits 1.4 seconds and sends nothing.'));
}`];
P.Tabs = ['Navigation', 200, `
function Demo() {
  var items = [
    { value: 'overview', label: 'Overview', content: h('p', { style: { margin: 0, maxWidth: '60ch' } }, '14 invoices went out this week. 11 are paid, 3 are waiting on the client.') },
    { value: 'activity', label: 'Activity', content: h('p', { style: { margin: 0, maxWidth: '60ch' } }, 'The March run was scheduled on Monday and sent on Tuesday at 9:00.') },
    { value: 'members', label: 'Members', content: h('p', { style: { margin: 0, maxWidth: '60ch' } }, 'Four people can send invoices. Two more can view them.') },
    { value: 'billing', label: 'Billing', content: h('p', { style: { margin: 0, maxWidth: '60ch' } }, 'The studio plan renews on 1 April.') }
  ];
  return h('div', { className: 'dt-stage dt-stage--stack' }, h(D.Tabs, { items: items, label: 'Project sections', defaultValue: 'overview' }),
    h('p', { className: 'dt-stage__note' }, 'Click a tab, or focus one and use the arrow keys. The highlight slides on the snap spring.'));
}`];
P.Switch = ['Inputs', 200, `
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack' },
    h(D.Switch, { defaultChecked: true, label: 'Email receipts', hint: 'Send a receipt when an invoice is paid' }),
    h(D.Switch, { label: 'Weekly summary', hint: 'Mondays at 9:00' }),
    h(D.Switch, { disabled: true, label: 'Text alerts', hint: 'Add a phone number to turn this on' }));
}`];
P.Checkbox = ['Inputs', 220, `
function Demo() {
  var names = ['Stripe payouts', 'Timesheets', 'Expenses'];
  var s = useState([true, false, true]); var picked = s[0], setPicked = s[1];
  var count = picked.filter(Boolean).length;
  var all = count === names.length ? true : count === 0 ? false : 'mixed';
  return h('div', { className: 'dt-stage dt-stage--stack', style: { gap: '12px' } },
    h(D.Checkbox, { checked: all, onCheckedChange: function () { setPicked(names.map(function () { return all !== true; })); }, label: 'Include every source' }),
    h('div', { style: { display: 'grid', gap: '12px', paddingInlineStart: '34px' } }, names.map(function (name, i) {
      return h(D.Checkbox, { key: name, checked: picked[i], label: name, onCheckedChange: function (v) { setPicked(picked.map(function (p, k) { return k === i ? v : p; })); } });
    })));
}`];
P.Field = ['Inputs', 220, `
function Demo() {
  var s = useState('ana@northfield'); var email = s[0], setEmail = s[1];
  var bad = email.length > 0 && !/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email);
  return h('div', { className: 'dt-stage', style: { alignItems: 'flex-start' } },
    h('div', { style: { width: '280px', maxWidth: '100%' } },
      h(D.Field, { label: 'Billing email', type: 'email', value: email, autoComplete: 'off', onChange: function (e) { setEmail(e.target.value); }, hint: 'Receipts go here', error: bad ? 'Add the part after the dot, like .com' : undefined })),
    h('div', { style: { width: '280px', maxWidth: '100%' } },
      h(D.Field, { label: 'Project name', placeholder: 'March invoice run', hint: 'Shown on every invoice' })),
    h('div', { style: { width: '280px', maxWidth: '100%' } },
      h(D.Field, { label: 'Client ID', value: 'NF-2041', disabled: true, readOnly: true, hint: 'Set by your account owner' })));
}`];
P.Card = ['Surfaces', 260, `
function Demo() {
  var s = useState(0); var opened = s[0], setOpened = s[1];
  return h('div', { className: 'dt-stage', style: { alignItems: 'stretch' } },
    h('div', { style: { width: '320px', maxWidth: '100%' } },
      h(D.Card, { title: 'March invoice run', text: '14 invoices, sent Tuesday at 9:00.', meta: opened ? 'Opened ' + opened + (opened === 1 ? ' time' : ' times') : 'Move the pointer across it, then press', onClick: function () { setOpened(opened + 1); } })),
    h('div', { style: { width: '320px', maxWidth: '100%' } },
      h(D.Card, { title: 'Plain card', text: 'A card that goes nowhere stays flat.', meta: 'Not interactive' })));
}`];
P.Badge = ['Surfaces', 120, `
function Demo() {
  return h('div', { className: 'dt-stage' },
    h(D.Badge, null, 'Draft'),
    h(D.Badge, { tone: 'outline' }, 'Version 2.4'),
    h(D.Badge, { tone: 'primary' }, 'New'),
    h(D.Badge, { tone: 'success' }, 'Paid'),
    h(D.Badge, { tone: 'warning' }, 'Due in 3 days'),
    h(D.Badge, { tone: 'destructive' }, 'Payment failed'),
    h(D.Badge, { tone: 'success', live: true }, 'Syncing now'));
}`];
P.SlidingNumber = ['Feedback', 240, `
function Demo() {
  var s = useState(1284); var n = s[0], setN = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { gap: '16px' } },
    h('div', { style: { display: 'flex', gap: '48px', flexWrap: 'wrap' } },
      h('div', null, h('p', { className: 'figure', style: { margin: 0 } }, h(D.SlidingNumber, { value: n })), h('p', { className: 'dt-stage__note' }, 'Invoices sent this year')),
      h('div', null, h('p', { className: 'figure', style: { margin: 0 } }, h(D.SlidingNumber, { value: n * 186, format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } })), h('p', { className: 'dt-stage__note' }, 'Billed this year'))),
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', onClick: function () { setN(n + 37); } }, 'Add 37'),
      h(D.Button, { size: 'sm', onClick: function () { setN(Math.max(0, n - 120)); } }, 'Remove 120'),
      h(D.Button, { size: 'sm', variant: 'ghost', onClick: function () { setN(1284); } }, 'Reset')));
}`];
P.Toast = ['Feedback', 300, `
function Demo() {
  var t = D.useToasts([{ id: 'first', tone: 'success', title: 'Invoice run scheduled', text: 'It goes out Monday at 9:00.', duration: 0 }]);
  return h('div', { className: 'dt-stage dt-stage--stack' },
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', onClick: function () { t.push({ tone: 'success', title: 'Export sent to finance', text: 'It will arrive in a minute or two.' }); } }, 'Send an export'),
      h(D.Button, { size: 'sm', onClick: function () { t.push({ tone: 'destructive', title: 'The mail server did not answer', text: 'Nothing was sent. Try again in a minute.' }); } }, 'Make it fail')),
    h(D.Toaster, { inline: true, toasts: t.toasts, onDismiss: t.dismiss }));
}`];
P.Stepper = ['Navigation', 260, `
function Demo() {
  var steps = [{ label: 'Account' }, { label: 'Workspace' }, { label: 'Team' }, { label: 'Launch' }];
  var s = useState(1); var at = s[0], setAt = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '640px' } },
    h(D.Stepper, { steps: steps, current: at, onStepChange: setAt, label: 'Setup' }),
    h(D.Progress, { label: 'Setup', value: (at / steps.length) * 100 }),
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', disabled: at === 0, onClick: function () { setAt(at - 1); } }, 'Back'),
      h(D.Button, { size: 'sm', variant: 'primary', disabled: at === steps.length, onClick: function () { setAt(at + 1); } }, at >= steps.length - 1 ? 'Finish setup' : 'Continue')));
}`];
P.Loader = ['Feedback', 140, `
function Demo() {
  return h('div', { className: 'dt-stage', style: { gap: '40px' } },
    h(D.Loader, null),
    h(D.Loader, { size: 'lg' }),
    h(D.Loader, { variant: 'keys' }),
    h(D.Loader, { variant: 'keys', size: 'lg' }),
    h(D.Loader, { showLabel: true, label: 'Loading invoices' }));
}`];
P.Dock = ['Navigation', 180, `
function Demo() {
  var s = useState('inbox'); var current = s[0], setCurrent = s[1];
  var items = [['home', 'Home', 'home'], ['inbox', 'Inbox', 'inbox'], ['reports', 'Reports', 'chart'], ['team', 'Team', 'users'], ['settings', 'Settings', 'sliders']].map(function (it) {
    return { id: it[0], label: it[1], icon: h(D.Icon, { name: it[2] }) };
  });
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'center' } },
    h(D.Dock, { items: items, current: current, onSelect: setCurrent, label: 'Workspace' }),
    h('p', { className: 'dt-stage__note' }, 'Move the pointer along the dock: nearby keys rise to meet it. The current page stays filled.'));
}`];
P.KineticText = ['Moments', 260, `
function Demo() {
  var s = useState(0); var run = s[0], setRun = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { gap: '16px' } },
    h(D.KineticText, { as: 'h1', className: 'display', text: 'Press it. It presses back', replay: run }),
    h('p', { className: 'lead', style: { margin: 0, color: 'var(--foreground-soft)' } }, 'One set of controls for ',
      h(D.KineticSwap, { words: ['dashboards', 'checkouts', 'booking flows', 'the next client'], replay: run, style: { color: 'var(--foreground)' } })),
    h(D.Button, { size: 'sm', onClick: function () { setRun(run + 1); } }, 'Play it again'));
}`];
P.Flow = ['Moments', 320, `
function Demo() {
  var s = useState(0); var cells = s[0], setCells = s[1];
  var r = useState(false); var running = r[0], setRunning = r[1];
  React.useEffect(function () {
    if (!running) return undefined;
    if (cells >= 9) { setRunning(false); return undefined; }
    var t = setTimeout(function () { setCells(cells + 1); }, 420);
    return function () { clearTimeout(t); };
  }, [running, cells]);
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } },
    h(D.Flow, { sources: ['Stripe payouts', 'Timesheets', 'Expenses'], node: 'Reconcile', output: 'March report', progress: cells / 9, active: running }),
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', variant: 'primary', disabled: running, onClick: function () { setCells(0); setRunning(true); } }, cells >= 9 ? 'Run it again' : 'Run the flow'),
      h(D.Button, { size: 'sm', variant: 'ghost', disabled: running || cells === 0, onClick: function () { setCells(0); } }, 'Reset')));
}`];
for (const x of ['a', 'b', 'c', 'd', 'e', 'f', 'g'].filter((x) => fs.existsSync(path.join(__dirname, `previews-${x}.js`)))) Object.assign(P, require(`./previews-${x}.js`));
for (const [name, [group, height, script]] of Object.entries(P)) {
  fs.mkdirSync(path.join(out, name), { recursive: true });
  fs.writeFileSync(path.join(out, name, 'preview.html'), page(name, group, height, script));
}
console.log(Object.keys(P).length, 'previews');
