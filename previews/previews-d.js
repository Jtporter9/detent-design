// Sample pictures drawn for the previews: original shapes, standing in for photographs.
const PIC = `
function pic(i, w, hh) {
  var sky = ['var(--hue-ochre-soft)', 'var(--hue-cobalt-soft)', 'var(--hue-clay-soft)', 'var(--hue-teal-soft)'][i % 4], far = ['var(--hue-clay)', 'var(--hue-slate)', 'var(--hue-mulberry)', 'var(--hue-teal)'][i % 4], near = ['var(--hue-mulberry)', 'var(--hue-navy)', 'var(--hue-navy)', 'var(--hue-pine)'][i % 4], sun = [[300, 90], [110, 70], [220, 120], [330, 60]][i % 4];
  return h('svg', { viewBox: '0 0 400 260', preserveAspectRatio: 'xMidYMid slice', role: 'img', 'aria-label': 'Drawn hills, standing in for a photo' },
    h('rect', { width: 400, height: 260, style: { fill: sky } }), h('circle', { cx: sun[0], cy: sun[1], r: 26, style: { fill: 'var(--hue-ochre)' } }),
    h('path', { d: ['M0 190L70 120L120 160L190 80L260 170L320 130L400 185V260H0Z', 'M0 150L90 90L170 175L250 110L330 165L400 120V260H0Z', 'M0 180L60 150L150 95L230 160L300 110L400 170V260H0Z', 'M0 140L110 170L180 100L280 160L350 95L400 130V260H0Z'][i % 4], style: { fill: far, opacity: 0.55 } }),
    h('path', { d: ['M0 220L90 180L180 225L290 175L400 215V260H0Z', 'M0 205L120 225L220 180L310 215L400 190V260H0Z', 'M0 230L80 195L200 220L300 185L400 225V260H0Z', 'M0 200L100 215L190 190L300 225L400 200V260H0Z'][i % 4], style: { fill: near } }));
}`;
module.exports = {
LineChart: ['Charts', 400, `
function Demo() {
  var m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], a = [18.2, 19.4, 17.9, 22.6, 24.1, 23.5, 27.8, 29.2, 28.4, 31.6, 33.9, 36.2], b = [14.1, 14.8, 16.2, 15.9, 17.4, 18.8, 18.1, 20.3, 21.6, 21.1, 22.9, 23.4], v = [212, 240, 228, 305, 342, 318, 371, 402, 388, 436, 471, 518];
  return h('div', { className: 'dt-stage', style: { alignItems: 'stretch' } },
    h('div', { style: { flex: '3 1 420px', minWidth: 0 } }, h(D.LineChart, { title: 'Billed and collected', text: 'Sample data, by month', data: m.map(function (l, i) { return { label: l, billed: a[i] * 1000, paid: b[i] * 1000 }; }), series: [{ key: 'billed', label: 'Billed' }, { key: 'paid', label: 'Collected' }], format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } })),
    h('div', { style: { flex: '2 1 280px', minWidth: 0 } }, h(D.LineChart, { title: 'Site visits', text: 'Sample data, with the goal', area: true, data: m.map(function (l, i) { return { label: l, visits: v[i] }; }), series: [{ key: 'visits', label: 'Visits' }], reference: { value: 400, label: 'Goal' } })));
}`],
BarChart: ['Charts', 400, `
function Demo() {
  var d = [['Mon', 6], ['Tue', 9], ['Wed', 14], ['Thu', 11], ['Fri', 8], ['Sat', 3]].map(function (r) { return { label: r[0], jobs: r[1] }; });
  var q = [['Q1', 21, 9, 4], ['Q2', 24, 12, 6], ['Q3', 22, 16, 5], ['Q4', 29, 18, 9]].map(function (r) { return { label: r[0], design: r[1], build: r[2], care: r[3] }; });
  return h('div', { className: 'dt-stage', style: { alignItems: 'stretch' } },
    h('div', { style: { flex: '1 1 320px', minWidth: 0 } }, h(D.BarChart, { title: 'Bookings by day', text: 'Sample data. Wednesday is the busiest', data: d, series: [{ key: 'jobs', label: 'Bookings' }], highlight: 'Wed' })),
    h('div', { style: { flex: '1 1 320px', minWidth: 0 } }, h(D.BarChart, { title: 'Hours by service', text: 'Sample data, stacked', stacked: true, data: q, series: [{ key: 'design', label: 'Design' }, { key: 'build', label: 'Build' }, { key: 'care', label: 'Care plans' }] })));
}`],
BarList: ['Charts', 300, `
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '560px' } }, h(D.BarList, { title: 'Where visitors come from', text: 'Sample data, last 30 days', items: [{ label: 'Search', value: 1840 }, { label: 'Direct', value: 960 }, { label: 'Instagram', value: 720 }, { label: 'Referrals', value: 310 }, { label: 'Email', value: 185 }] }));
}`],
DonutChart: ['Charts', 330, `
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '620px' } }, h(D.DonutChart, { title: 'Revenue by service', text: 'Sample data, this year', format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }, totalLabel: 'This year', parts: [{ label: 'Websites', value: 48200 }, { label: 'Apps', value: 27400 }, { label: 'Care plans', value: 14800 }, { label: 'Workshops', value: 6100 }] }));
}`],
ProgressRing: ['Charts', 240, `
function Demo() {
  var s = useState(64); var v = s[0], setV = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack' }, h('div', { className: 'dt-row', style: { gap: '32px', alignItems: 'flex-end' } }, h(D.ProgressRing, { value: v, label: 'Invoices paid', size: 128 }), h(D.ProgressRing, { value: 9, max: 12, suffix: '/12', label: 'Photos picked' }), h(D.ProgressRing, { value: 28, label: 'Storage', size: 72 })),
    h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { setV(v >= 95 ? 20 : Math.min(100, v + 17)); } }, 'Add a payment'), h('p', { className: 'dt-stage__note' }, 'Sample data')));
}`],
Sparkline: ['Charts', 230, `
function Demo() {
  var rows = [['Northfield Dental', '$4,200', [4, 5, 4, 6, 7, 6, 8, 9]], ['Harbour Bakery', '$860', [7, 6, 6, 5, 5, 4, 4, 3]], ['Alder Housing', '$6,400', [3, 3, 5, 4, 6, 5, 7, 7]]];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '620px', gap: '12px' } }, h(D.Table, { caption: 'Clients', rowKey: 'name', columns: [{ key: 'name', label: 'Client' }, { key: 'trend', label: 'Last 8 weeks', render: function (r) { return h(D.Sparkline, { values: r.trend, label: r.name + ', last 8 weeks' }); } }, { key: 'amount', label: 'Billed', align: 'end' }], rows: rows.map(function (r) { return { name: r[0], amount: r[1], trend: r[2] }; }) }), h('p', { className: 'dt-stage__note' }, 'Sample data'));
}`],
Heatmap: ['Charts', 330, `
function Demo() {
  var days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], hrs = ['8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p', '6p'];
  var v = [[0, 2, 4, 5, 1, 2, 4, 3, 2, 1, 0], [1, 3, 5, 6, 2, 3, 5, 4, 3, 1, 0], [1, 4, 7, 8, 3, 4, 7, 6, 4, 2, 1], [0, 3, 6, 6, 2, 4, 6, 5, 3, 2, 1], [1, 2, 4, 5, 2, 3, 3, 2, 1, 0, 0], [0, 1, 3, 4, 3, 2, 1, 0, 0, 0, 0]];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '680px' } }, h(D.Heatmap, { title: 'When people book', text: 'Sample data, bookings by hour', rows: days, columns: hrs, values: v, unit: ' bookings' }));
}`],
Reveal: ['Motion', 330, `
function Demo() {
  var s = useState(0); var n = s[0], setN = s[1]; var e = useState('rise'); var effect = e[0], setEffect = e[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } },
    h('div', { className: 'dt-row' }, h(D.Tabs, { label: 'Effect', value: effect, onValueChange: function (v) { setEffect(v); setN(n + 1); }, items: ['rise', 'fade', 'slide', 'scale'].map(function (v) { return { value: v, label: v.charAt(0).toUpperCase() + v.slice(1) }; }) }), h(D.Button, { size: 'sm', onClick: function () { setN(n + 1); } }, 'Play again')),
    h(D.Reveal, { key: n, effect: effect, stagger: true, style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' } }, [['Brief', 'We agree what the page is for'], ['Build', 'You see it working every Friday'], ['Hand over', 'You get the code and a manual']].map(function (c) { return h(D.Card, { key: c[0], title: c[0], text: c[1] }); })),
    h('p', { className: 'dt-stage__note' }, 'Plays once, when it loads or scrolls into view. Use it in one or two places on a page.'));
}`],
CountUp: ['Motion', 200, `
function Demo() {
  var s = useState(0); var n = s[0], setN = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack' }, h('div', { key: n, className: 'dt-row', style: { gap: '48px' } }, [[1284, 'Photos delivered', {}], [48250, 'Raised', { prefix: '$' }], [96, 'On time', { suffix: '%' }]].map(function (x) { return h('div', { key: x[1] }, h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '40px', lineHeight: '44px' } }, h(D.CountUp, Object.assign({ value: x[0] }, x[2]))), h('div', { style: { color: 'var(--foreground-soft)' } }, x[1])); })),
    h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { setN(n + 1); } }, 'Play again'), h('p', { className: 'dt-stage__note' }, 'Sample figures')));
}`],
ScrollProgress: ['Motion', 260, `
function Demo() {
  var p = ['Pick the date first. Everything else, from the light to the crew, follows from it.', 'Walk the place at the same hour you plan to shoot. Note where the sun lands and where people stand.', 'Send the plan two days ahead, with the address, the parking and one phone number.', 'Pack the night before. Charge everything, then charge it again.', 'On the day, leave half an hour for nothing. You will use it.', 'Back up before you eat. Two copies, two places.'];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } }, h('div', { tabIndex: 0, role: 'region', 'aria-label': 'Article', style: { height: '200px', overflowY: 'auto', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', background: 'var(--card)' } }, h(D.ScrollProgress, { contained: true }), h('div', { style: { padding: '20px 24px', maxWidth: '60ch' } }, h('h3', { style: { margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: '22px', lineHeight: '28px', fontWeight: 600 } }, 'A calm shoot day'), p.map(function (t, i) { return h('p', { key: i }, t); }))), h('p', { className: 'dt-stage__note' }, 'Scroll the article. The bar at the top follows.'));
}`],
ScrollStory: ['Motion', 520, PIC + `
function Demo() {
  var steps = [['Scout', 'We walk the place at the hour you want, so the light is a choice and not a surprise.'], ['Shoot', 'One plan, one crew, and time left over for the picture nobody planned.'], ['Edit', 'You see a first set in three days and mark the ones you want finished.'], ['Deliver', 'Full-size files, web-size files, and a gallery you can share.']];
  return h('div', { style: { height: '520px', overflowY: 'auto', '--dt-story-top': '60px', '--dt-story-height': '400px', '--dt-story-step': '340px' }, tabIndex: 0, role: 'region', 'aria-label': 'How a shoot runs' }, h('div', { style: { padding: '60px 32px' } }, h(D.ScrollStory, { steps: steps.map(function (s, i) { return { id: s[0], title: s[0], text: s[1], media: pic(i) }; }) })));
}`],
ImageReveal: ['Motion', 340, PIC + `
function Demo() {
  var s = useState(0); var n = s[0], setN = s[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } }, h('div', { key: n, style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' } }, h(D.ImageReveal, { caption: 'From the bottom' }, pic(0)), h(D.ImageReveal, { from: 'left', caption: 'From the left' }, pic(1)), h(D.ImageReveal, { from: 'top', caption: 'From the top' }, pic(3))),
    h('div', { className: 'dt-row' }, h(D.Button, { size: 'sm', onClick: function () { setN(n + 1); } }, 'Play again'), h('p', { className: 'dt-stage__note' }, 'Drawn pictures, standing in for photos')));
}`],
};
module.exports.PIC = undefined; delete module.exports.PIC; Object.defineProperty(module.exports, 'pic', { value: PIC, enumerable: false });
