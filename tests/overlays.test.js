const path=require('path'),fs=require('fs');const {browser:chromium,S:CACHE,root:ROOT}=require('./lib.js');
const S=CACHE;
const dev=(f)=>fs.readFileSync(f,'utf8').replace('react.production.min','react.development').replace('react-dom.production.min','react-dom.development');
for(const n of ['Dialog','Sheet','Popover','Menu','Tooltip','Command'])for(const t of ['light','dark'])fs.writeFileSync(`${S}/_dev-${n}-${t}.html`,dev(`${S}/_${n}-${t}.html`));
// nested fixture, StrictMode
const FIX=`
var D=window.Detent,h=React.createElement,useState=React.useState;
function Demo(){var a=useState(false),b=useState(false),f=useState(false),l=useState(''),n=useState(false),x=useState(false);
 var menu=[{id:'a',label:'Archive'},{id:'s1',label:'Send'},{id:'s2',label:'Share'},{id:'z',label:'Off',disabled:true},{id:'d',label:'Delete'}];
 return h('div',{className:'dt-stage dt-stage--stack',style:{minHeight:'500px'}},
  h(D.Button,{id:'open',onClick:function(){a[1](true)}},'Open'),h(D.Button,{id:'locked',onClick:function(){b[1](true)}},'Locked'),h(D.Button,{id:'form',onClick:function(){f[1](true)}},'Form'),
  h('span',{id:'desc'},'Extra'),h(D.Tooltip,{label:'Tip'},h(D.Button,{id:'tip','aria-describedby':'desc'},'Tipped')),
  h(D.Popover,{label:'Ctl',open:n[0],onOpenChange:n[1],trigger:h(D.Button,{id:'ctl'},'Controlled')},h('input',{id:'cin'})),
  h(D.Menu,{label:'Out',items:menu,onSelect:function(id){l[1](id);if(id==='d')a[1](true)},trigger:h(D.Button,{id:'mtrig'},'Menu')}),
  h('output',{id:'out'},l[0]),h('button',{id:'after'},'After'),
  h(D.Popover,{label:'Outer',trigger:h(D.Button,{id:'outer'},'Outer')},h(D.Menu,{label:'Inner',items:menu,trigger:h(D.Button,{id:'inner'},'Inner')})),
  h(D.Dialog,{open:a[0],onOpenChange:a[1],title:'Outer dialog',text:'Text',footer:h(D.Button,{id:'foot'},'Foot')},h('p',{id:'para'},'Some words to press'),h(D.Menu,{label:'M',items:menu,trigger:h(D.Button,{id:'dm'},'Menu in dialog')}),h(D.Popover,{label:'P',trigger:h(D.Button,{id:'dp'},'Popover in dialog')},h('p',null,'Hi')),h(D.Tooltip,{label:'Tip in dialog'},h(D.Button,{id:'dt'},'Tip'))),
  h(D.Dialog,{open:b[0],onOpenChange:b[1],dismissible:false,title:'Locked',footer:h(D.Button,{id:'unlock',onClick:function(){b[1](false)}},'Done')}),
  h(D.Dialog,{open:f[0],onOpenChange:f[1],title:'Form'},h('form',{method:'dialog'},h('input',{id:'fi'}),h('button',{id:'fs'},'Go')),h('div',{style:{height:'900px'}})));}
ReactDOM.createRoot(document.getElementById('root')).render(h(React.StrictMode,null,h(Demo)));`;
let base=dev(`${S}/_Dialog-light.html`);const i=base.lastIndexOf('<script>');fs.writeFileSync(`${S}/_dev-Fix-light.html`,base.slice(0,i)+'<script>'+FIX+'</script></body></html>');
(async()=>{const br=await chromium.launch();let pass=0,fail=0;const errs=[];
const ok=(n,c,d='')=>{c?pass++:(fail++,console.log('FAIL',n,d));};
const open=async(name,theme='light',opts={})=>{const ctx=await br.newContext({viewport:{width:880,height:640},...opts});const p=await ctx.newPage();p.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(name+': '+m.text().slice(0,300))});p.on('pageerror',e=>errs.push(name+': '+e.message));await p.goto(`file://${S}/_dev-${name}-${theme}.html`);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(350);p.setDefaultTimeout(4000);return p;};
const act=(p)=>p.evaluate(()=>{const a=document.activeElement;return (/^(:|_r_|react-aria)/.test(a.id)?'':a.id)||a.getAttribute('aria-label')||a.textContent||a.tagName});
const n=(p,s)=>p.locator(s).count();const w=(p,ms=60)=>p.waitForTimeout(ms);const key=async(p,k,ms=60)=>{await p.keyboard.press(k);await w(p,ms)};
let p;
// previews: no focus theft
for(const c of ['Popover','Menu','Tooltip','Command','Dialog','Sheet']){p=await open(c);ok(c+' does not take focus on load',await p.evaluate(()=>document.activeElement===document.body));await p.context().close();}
// Menu
p=await open('Menu');ok('menu open by default',await n(p,'[role=menu]')===1);
await key(p,'Tab');ok('tab to trigger',(await act(p)).includes('Invoice actions'));
await key(p,'ArrowDown');ok('arrow from trigger enters default-open menu',(await act(p)).startsWith('Edit'),await act(p));
await key(p,'ArrowDown');await key(p,'ArrowDown');ok('disabled row skipped',(await act(p)).startsWith('Pinned'),await act(p));
await key(p,'End');ok('End',await act(p)==='Delete');await key(p,'ArrowDown');ok('wraps down',(await act(p)).startsWith('Edit'));await key(p,'ArrowUp');ok('wraps up',await act(p)==='Delete');await key(p,'Home');ok('Home',(await act(p)).startsWith('Edit'));
ok('row focus ring',await p.evaluate(()=>getComputedStyle(document.activeElement).outlineStyle)==='solid');
await key(p,'p',300);ok('typeahead p',(await act(p)).startsWith('Pinned'));
const al=await p.evaluate(()=>{const b=document.querySelector('.dt-list__bar').getBoundingClientRect(),a=document.activeElement.getBoundingClientRect();return Math.abs(b.top-a.top)<1&&Math.abs(b.height-a.height)<1});ok('highlight lands on row',al);
await key(p,'Escape');ok('esc closes',await n(p,'[role=menu]')===0);ok('focus returns',(await act(p)).includes('Invoice actions'));
await key(p,'Enter');ok('enter opens on first',(await act(p)).startsWith('Edit'));await key(p,'Escape');
await key(p,'Space');ok('space opens on first',(await act(p)).startsWith('Edit'));await key(p,'Escape');
await key(p,'ArrowUp');ok('up opens on last',await act(p)==='Delete');await key(p,'Tab');ok('tab closes',await n(p,'[role=menu]')===0);
await p.locator('.dt-btn').first().click();await w(p);ok('click opens',await n(p,'[role=menu]')===1);ok('aria-controls',await p.evaluate(()=>!!document.getElementById(document.querySelector('.dt-btn').getAttribute('aria-controls'))));
await p.getByRole('menuitem',{name:'Send again'}).click({force:true});await w(p);ok('disabled row press does nothing',await n(p,'[role=menu]')===1);
await p.getByRole('menuitemcheckbox',{name:/Pinned/}).click();await w(p);ok('pick closes',await n(p,'[role=menu]')===0);ok('pick focus back',(await act(p)).includes('Invoice actions'));
await p.locator('.dt-btn').first().click();ok('checkbox toggled',await p.getByRole('menuitemcheckbox',{name:/Pinned/}).getAttribute('aria-checked')==='false');
await p.mouse.click(700,300);await w(p);ok('outside closes',await n(p,'[role=menu]')===0);
await p.locator('.dt-btn').first().click();await p.locator('.dt-btn').first().click();await w(p);ok('trigger toggles',await n(p,'[role=menu]')===0);
await key(p,'Enter');await key(p,'Enter');ok('Enter picks and does not reopen',await n(p,'[role=menu]')===0&&(await p.textContent('.dt-stage__note')).includes('Edit'));await p.context().close();
// Popover
p=await open('Popover');ok('popover open by default',await n(p,'[role=dialog]')===1);
await key(p,'Escape');ok('popover esc',await n(p,'[role=dialog]')===0);ok('popover focus to trigger',(await act(p)).includes('Payment'));
await key(p,'Enter');ok('popover focus in',await act(p)==='Payment terms'&&await p.evaluate(()=>document.activeElement.getAttribute('role')==='dialog'));
await key(p,'Tab');ok('tab to field',await p.evaluate(()=>document.activeElement.tagName)==='INPUT');
await p.getByRole('button',{name:'Use these terms'}).click();await w(p);ok('close() closes and returns',await n(p,'[role=dialog]')===0&&(await act(p)).includes('Payment'));
await p.locator('.dt-btn').first().click();await w(p);await p.mouse.click(800,400);await w(p);ok('popover outside',await n(p,'[role=dialog]')===0);
await p.locator('.dt-btn').first().click();await w(p);await p.locator('.dt-btn').first().click();await w(p);ok('popover trigger toggles',await n(p,'[role=dialog]')===0);await p.context().close();
// Tooltip
p=await open('Tooltip');const tip=()=>p.locator('[role=tooltip]').allTextContents();ok('tip default',(await tip()).length===1);await key(p,'Escape');ok('tip esc',(await tip()).length===0);
const b=p.locator('.dt-btn');await b.nth(1).hover();await w(p,120);ok('tip waits',(await tip()).length===0);await w(p,300);ok('tip hover',(await tip())[0]?.startsWith('Duplicate'));
const bb=await b.nth(1).boundingBox();await p.mouse.move(bb.x+bb.width/2,bb.y-20,{steps:12});await w(p,100);ok('tip is hoverable',(await tip()).length===1);
await p.mouse.move(800,20);await w(p);ok('tip leaves',(await tip()).length===0);
await key(p,'Tab');ok('tip on keyboard focus',(await tip()).length===1);ok('describedby resolves',await p.evaluate(()=>document.getElementById(document.activeElement.getAttribute('aria-describedby'))?.textContent.startsWith('Search')));
await key(p,'Tab');ok('tip follows focus',(await tip()).length===1&&(await tip())[0].startsWith('Duplicate'));await key(p,'Escape');ok('esc hides, focus stays',(await tip()).length===0&&await act(p)==='Duplicate');
await b.nth(2).click();await w(p,450);ok('press hides tip',(await tip()).length===0);await p.context().close();
// Command
p=await open('Command');const inp=p.locator('.dt-command__input').first();await inp.click();const sel=()=>p.locator('[role=option][aria-selected=true]').first().textContent();
ok('command first active',(await sel()).startsWith('New invoice'));await key(p,'ArrowDown');ok('command down',(await sel()).startsWith('Send'));await key(p,'ArrowUp');await key(p,'ArrowUp');ok('command wraps',await sel()==='Settings');
ok('activedescendant',await p.evaluate(()=>document.getElementById(document.activeElement.getAttribute('aria-activedescendant'))?.textContent)==='Settings');
await inp.fill('late');await w(p);ok('keyword filter',await n(p,'[role=option]')===1&&(await sel()).startsWith('Send'));ok('status',(await p.locator('.dt-command [role=status]').first().textContent())==='1 result');
await inp.fill('zzz');await w(p);ok('empty state',await p.getByText('Nothing matches that').isVisible());await key(p,'Enter');ok('enter on empty is quiet',!(await p.textContent('.dt-stage')).includes('You picked'));
await p.screenshot({path:`${S}/x-command-empty.png`});
await inp.fill('go rep');await w(p);await key(p,'Enter');ok('enter runs',(await p.textContent('.dt-stage')).includes('You picked Reports'));
await inp.fill('');await p.locator('[role=option]').nth(3).hover();await w(p);ok('hover moves highlight',await sel()==='Clients');
await p.getByRole('button',{name:'Open it in a dialog'}).click();await w(p,450);ok('command in dialog focused',await p.evaluate(()=>!!document.activeElement.closest('dialog')&&document.activeElement.tagName==='INPUT'));await p.screenshot({path:`${S}/x-command-dialog.png`});ok('highlight shows in dialog',await p.evaluate(()=>{const b=document.querySelector('dialog .dt-list__bar').getBoundingClientRect(),r=document.querySelector('dialog [aria-selected=true]').getBoundingClientRect();return r.height>30&&Math.abs(b.top-r.top)<1&&Math.abs(b.height-r.height)<1}));
await key(p,'Enter',300);ok('dialog palette closes on pick',await n(p,'dialog')===0);await p.context().close();
// Dialog
for(const [c,btn] of [['Dialog','Open the dialog'],['Sheet','Open from the right'],['Sheet','Open from the bottom']])for(const theme of ['light','dark']){p=await open(c,theme);const o=p.getByRole('button',{name:btn});await o.click();await w(p,450);
 ok(btn+' opens',await p.evaluate(()=>document.querySelector('dialog')?.matches(':modal')));ok(btn+' focus in',(c==='Dialog'?await act(p)==='Keep it':await p.evaluate(()=>document.activeElement===document.querySelector('dialog input'))),await act(p));
 await p.screenshot({path:`${S}/x-${btn.replace(/ /g,'-')}-${theme}.png`});
 let trapped=true;for(let k=0;k<8;k++){await key(p,'Tab',20);trapped=trapped&&await p.evaluate(()=>document.activeElement===document.body||!!document.activeElement.closest('dialog'));}ok(btn+' trap',trapped);
 await key(p,'Escape',300);ok(btn+' esc',await n(p,'dialog')===0);ok(btn+' focus returns',await act(p)===btn,await act(p));
 await o.click();await w(p,400);await p.mouse.click(8,300);await w(p,300);ok(btn+' backdrop',await n(p,'dialog')===0);
 await o.click();await w(p,400);await p.getByRole('button',{name:'Close'}).click();await w(p,300);ok(btn+' close key',await n(p,'dialog')===0);
 await o.click();await w(p,80);await key(p,'Escape',300);ok(btn+' interrupted open',await n(p,'dialog')===0);await p.context().close();}
