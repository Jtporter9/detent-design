// Draws the README picture from the real components: .github/images/detent-light.png and detent-dark.png
// Run it after a change you can see: npm run screenshot
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); const at = (...p) => path.join(root, ...p); const read = (...p) => fs.readFileSync(at(...p), 'utf8');
const fonts = [400, 500, 600].map((w) => `@font-face{font-family:Geist;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(at(`node_modules/@fontsource/geist-sans/files/geist-sans-latin-${w}-normal.woff2`)).toString('base64')}) format("woff2")}`).join('');
const css = `
body{margin:0;background:var(--background);color:var(--foreground);font-family:Geist,sans-serif}
.s{box-sizing:border-box;width:1440px;padding:40px;display:grid;gap:24px}
.s-top{display:flex;align-items:center;gap:16px}.s-top h1{margin:0;font-size:30px;font-weight:600;letter-spacing:-.02em;margin-right:auto}
.s-cols{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:24px;align-items:stretch}
.s-col{display:grid;gap:24px;min-width:0}.s-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.s-box{padding:20px;border:1px solid var(--border);border-radius:var(--radius-lg);background:var(--card)}
.s-form{display:grid;gap:20px;align-content:space-between}.s-side{grid-template-rows:auto 1fr auto}.s-cal{display:grid;justify-items:center}`;
const app = `
const D=window.Detent,h=React.createElement;const usd={style:'currency',currency:'USD',maximumFractionDigits:0};
const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],a=[18.2,19.4,17.9,22.6,24.1,23.5,27.8,29.2,28.4,31.6,33.9,36.2],b=[14.1,14.8,16.2,15.9,17.4,18.8,18.1,20.3,21.6,21.1,22.9,23.4];
const tone={Paid:'success',Sent:'neutral',Late:'warning'};
function App(){return h('div',{className:'s'},
 h('div',{className:'s-top'},h('h1',null,'December'),h(D.Tabs,{label:'View',defaultValue:'all',items:[{value:'all',label:'Overview'},{value:'inv',label:'Invoices'},{value:'book',label:'Bookings'}]}),h(D.AvatarGroup,{label:'Team',people:[{name:'Dana Whitlock'},{name:'Mara Osei'},{name:'Theo Lind'}]}),h(D.Button,{variant:'primary'},'New invoice')),
 h('div',{className:'s-cols'},
  h('div',{className:'s-col'},
   h('div',{className:'s-stats'},h(D.Stat,{label:'Billed',value:36200,format:usd,change:7,compare:'vs November',good:'up'}),h(D.Stat,{label:'Open invoices',value:9,change:-18,compare:'vs November',good:'down'}),h(D.Stat,{label:'Time to pay',value:11.5,format:{minimumFractionDigits:1},suffix:' days',change:-9,compare:'vs November',good:'down'})),
   h(D.LineChart,{title:'Billed and collected',text:'By month',data:m.map((l,i)=>({label:l,billed:a[i]*1000,paid:b[i]*1000})),series:[{key:'billed',label:'Billed'},{key:'paid',label:'Collected'}],format:usd}),
   h(D.Table,{caption:'Invoices',selectable:true,defaultSelected:['1042'],defaultSort:{key:'amount',dir:'desc'},columns:[{key:'client',label:'Client',sortable:true},{key:'id',label:'Invoice'},{key:'state',label:'Status',render:(r)=>h(D.Badge,{tone:tone[r.state]},r.state)},{key:'amount',label:'Amount',align:'end',sortable:true,render:(r)=>'$'+r.amount.toLocaleString('en-US')}],rows:[{id:'1042',client:'Northfield Dental',state:'Paid',amount:6400},{id:'1043',client:'Alder Street Cafe',state:'Late',amount:2150},{id:'1044',client:'Juniper Yoga',state:'Sent',amount:1800},{id:'1045',client:'Cedar Bike Repair',state:'Paid',amount:1250}]})),
  h('div',{className:'s-col s-side'},
   h('div',{className:'s-box s-cal'},h(D.Calendar,{defaultValue:'2026-12-16',today:'2026-12-14',min:'2026-12-01'})),
   h('div',{className:'s-box s-form'},h(D.Select,{label:'Service',defaultValue:'shoot',options:[{value:'shoot',label:'Photo shoot'},{value:'edit',label:'Editing'}]}),h(D.Slider,{label:'Deposit',defaultValue:40,suffix:'%'}),h(D.Switch,{label:'Send a reminder',hint:'Two days before',defaultChecked:true}),h(D.Checkbox,{label:'Add travel time',defaultChecked:true})),
   h(D.Alert,{tone:'success',title:'Northfield Dental paid'},'Invoice 1042, by card'))))}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));`;
const html = (theme) => `<!doctype html><html lang="en" data-theme="${theme}"><head><meta charset="utf-8"><style>${fonts}${read('dist/tokens.css')}${read('dist/styles.css')}${css}</style></head><body><div id="root"></div><script>${read('node_modules/react/umd/react.production.min.js')}</script><script>${read('node_modules/react-dom/umd/react-dom.production.min.js')}</script><script>${read('artifact/project/components/bundle.js')}</script><script>${app}</script></body></html>`;
fs.mkdirSync(at('.github/images'), { recursive: true }); const b = await chromium.launch();
for (const theme of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' }); p.on('pageerror', (e) => { throw e; }); await p.setContent(html(theme)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
  const f = at(`.github/images/detent-${theme}.png`); await p.locator('.s').screenshot({ path: f }); console.log(path.relative(root, f), (fs.statSync(f).size / 1024).toFixed(0), 'KB'); await p.close();
}
await b.close();
