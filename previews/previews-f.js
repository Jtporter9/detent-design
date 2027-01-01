const pic = require('./previews-d.js').pic; const n = `var noop = function (e) { e.preventDefault(); };`;
module.exports = {
Hero: ['Blocks', 560, pic + `
function Demo() {
  var s = useState('split'); var k = useState(0);
  return h('div', null, h('div', { className: 'dt-row', style: { padding: '16px 32px 0' } }, h(D.Tabs, { label: 'Layout', value: s[0], onValueChange: function (v) { s[1](v); }, items: [{ value: 'split', label: 'Split' }, { value: 'below', label: 'Below' }, { value: 'cover', label: 'Cover' }] }), h(D.Button, { size: 'sm', onClick: function () { k[1](k[0] + 1); } }, 'Play again')),
    h(D.Hero, { key: s[0] + k[0], layout: s[0], title: 'Portraits in good light', text: 'Families, teams and the odd dog, photographed outdoors an hour before sunset.', actions: [h(D.Button, { key: 'a', variant: 'primary', size: 'lg' }, 'Book a date'), h(D.Button, { key: 'b', size: 'lg', variant: 'ghost' }, 'See the work')], media: pic(s[0] === 'cover' ? 3 : 0) }));
}`],
FeatureGrid: ['Blocks', 620, pic + `
function Demo() {
  return h(D.FeatureGrid, { title: 'What a session includes', items: [{ title: 'A place that suits you', text: 'We look at three spots together and pick one by the light, the parking and who is coming.', media: pic(1) }, { icon: 'calendar', title: 'A date that can move', text: 'If the weather turns, we shift it. No fee.' }, { icon: 'file', title: 'A plan the week before', text: 'What to wear, where to park and one number to call.' }, { icon: 'copy', title: 'Every file, full size', text: 'Yours to print anywhere, with no watermark.' }] });
}`],
Pricing: ['Blocks', 900, `
function Demo() {
  return h(D.Pricing, { title: 'Care plans', text: 'Sample prices, to show the layout.', periods: [{ value: 'month', label: 'Monthly', per: 'a month' }, { value: 'year', label: 'Yearly', per: 'a month', note: 'Paid once a year, two months free' }], plans: [{ name: 'Keep', text: 'For a site that rarely changes', price: { month: 48, year: 40 }, features: ['Updates and backups', 'Uptime checks', 'Email replies in two days'] }, { name: 'Tend', text: 'For a site you use to sell', price: { month: 120, year: 100 }, featured: true, note: 'Our suggestion', features: ['Everything in Keep', 'Two hours of changes', 'A monthly report', 'Replies the same day'] }, { name: 'Grow', text: 'For a site that is your shop', price: { month: 360, year: 300 }, features: ['Everything in Tend', 'Eight hours of changes', 'A call every month'] }],
    compare: [{ label: 'Hours of changes', values: ['None', '2 a month', '8 a month'] }, { label: 'Backups', values: ['Weekly', 'Daily', 'Daily'] }, { label: 'Monthly report', values: [false, true, true] }, { label: 'Planning call', values: [false, false, true] }] });
}`],
Testimonials: ['Blocks', 420, `
function Demo() {
  return h(D.Testimonials, { title: 'What clients say', quotes: [{ quote: 'Put a real quote here, in the words the client used. One or two sentences is enough to fill this space.', name: 'Client name', role: 'Role, company' }, { quote: 'The best ones say what was wrong before and what changed after.', name: 'Second client', role: 'Role, company' }, { quote: 'Ask before you use a name or a face, and keep the message that said yes.', name: 'Third client', role: 'Role, company' }] });
}`],
LogoRow: ['Blocks', 170, `
function Demo() {
  function mark(i) { return h('svg', { width: [104, 88, 120, 96, 110][i], height: 32, viewBox: '0 0 ' + [104, 88, 120, 96, 110][i] + ' 32', role: 'img', 'aria-label': 'Logo space ' + (i + 1), style: { fill: 'var(--foreground-soft)' } }, i % 2 ? h('circle', { cx: 14, cy: 16, r: 9 }) : h('rect', { x: 4, y: 7, width: 18, height: 18, rx: 4 }), h('rect', { x: 32, y: 12, width: [68, 52, 84, 60, 74][i], height: 8, rx: 4, opacity: 0.5 })); }
  return h(D.LogoRow, { title: 'Space for the logos of real clients, with their permission', logos: [0, 1, 2, 3, 4].map(function (i) { return { name: 'Logo ' + (i + 1), mark: mark(i) }; }) });
}`],
Faq: ['Blocks', 460, `
function Demo() {
  return h(D.Faq, { title: 'Before you book', text: 'Something else on your mind? Ask, and a person will answer.', action: h(D.Button, null, 'Write to us'), defaultOpen: ['0'], items: [{ question: 'What if it rains', answer: 'We move the date. There is no fee, and you choose from the next open evenings.' }, { question: 'How long until I see photos', answer: 'A first set in three days, the finished ones about two weeks later.' }, { question: 'Can we bring the dog', answer: 'Yes. Bring treats and a second person to hold the lead.' }, { question: 'Do you travel', answer: 'Up to an hour away at no charge. Past that we agree a price first.' }] });
}`],
BeforeAfter: ['Blocks', 480, `
function Demo() {
  function room(done) { var wall = done ? 'var(--hue-teal-soft)' : 'var(--hue-graphite-soft)', wood = done ? 'var(--hue-ochre)' : 'var(--hue-slate)', main = done ? 'var(--hue-teal)' : 'var(--hue-graphite)'; var r = function (x, y, w, hh, f, o, rx) { return h('rect', { key: [x, y, w, hh].join(), x: x, y: y, width: w, height: hh, rx: rx || 0, style: { fill: f, opacity: o || 1 } }); };
    return h('svg', { viewBox: '0 0 600 360', preserveAspectRatio: 'xMidYMid slice' }, r(0, 0, 600, 360, wall), r(0, 270, 600, 90, wood, 0.55), r(60, 50, 150, 130, 'var(--card)'), r(130, 50, 4, 130, main, 0.6), r(250, 190, 240, 60, main, 1, 14), r(236, 210, 34, 62, main, 1, 10), r(470, 210, 34, 62, main, 1, 10), done ? [r(280, 170, 60, 44, 'var(--hue-ochre)', 1, 8), r(300, 60, 90, 70, 'var(--hue-clay)'), r(410, 80, 60, 50, 'var(--hue-navy)'), r(540, 120, 6, 152, 'var(--hue-graphite)'), h('path', { key: 'l', d: 'M515 120L530 80H556L571 120Z', style: { fill: 'var(--hue-ochre)' } }), h('ellipse', { key: 'r', cx: 370, cy: 306, rx: 170, ry: 24, style: { fill: 'var(--hue-clay)', opacity: 0.8 } })] : [r(300, 60, 60, 4, main), r(80, 230, 90, 44, 'var(--hue-ochre-soft)', 1, 4), r(110, 200, 60, 32, 'var(--hue-ochre-soft)', 0.7, 4)]); }
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '720px' } }, h(D.BeforeAfter, { before: room(false), after: room(true), ratio: '5 / 3', caption: 'Drag anywhere, or focus it and use the arrow keys. Drawn rooms, standing in for photos.' }));
}`],
Gallery: ['Blocks', 620, pic + `
function Demo() {
  return h(D.Gallery, { title: 'Recent evenings', rowHeight: 200, items: [[0, 1.5, 'Ridge above the lake'], [1, 1, 'Morning on the pass'], [3, 1.6, 'Pines after rain'], [2, 0.8, 'Red hills'], [1, 1.5, 'Blue hour'], [0, 1.3, 'Last sun']].map(function (g, i) { return { id: i, media: pic(g[0]), ratio: g[1], alt: g[2] + ', drawn', caption: g[2] + '. A drawn picture, standing in for a photo.' }; }) });
}`],
Footer: ['Blocks', 380, `
function Demo() {
  var l = function (t) { return { label: t, href: '#' }; };
  return h(D.Footer, { brand: 'Studio name', text: 'One line on what you do and where. Sample links below.', action: h(D.Button, { size: 'sm' }, 'Book a date'), columns: [{ title: 'Work', links: ['Portraits', 'Weddings', 'Teams'].map(l) }, { title: 'Studio', links: ['About', 'Prices', 'Journal'].map(l) }, { title: 'Contact', links: ['Email', 'Instagram', 'Directions'].map(l) }], legal: '2026 Studio name', links: [l('Privacy'), l('Terms')] });
}`],
};