// Fixture
p=await open('Fix');await p.click('#open');await w(p,400);const dlg=()=>n(p,'dialog');
await p.click('#dm');await w(p);await key(p,'Escape');ok('esc closes menu only',await n(p,'[role=menu]')===0&&await dlg()===1);ok('focus on inner trigger',await act(p)==='dm');
await p.click('#dp');await w(p);await key(p,'Escape',250);ok('esc closes popover only',await n(p,'.dt-popover')===0&&await dlg()===1);
await p.hover('#dt');await w(p,400);await key(p,'Escape',250);ok('esc closes tip only',await n(p,'[role=tooltip]')===0&&await dlg()===1);await p.mouse.move(440,320);
await p.click('#dm');await w(p);await p.mouse.click(8,8);await w(p,250);ok('backdrop press closes menu only',await n(p,'[role=menu]')===0&&await dlg()===1);
const pb=await p.locator('#para').boundingBox();await p.mouse.move(pb.x+5,pb.y+5);await p.mouse.down();await p.mouse.move(5,5,{steps:5});await p.mouse.up();await w(p,250);ok('drag out does not close',await dlg()===1);
await p.click('#para');await key(p,'Escape',300);ok('esc with focus on body',await dlg()===0);ok('focus returns to opener',await act(p)==='open',await act(p));
await p.click('#locked');await w(p,350);ok('locked has no close key',await p.locator('dialog .dt-iconkey').count()===0);await key(p,'Escape');await key(p,'Escape');await key(p,'Escape',250);await p.mouse.click(5,5);await w(p,250);ok('locked stays',await p.evaluate(()=>!!document.querySelector('dialog')?.matches(':modal')));await p.click('#unlock');await w(p,250);ok('locked closes from footer',await dlg()===0);
await p.click('#form');await w(p,350);ok('field focused, dialog at top',await act(p)==='fi'&&await p.evaluate(()=>document.querySelector('dialog').scrollTop)===0);await p.click('#fs');await w(p,300);ok('method=dialog syncs state',await dlg()===0);await p.click('#form');await w(p,300);ok('and can reopen',await dlg()===1);await key(p,'Escape',300);
await p.click('#mtrig');await w(p);await key(p,'s');ok('s to Send',await act(p)==='Send',await act(p));await key(p,'s');ok('s again to Share',await act(p)==='Share',await act(p));await key(p,'s');ok('s wraps',await act(p)==='Send');await w(p,650);await p.keyboard.type('sh');await w(p);ok('sh to Share',await act(p)==='Share',await act(p));
await key(p,'d');await w(p,650);await key(p,'End');await key(p,'Enter',400);ok('menu opens dialog',await dlg()===1&&await p.textContent('#out')==='d');await key(p,'Escape',300);ok('focus back to menu trigger',await act(p)==='mtrig',await act(p));
await p.click('#outer');await w(p);await p.click('#inner');await w(p);ok('nested open',await n(p,'[role=menu]')===1);await key(p,'Escape');ok('esc 1 of 2',await n(p,'[role=menu]')===0&&await n(p,'.dt-popover')===1);await key(p,'Escape');ok('esc 2 of 2',await n(p,'.dt-popover')===0);
await p.click('#ctl');await w(p);ok('controlled popover takes focus',await act(p)==='Ctl');await key(p,'Tab');ok('to input',await act(p)==='cin');await key(p,'Tab');ok('tab out closes',await n(p,'.dt-popover')===0&&await act(p)==='mtrig',await act(p));
await p.hover('#tip');await w(p,400);ok('describedby merged',(await p.getAttribute('#tip','aria-describedby')).startsWith('desc '));await p.mouse.move(800,600);await w(p);ok('own describedby kept',await p.getAttribute('#tip','aria-describedby')==='desc');await p.context().close();
// reduced motion
for(const [c,btn] of [['Dialog','Open the dialog'],['Sheet','Open from the right'],['Menu',null],['Popover',null],['Tooltip',null],['Command','Open it in a dialog']]){p=await open(c,'light',{reducedMotion:'reduce'});
 const run=()=>p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.getTiming().duration>1&&!a.effect.target.matches('.dt-field__control')).map(a=>(a.animationName||a.transitionProperty)+' '+a.effect.getTiming().duration+' '+a.effect.target.className+(a.effect.pseudoElement||'')));
 if(btn){await p.getByRole('button',{name:btn}).click();await w(p,30);ok(c+' reduced open',(await run()).length===0&&await n(p,'dialog')===1,await run());await p.waitForTimeout(40);await p.keyboard.press('Escape');ok(c+' reduced close',(await run()).length===0,await run());await w(p,60);ok(c+' reduced gone',await n(p,'dialog')===0);}
 else{ok(c+' reduced rest',(await run()).length===0);if(c==='Menu'){await key(p,'Tab');await p.keyboard.press('ArrowDown');await p.keyboard.press('ArrowDown');await w(p,20);ok('menu reduced highlight',(await run()).length===0,await run());}}
 await p.context().close();}
