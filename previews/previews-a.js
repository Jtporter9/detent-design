// Previews for the overlay set. Same shape as the P entries in mkpreviews.js: [group, height, script].
const P = {};
P.Dialog = ['Overlays', 420, `
function Demo() {
  var s = useState(false); var open = s[0], setOpen = s[1];
  var d = useState(false); var drafted = d[0], setDrafted = d[1];
  var shut = function () { setOpen(false); };
  var foot = function (onDone) {
    return [h(D.Button, { key: 'c', variant: 'ghost', onClick: onDone }, 'Keep it'),
      h(D.Button, { key: 'd', variant: 'destructive', onClick: function () { setDrafted(true); if (onDone) onDone(); } }, 'Void invoice')];
  };
  var text = 'Northfield Studio can no longer pay it, and the number is not used again.';
  return h('div', { className: 'dt-stage', style: { minHeight: '420px', alignContent: 'center', gap: '32px' } },
    h(D.Dialog, { inline: true, dismissible: false, title: 'Void invoice NF-2041?', text: text, footer: foot() }),
    h('div', { style: { display: 'grid', gap: '12px', justifyItems: 'start', flex: '1 1 220px' } },
      h(D.Button, { onClick: function () { setOpen(true); } }, 'Open the dialog'),
      h('p', { className: 'dt-stage__note' }, drafted ? 'You pressed Void invoice. This is a demo, so nothing was voided.' : 'The panel on this card is the inline version. The button opens the real one over the page.')),
    h(D.Dialog, { open: open, onOpenChange: setOpen, title: 'Void invoice NF-2041?', text: text, footer: foot(shut) }));
}`];
P.Sheet = ['Overlays', 460, `
function Demo() {
  var s = useState(null); var side = s[0], setSide = s[1];
  var o = useState(false); var open = o[0], setOpen = o[1];
  var show = function (which) { return function () { setSide(which); setOpen(true); }; };
  var shut = function () { setOpen(false); };
  var body = function () {
    return h('div', { style: { display: 'grid', gap: '8px' } },
      h(D.Field, { label: 'Client name', defaultValue: 'Northfield Studio' }),
      h(D.Field, { label: 'Billing email', type: 'email', defaultValue: 'accounts@northfield.example', hint: 'Invoices and receipts go here' }));
  };
  return h('div', { className: 'dt-stage', style: { minHeight: '460px', alignContent: 'center', gap: '32px' } },
    h(D.Sheet, { inline: true, dismissible: false, size: 'sm', title: 'Client details', text: 'Used on every new invoice.', footer: [h(D.Button, { key: 'c', variant: 'ghost' }, 'Cancel'), h(D.Button, { key: 's', variant: 'primary' }, 'Save details')] }, body()),
    h('div', { style: { display: 'grid', gap: '12px', justifyItems: 'start', flex: '1 1 220px' } },
      h('div', { className: 'dt-row' },
        h(D.Button, { onClick: show('right') }, 'Open from the right'),
        h(D.Button, { onClick: show('bottom') }, 'Open from the bottom')),
      h('p', { className: 'dt-stage__note' }, 'The panel on this card is the inline version. In this demo Save details closes the sheet and saves nothing.')),
    h(D.Sheet, { side: side || 'right', open: open, onOpenChange: setOpen, title: 'Client details', text: 'Used on every new invoice.', footer: [h(D.Button, { key: 'c', variant: 'ghost', onClick: shut }, 'Cancel'), h(D.Button, { key: 's', variant: 'primary', onClick: shut }, 'Save details')] }, body()));
}`];
P.Popover = ['Overlays', 380, `
function Demo() {
  var s = useState('14'); var days = s[0], setDays = s[1];
  return h('div', { className: 'dt-stage', style: { minHeight: '380px', alignContent: 'space-between', alignItems: 'flex-start', justifyContent: 'space-between' } },
    h(D.Popover, { defaultOpen: true, label: 'Payment terms', trigger: h(D.Button, null, h(D.Icon, { name: 'calendar' }), 'Payment terms') },
      function (close) {
        return h('div', { style: { display: 'grid', gap: '12px' } },
          h('p', { style: { margin: 0, fontSize: '14px', lineHeight: '20px', color: 'var(--foreground-soft)' } }, 'Counted from the day the invoice is sent. Weekends count.'),
          h(D.Field, { label: 'Days to pay', type: 'number', min: 0, value: days, onChange: function (e) { setDays(e.target.value); }, hint: 'Applies to new invoices only' }),
          h('div', { className: 'dt-row', style: { justifyContent: 'flex-end' } },
            h(D.Button, { size: 'sm', variant: 'primary', onClick: close }, 'Use these terms')));
      }),
    h('p', { className: 'dt-stage__note', style: { flex: '0 1 300px' } }, 'The panel belongs to its key and the page stays usable. Press outside it, or Escape, to close it.'));
}`];
P.Menu = ['Overlays', 380, `
function Demo() {
  var s = useState(true); var pinned = s[0], setPinned = s[1];
  var l = useState(''); var last = l[0], setLast = l[1];
  var d = useState(document.documentElement.getAttribute('data-theme') === 'dark'); var dark = d[0], setDark = d[1];
  var items = [
    { heading: 'Invoice NF-2041' },
    { id: 'edit', label: 'Edit', icon: 'pencil', shortcut: 'E' },
    { id: 'duplicate', label: 'Duplicate', icon: 'copy', shortcut: 'D' },
    { id: 'send', label: 'Send again', icon: 'inbox', disabled: true },
    { id: 'pin', label: 'Pinned to the top', checked: pinned, onSelect: function () { setPinned(!pinned); } },
    { id: 'theme', label: 'Dark theme', icon: dark ? 'moon' : 'sun', control: 'switch', checked: dark, onSelect: function () { setDark(!dark); } },
    { separator: true },
    { id: 'delete', label: 'Delete', icon: 'trash', tone: 'destructive' }
  ];
  var names = { edit: 'Edit', duplicate: 'Duplicate', pin: 'Pinned to the top', theme: 'Dark theme', 'delete': 'Delete' };
  return h('div', { className: 'dt-stage', style: { minHeight: '380px', alignContent: 'space-between', alignItems: 'flex-start', justifyContent: 'space-between' } },
    h(D.Menu, { defaultOpen: true, label: 'Invoice actions', items: items, onSelect: function (id) { setLast(names[id]); }, trigger: h(D.Button, null, 'Invoice actions', h(D.Icon, { name: 'chevron' })) }),
    h('p', { className: 'dt-stage__note', style: { flex: '0 1 300px' } }, last ? 'You picked ' + last + '. This is a demo, so no invoice changed.' : 'Move the pointer down the list, or use the arrow keys. Send again is off because the invoice is already paid. Dark theme only flips its own switch here.'));
}`];
P.Tooltip = ['Overlays', 180, `
function Demo() {
  var tools = [['Search invoices', 'search', '/'], ['Duplicate', 'copy', 'D'], ['Download as a file', 'file', null], ['Invoice settings', 'sliders', null]];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { minHeight: '180px', justifyContent: 'flex-end', gap: '16px' } },
    h('div', { className: 'dt-row', style: { paddingInlineStart: '32px' } }, tools.map(function (t, i) {
      return h(D.Tooltip, { key: t[0], label: t[0], shortcut: t[2] || undefined, defaultOpen: i === 0 }, h(D.Button, { 'aria-label': t[0] }, h(D.Icon, { name: t[1] })));
    })),
    h('p', { className: 'dt-stage__note' }, 'Rest the pointer on a key for 300ms, or reach it with Tab, where the label shows at once.'));
}`];
P.Command = ['Overlays', 460, `
function Demo() {
  var s = useState(''); var last = s[0], setLast = s[1];
  var o = useState(false); var open = o[0], setOpen = o[1];
  var items = [
    { id: 'new', label: 'New invoice', group: 'Actions', icon: 'plus', shortcut: 'N' },
    { id: 'reminder', label: 'Send a payment reminder', group: 'Actions', icon: 'inbox', keywords: 'overdue late chase' },
    { id: 'export', label: 'Export March to a file', group: 'Actions', icon: 'file', keywords: 'csv download' },
    { id: 'clients', label: 'Clients', group: 'Go to', icon: 'users' },
    { id: 'reports', label: 'Reports', group: 'Go to', icon: 'chart', keywords: 'revenue totals' },
    { id: 'settings', label: 'Settings', group: 'Go to', icon: 'sliders', keywords: 'billing terms' }
  ];
  var pick = function (id) { setLast(items.filter(function (it) { return it.id === id; })[0].label); setOpen(false); };
  return h('div', { className: 'dt-stage dt-stage--stack', style: { minHeight: '460px', gap: '16px' } },
    h(D.Command, { items: items, onSelect: pick, label: 'Commands', placeholder: 'Search actions and pages' }),
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', onClick: function () { setOpen(true); } }, 'Open it in a dialog'),
      h('p', { className: 'dt-stage__note' }, last ? 'You picked ' + last + '. This is a demo, so nothing ran.' : 'Try typing late, which finds the reminder by its keywords.')),
    h(D.Dialog, { open: open, onOpenChange: setOpen, title: 'Find a command', size: 'lg' },
      h(D.Command, { items: items, onSelect: pick, autoFocus: true, placeholder: 'Search actions and pages' })));
}`];
module.exports = P;
