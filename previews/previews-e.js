module.exports = {
DatePicker: ['Inputs', 480, `
function Demo() {
  var s = useState('2026-03-12'); var d = s[0], setD = s[1]; var t = useState('10:30'); var time = t[0], setTime = t[1];
  var closed = function (x) { var w = new Date(x + 'T12:00').getDay(); return w === 0 || w === 6; };
  var slots = [{ value: '9:00' }, { value: '9:45', disabled: true }, { value: '10:30' }, { value: '11:15' }, { value: '1:00' }, { value: '1:45', disabled: true }, { value: '2:30' }, { value: '3:15' }];
  return h('div', { className: 'dt-stage', style: { alignItems: 'flex-start', gap: '40px' } },
    h('div', { style: { padding: '16px', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', background: 'var(--card)' } }, h(D.Calendar, { value: d, onValueChange: setD, today: '2026-03-10', min: '2026-03-10', max: '2026-06-30', isDisabled: closed })),
    h('div', { style: { flex: '1 1 280px', display: 'grid', gap: '20px' } }, h(D.DatePicker, { label: 'Day', hint: 'Weekdays, up to the end of June', value: d, onValueChange: setD, today: '2026-03-10', min: '2026-03-10', max: '2026-06-30', isDisabled: closed }), h(D.TimeSlots, { label: 'Time', slots: slots, value: time, onValueChange: setTime }), h('p', { className: 'dt-stage__note' }, 'Both share one value. Sample opening hours.')));
}`],
Combobox: ['Inputs', 420, `
function Demo() {
  var places = [['slc', 'Salt Lake City', 'Utah'], ['pvu', 'Provo', 'Utah'], ['orem', 'Orem', 'Utah'], ['den', 'Denver', 'Colorado'], ['boi', 'Boise', 'Idaho'], ['las', 'Las Vegas', 'Nevada'], ['phx', 'Phoenix', 'Arizona'], ['sea', 'Seattle', 'Washington']].map(function (p) { return { value: p[0], label: p[1], hint: p[2] }; });
  var tags = ['Brand', 'Website', 'Photography', 'Video', 'Copywriting', 'Hosting', 'Print'].map(function (t) { return { value: t.toLowerCase(), label: t }; });
  return h('div', { className: 'dt-stage', style: { alignItems: 'flex-start' } }, h('div', { style: { flex: '1 1 280px' } }, h(D.Combobox, { label: 'City', options: places, defaultValue: 'pvu', hint: 'Type a city or a state' })), h('div', { style: { flex: '1 1 280px' } }, h(D.Combobox, { label: 'Services', multiple: true, options: tags, defaultValue: ['website', 'photography'], hint: 'Pick as many as you need' })));
}`],
FormSteps: ['Inputs', 520, `
function Demo() {
  var n = useState(0);
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '620px' } }, h(D.FormSteps, { key: n[0], label: 'Project request', submitLabel: 'Send request', onSubmit: function () { return new Promise(function (r) { setTimeout(r, 900); }); },
    done: h(D.EmptyState, { icon: 'check', title: 'Request sent', text: 'This is a preview, so nothing left the page.', action: h(D.Button, { onClick: function () { n[1](n[0] + 1); } }, 'Start again') }),
    steps: [{ label: 'You', title: 'Who should we write to', content: [h(D.Field, { key: 'n', label: 'Name', name: 'name', required: true, autoComplete: 'name' }), h(D.Field, { key: 'e', label: 'Email', name: 'email', type: 'email', required: true, autoComplete: 'email' })] },
      { label: 'Project', title: 'What are we making', content: [h(D.Select, { key: 's', label: 'Kind of work', name: 'kind', defaultValue: 'site', options: [{ value: 'site', label: 'Website' }, { value: 'app', label: 'App' }, { value: 'brand', label: 'Brand' }] }), h(D.Field, { key: 'm', label: 'In a sentence or two', name: 'about', multiline: true, required: true })] },
      { label: 'Timing', title: 'When do you need it', content: h(D.RadioGroup, { label: 'Start', defaultValue: 'soon', options: [{ value: 'soon', label: 'This month' }, { value: 'later', label: 'Next quarter' }, { value: 'open', label: 'No fixed date' }] }) }] }));
}`],
SortableList: ['Data', 400, `
function Demo() {
  var s = useState([['home', 'Home', 'Shown first'], ['work', 'Work', '12 projects'], ['about', 'About', 'Edited last week'], ['prices', 'Prices', 'Hidden'], ['contact', 'Contact', 'Form and map']].map(function (r) { return { id: r[0], label: r[1], text: r[2] }; }));
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '520px', gap: '16px' } }, h(D.SortableList, { label: 'Page order', items: s[0], onItemsChange: s[1] }), h('p', { className: 'dt-stage__note' }, 'Drag by the grip, or focus it, press Space and use the arrow keys.'));
}`],
Board: ['Data', 470, `
function Demo() {
  var c = function (id, column, title, text, who, tag, hue) { return { id: id, column: column, title: title, text: text, meta: [h(D.Badge, { key: 'b', hue: hue }, tag), h(D.Avatar, { key: 'a', name: who, size: 'sm' })] }; };
  var s = useState([c('1', 'todo', 'Collect logo files', 'Vector if they have it', 'Dana Whitlock', 'Brand', 'mulberry'), c('2', 'todo', 'Write the services page', 'Draft from the call notes', 'Sam Okafor', 'Copy', 'slate'), c('3', 'doing', 'Build the booking form', 'Dates, times, deposit', 'Priya Nair', 'Build', 'teal'), c('4', 'doing', 'Compress the photos', 'Under 200 KB each', 'Sam Okafor', 'Build', 'teal'), c('5', 'done', 'Buy the domain', 'Renews in March', 'Dana Whitlock', 'Setup', 'ochre')]);
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '16px' } }, h(D.Board, { label: 'Site launch', columns: [{ id: 'todo', title: 'To do' }, { id: 'doing', title: 'Doing', limit: 3 }, { id: 'done', title: 'Done' }], cards: s[0], onCardsChange: s[1] }), h('p', { className: 'dt-stage__note' }, 'Drag a card, or focus it, press Space and use the arrow keys. Sample people and tasks.'));
}`],
Timeline: ['Data', 460, `
function Demo() {
  var s = useState([{ id: 'a', day: 'Today', icon: 'check', tone: 'success', title: 'Invoice 1042 paid', text: 'Northfield Dental, by card', time: '10:42' }, { id: 'b', day: 'Today', person: 'Dana Whitlock', title: 'Dana approved the homepage', time: '9:15' }, { id: 'c', day: 'Yesterday', icon: 'upload', title: '24 photos added', text: 'To the clinic gallery', time: '16:30' }, { id: 'd', day: 'Yesterday', icon: 'alert', tone: 'warning', title: 'Contact form missed two emails', text: 'Both were sent again and arrived', time: '11:02' }]); var n = s[0].length;
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '560px' } }, h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { s[1]([{ id: 'n' + n, day: 'Today', icon: 'file', title: 'Quote ' + (200 + n) + ' sent', time: 'Now' }].concat(s[0])); } }, 'Add an entry'), h('p', { className: 'dt-stage__note' }, 'Sample activity')), h(D.Timeline, { items: s[0] }));
}`],
Chat: ['Data', 560, `
function Demo() {
  var s = useState([{ id: 1, from: 'them', kind: 'plain', name: 'Front desk', text: 'Hi, this is the front desk assistant. I can book, move or cancel a visit.', time: '9:41' }, { id: 2, from: 'me', text: 'Can I move Thursday to next week?', time: '9:42', status: 'Read' }, { id: 3, from: 'them', kind: 'plain', name: 'Front desk', text: 'Yes. These are open next week.', extra: h(D.TimeSlots, { label: 'Tuesday 17 March', slots: ['9:00', '10:30', '2:30'] }), time: '9:42' }]); var t = useState(false); var on = useState(['Tuesday at 10:30', 'Something later']);
  function send(text) { on[1]([]); s[1](function (m) { return m.concat({ id: m.length + 1, from: 'me', text: text, time: 'Now', status: 'Sent' }); }); setTimeout(function () { t[1](true); }, 400); setTimeout(function () { t[1](false); s[1](function (m) { return m.concat({ id: m.length + 1, from: 'them', kind: 'plain', name: 'Front desk', text: 'Done. This is a sample reply, so nothing was booked.', time: 'Now' }); }); }, 1900); }
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '520px' } }, h(D.Chat, { header: [h(D.Avatar, { key: 'a', name: 'Front Desk', size: 'sm' }), h('strong', { key: 'n', style: { fontWeight: 500 } }, 'Front desk')], messages: s[0], typing: t[0] && 'Front desk is typing', suggestions: on[0], onSend: send, height: 540 }));
}`],
};