// 375 and other themes
for(const c of ['Dialog','Sheet','Popover','Menu','Tooltip','Command']){p=await open(c,'light',{viewport:{width:375,height:667}});ok(c+' 375 no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=375));
 const out=await p.evaluate(()=>[...document.querySelectorAll('.dt-pop,.dt-dialog,.dt-command,.dt-btn')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&(r.left<0||r.right>375)}).length);ok(c+' 375 nothing clipped',out===0,out);
 const hgt=await p.evaluate(()=>document.documentElement.scrollHeight);console.log(c,'375 content height',await p.evaluate(()=>document.getElementById('root').getBoundingClientRect().height));await p.screenshot({path:`${S}/x-375-${c}.png`,fullPage:true});
 if(c==='Dialog'||c==='Sheet'){await p.getByRole('button',{name:c==='Dialog'?'Open the dialog':'Open from the right'}).click();await w(p,450);await p.screenshot({path:`${S}/x-375-${c}-open.png`});}await p.context().close();
 for(const t of ['cobalt-light','mulberry-dark']){p=await open(c,'light',{viewport:{width:880,height:460}});await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),t);await w(p,150);await p.screenshot({path:`${S}/x-${c}-${t}.png`});await p.context().close();}}
console.log(`${pass} passed, ${fail} failed`);console.log('console:',errs.length?[...new Set(errs)]:'clean');await br.close();})();
