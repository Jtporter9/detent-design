// Previews for SpotlightNav, Breadcrumbs, Pagination, Accordion, Avatar, Table, Stat, Alert, EmptyState and Skeleton. Same shape as P in mkpreviews.js.
module.exports = {
  SpotlightNav: ['Navigation', 180, `
function Demo() {
  var s = useState('invoices'); var current = s[0], setCurrent = s[1];
  var items = [['overview', 'Overview'], ['invoices', 'Invoices'], ['clients', 'Clients'], ['reports', 'Reports'], ['settings', 'Settings']].map(function (it) { return { id: it[0], label: it[1] }; });
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '16px' } },
    h(D.SpotlightNav, { brand: 'Fieldwork', label: 'Main', items: items, current: current, onSelect: setCurrent, action: h(D.Button, { variant: 'primary', size: 'sm' }, 'New invoice') }),
    h('p', { className: 'dt-stage__note' }, 'Move the pointer along the links and the highlight follows. It goes back to the current page when you leave. Under 620px the links fold into a menu.'));
}`],
  Breadcrumbs: ['Navigation', 180, `
function Demo() {
  var s = useState('Nothing pressed yet'); var said = s[0], setSaid = s[1];
  var names = { clients: 'Clients', northfield: 'Northfield clinic', projects: 'Projects', site: 'Site rebuild', invoices: 'Invoices' };
  var say = function (id) { setSaid('You pressed ' + names[id]); };
  return h('div', { className: 'dt-stage dt-stage--stack', style: { gap: '20px' } },
    h(D.Breadcrumbs, { label: 'Short trail', onSelect: say, items: [{ id: 'clients', label: 'Clients' }, { id: 'northfield', label: 'Northfield clinic' }, { id: 'here', label: 'Contacts' }] }),
    h(D.Breadcrumbs, { label: 'Long trail', onSelect: say, items: [{ id: 'clients', label: 'Clients' }, { id: 'northfield', label: 'Northfield clinic' }, { id: 'projects', label: 'Projects' }, { id: 'site', label: 'Site rebuild' }, { id: 'invoices', label: 'Invoices' }, { id: 'here', label: 'INV-0142' }] }),
    h('p', { className: 'dt-stage__note', role: 'status' }, said + '. The three dots hold the pages in between.'));
}`],
  Pagination: ['Navigation', 170, `
function Demo() {
  var s = useState(6); var page = s[0], setPage = s[1];
  var from = (page - 1) * 25 + 1;
  return h('div', { className: 'dt-stage dt-stage--stack', style: { gap: '16px' } },
    h(D.Pagination, { page: page, count: 12, onPageChange: setPage, label: 'Invoice pages' }),
    h('p', { className: 'dt-stage__note', role: 'status' }, 'Invoices ' + from + ' to ' + Math.min(from + 24, 288) + ' of 288'));
}`],
  Accordion: ['Surfaces', 420, `
function Demo() {
  var items = [
    { id: 'send', title: 'When do invoices go out', content: 'On the day you pick, at 9:00 in the time zone of the client. You can hold a run until an hour before.' },
    { id: 'late', title: 'What happens when one is late', content: 'The client gets a reminder after 3 days and another after 10. After that it is up to you: call them, or pause the project.' },
    { id: 'edit', title: 'Can I change an invoice after sending it', content: 'No. Void it and send a corrected one. Both stay on the record with the same project number.' },
    { id: 'who', title: 'Who can see the amounts', content: 'Owners and bookkeepers. Everyone else sees the status and the due date.' }
  ];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '720px' } },
    h(D.Accordion, { items: items, defaultOpen: 'late' }));
}`],
  Avatar: ['Surfaces', 250, `
function Demo() {
  var team = ['Ana Whitlock', 'Joss Marlow', 'Priya Denholm', 'Teo Lindqvist', 'Mara Osei', 'Wim Castell', 'Ruth Abara'].map(function (n) { return { name: n }; });
  var hues = [['Ana Whitlock', 'navy'], ['Joss Marlow', 'clay'], ['Priya Denholm', 'mulberry'], ['Teo Lindqvist', 'cobalt'], ['Mara Osei', 'teal'], ['Wim Castell', 'pine'], ['Ruth Abara', 'slate']];
  return h('div', { className: 'dt-stage dt-stage--stack' },
    h('div', { className: 'dt-row' },
      h(D.Avatar, { name: 'Ana Whitlock', size: 'sm' }), h(D.Avatar, { name: 'Ana Whitlock' }), h(D.Avatar, { name: 'Ana Whitlock', size: 'lg' })),
    h('div', { className: 'dt-row' }, hues.map(function (p) { return h(D.Avatar, { key: p[0], name: p[0], hue: p[1] }); })),
    h('div', { className: 'dt-row' },
      h(D.AvatarGroup, { people: team, label: 'People on this project' }),
      h('p', { className: 'dt-stage__note' }, 'Seven people on this project, four shown')));
}`],
  LabelRows: ['Surfaces', 300, `
function Demo() {
  return h('div', { className: 'dt-stage', style: { alignItems: 'flex-start', gap: '48px' } },
    h('div', { style: { flex: '1 1 320px', minWidth: 0 } }, h(D.LabelRows, { label: 'Plan for Saturday', items: [{ label: '7:30', text: 'Breakfast at the lodge' }, { label: '8:45', text: 'First lift. Meet at the ticket office' }, { label: '12:30', text: 'Lunch halfway down, table for six' }, { text: 'Sample plan. If it snows hard, the morning moves to Sunday.' }] })),
    h('div', { style: { flex: '1 1 260px', minWidth: 0 } }, h(D.Card, { title: 'Site visit' }, h(D.LabelRows, { label: 'Site visit', items: [{ label: 'Day', text: 'Tuesday 17 March' }, { label: 'Where', text: 'Northfield clinic, back entrance' }, { label: 'Bring', text: 'Floor plan and the two sample boards' }] }))));
}`],
  Table: ['Surfaces', 460, `
function Demo() {
  var rows = [
    { id: 'INV-0142', client: 'Northfield clinic', owner: 'Ana Whitlock', status: 'Paid', due: '2026-03-04', amount: 4200 },
    { id: 'INV-0143', client: 'Harbour bakery', owner: 'Joss Marlow', status: 'Due in 3 days', due: '2026-03-18', amount: 860 },
    { id: 'INV-0144', client: 'Quill and page', owner: 'Ana Whitlock', status: 'Overdue', due: '2026-03-01', amount: 12750 },
    { id: 'INV-0145', client: 'Tidewater dental', owner: 'Mara Osei', status: 'Paid', due: '2026-03-09', amount: 1980 },
    { id: 'INV-0146', client: 'Alder housing', owner: 'Teo Lindqvist', status: 'Draft', due: '2026-03-27', amount: 6400 }
  ];
  var tone = { Paid: 'success', Overdue: 'destructive', Draft: 'neutral', 'Due in 3 days': 'warning' };
  var money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  var day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  var columns = [
    { key: 'id', label: 'Invoice', sortable: true },
    { key: 'client', label: 'Client', sortable: true },
    { key: 'owner', label: 'Owner', render: function (r) { return h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px' } }, h(D.Avatar, { name: r.owner, size: 'sm', 'aria-hidden': 'true' }), r.owner); } },
    { key: 'status', label: 'Status', render: function (r) { return h(D.Badge, { tone: tone[r.status] }, r.status); } },
    { key: 'due', label: 'Due', sortable: true, render: function (r) { return day.format(new Date(r.due)); } },
    { key: 'amount', label: 'Amount', align: 'end', sortable: true, sortValue: function (r) { return r.amount; }, render: function (r) { return money.format(r.amount); } }
  ];
  var s = useState(['INV-0143']); var picked = s[0], setPicked = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '16px' } },
    h(D.Table, { caption: 'March invoices', columns: columns, rows: rows, selectable: true, selected: picked, onSelectedChange: setPicked, defaultSort: { key: 'due', dir: 'asc' } }),
    h('p', { className: 'dt-stage__note', role: 'status' }, picked.length + ' of ' + rows.length + ' selected. Press a column name to sort by it.'));
}`],
  Stat: ['Surfaces', 270, `
function Demo() {
  var months = [
    { note: 'February', billed: 48250, open: 9, days: 11.5, up: [12, -18, -9] },
    { note: 'March', billed: 61930, open: 14, days: 13.2, up: [28, 56, 15] }
  ];
  var s = useState(0); var at = s[0], setAt = s[1]; var m = months[at];
  var compare = at ? 'vs February' : 'vs January';
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '16px' } },
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '16px' } },
      h(D.Stat, { style: { flex: '5 1 260px' }, label: 'Billed in ' + m.note, value: m.billed, format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }, change: m.up[0], compare: compare, good: 'up' }),
      h(D.Stat, { style: { flex: '3 1 180px' }, label: 'Open invoices', value: m.open, change: m.up[1], compare: compare, good: 'down' }),
      h(D.Stat, { style: { flex: '3 1 180px' }, label: 'Average time to pay', value: m.days, format: { minimumFractionDigits: 1 }, suffix: ' days', change: m.up[2], compare: compare, good: 'down' })),
    h('div', { className: 'dt-row' },
      h(D.Button, { size: 'sm', onClick: function () { setAt(at ? 0 : 1); } }, at ? 'Show February' : 'Show March'),
      h('p', { className: 'dt-stage__note' }, 'Sample data, made up for this preview')));
}`],
  Alert: ['Feedback', 470, `
function Demo() {
  var s = useState(true); var shown = s[0], setShown = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '12px' } },
    shown
      ? h(D.Alert, { tone: 'info', title: 'Invoice numbers now start with the year', onDismiss: function () { setShown(false); } }, 'Invoices you already sent keep their old numbers.')
      : h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { setShown(true); } }, 'Show the note again')),
    h(D.Alert, { tone: 'success', title: 'Bank details confirmed' }, 'Payouts start with the next run, Monday at 9:00.'),
    h(D.Alert, { tone: 'warning', title: 'Two clients have no billing email' }, 'Their invoices stay in drafts until you add one.'),
    h(D.Alert, { tone: 'destructive', title: 'The March run did not go out', action: h(D.Button, { size: 'sm' }, 'Send again') }, 'The mail server did not answer. No client was emailed and nothing was charged.'));
}`],
  EmptyState: ['Surfaces', 330, `
function Demo() {
  return h('div', { className: 'dt-stage', style: { display: 'block' } },
    h(D.EmptyState, { title: 'No invoices yet', text: 'Invoices you send will be listed here with their due dates and status.', action: h(D.Button, { variant: 'primary' }, 'New invoice') }));
}`],
  Skeleton: ['Feedback', 330, `
function Demo() {
  var s = useState(false); var ready = s[0], setReady = s[1];
  var people = [['Ana Whitlock', 'Sent 6 invoices this week'], ['Joss Marlow', 'Sent 2 invoices this week'], ['Mara Osei', 'Nothing sent this week']];
  var col = function (basis) { return { flex: '1 1 ' + basis, minWidth: 0 }; };
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } },
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'flex-start', minHeight: '176px' } },
      h('div', { style: col('200px') }, ready ? h('p', { style: { margin: 0 } }, 'The March run covers 14 invoices for 9 clients. Two are waiting on a billing email.') : h(D.Skeleton, { label: 'Loading the summary', lines: 4 })),
      h('div', { style: col('200px') }, ready ? h('div', { style: { display: 'grid', gap: '12px' } }, people.map(function (p) {
        return h('div', { key: p[0], style: { display: 'flex', gap: '12px', alignItems: 'center' } }, h(D.Avatar, { name: p[0], 'aria-hidden': 'true' }), h('div', { style: { fontSize: '14px', lineHeight: '20px' } }, h('div', { style: { fontWeight: 500 } }, p[0]), h('div', { style: { color: 'var(--foreground-soft)' } }, p[1])));
      })) : h(D.Skeleton, { variant: 'row', label: 'Loading the team' })),
      h('div', { style: col('220px') }, ready ? h(D.Card, { title: 'March run', text: 'Goes out Monday at 9:00 to 9 clients.' }) : h(D.Skeleton, { variant: 'card', label: 'Loading the run' }))),
    h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { setReady(!ready); } }, ready ? 'Show it loading' : 'Show it loaded')));
}`],
};
