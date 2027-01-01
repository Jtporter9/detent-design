const {browser:chromium,S:CACHE,root:ROOT}=require('./lib.js'); const fs=require('fs');
const S=CACHE+'/',W=ROOT+'/node_modules/';
let pass=0,fail=0;const ok=(n,c,x)=>{c?pass++:(fail++,console.log('FAIL',n,x===undefined?'':JSON.stringify(x)))};
const T=`var D=window.Detent,h=React.createElement,useState=React.useState;window.log=[];var L=function(n){return function(v){log.push([n,v])}};
var o=[{value:'a',label:'Net 7'},{value:'b',label:'Net 15'},{value:'x',label:'Blocked',disabled:true},{value:'c',label:'Net 30'},{value:'d',label:'On receipt'}];
function Demo(){var s=useState('navy');return h('div',{className:'dt-stage dt-stage--stack'},
 h(D.Select,{id:'sel',label:'Terms',options:o,defaultValue:'a',name:'terms',onValueChange:L('sel')}),h('button',{id:'after'},'after'),
 h(D.RadioGroup,{label:'R',options:o,defaultValue:'a',onValueChange:L('r'),className:'rg'}),
 h(D.RadioGroup,{label:'R2',options:o,variant:'cards',columns:2,className:'rn'}),
 h('div',{style:{width:300}},h(D.Slider,{id:'sl',label:'S',defaultValue:0,suffix:'%',onValueChange:L('sl')})),
 h(D.NumberField,{id:'n1',label:'Hours',defaultValue:5,min:0,max:20,onValueChange:L('n1')}),
 h(D.NumberField,{id:'n2',label:'Rate',defaultValue:0.1,step:0.1,min:0,max:2000}),
 h(D.FileDrop,{accept:'.txt,image/*',defaultFiles:[{name:'old.txt',size:10}],onFilesChange:L('f')}),
 h('div',{'data-accent':s[0]},h(D.AccentPicker,{value:s[0],onValueChange:s[1]}),h(D.Button,{variant:'primary',className:'pb'},'Go')),
 h('div',{id:'badges'},D.accents.map(function(n){return h(D.Badge,{key:n,hue:n},n)})))}`;
let html=fs.readFileSync(S+'_Select-light.html','utf8').replace('react.production.min','react.development').replace('react-dom.production.min','react-dom.development');
html=html.replace(/(<script>\n)[\s\S]*?(ReactDOM\.createRoot)/,(_,a,b)=>a+T+'\n'+b);fs.writeFileSync(S+'/_inputs.html',html);
(async()=>{const b=await chromium.launch();const errs=[];
for(const rm of ['no-preference','reduce']){
 const c=await b.newContext({viewport:{width:900,height:1500},reducedMotion:rm});const p=await c.newPage();
 p.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.text())});p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+S+'/_inputs.html');await p.waitForTimeout(300);
 const anim=async n=>{if(rm==='reduce'){const a=await p.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running'&&a.effect.getComputedTiming().duration>1).map(a=>(a.effect.target.className||'')+':'+(a.transitionProperty||a.animationName)));ok('reduced '+n,!a.length,a)}};
 if(errs.length)console.log(errs.slice(0,3)); await anim('load');
 const val=()=>p.textContent('#sel .dt-select__value');const k=x=>p.keyboard.press(x);
 const act=()=>p.evaluate(()=>{const t=document.getElementById('sel'),pop=document.querySelector('.dt-pop'),e=pop&&document.activeElement.closest('[role=option]');return {f:document.activeElement===t||!!(pop&&pop.contains(document.activeElement)),l:e&&e.querySelector('.dt-list__label').textContent,role:e&&e.getAttribute('role'),open:!!pop}});
 let a;if(!await p.locator('#sel').count()){await p.waitForTimeout(1500);console.log('DIAG',rm,errs,await p.evaluate(()=>[document.readyState,typeof React,typeof ReactDOM,typeof Detent,document.getElementById('root').innerHTML.length]))}await p.focus('#sel');await k('ArrowDown');await anim('select');a=await act();ok('open',a.f&&a.l==='Net 7'&&a.role==='option',a);
 await k('End');a=await act();ok('end',a.l==='On receipt',a);await k('Home');a=await act();ok('home',a.l==='Net 7',a);
 await k('ArrowDown');await k('ArrowDown');a=await act();ok('disabled skipped',a.l==='Net 30',a);await k('Enter');a=await act();ok('enter',!a.open&&a.f&&await val()==='Net 30',a);
 ok('hidden input',await p.inputValue('[name=terms]')==='c');
 await k('Enter');await k('Home');await k('Escape');a=await act();ok('escape',!a.open&&a.f&&await val()==='Net 30',a);
 await k('Space');await p.waitForTimeout(30);a=await act();ok('space opens',a.open,a);await k('o');a=await act();ok('typeahead',a.l==='On receipt',a);
 await p.waitForTimeout(1100);await p.keyboard.type('net 15');a=await act();ok('typeahead with space',a.open&&a.l==='Net 15',a);
 await p.waitForTimeout(1100);await k('n');a=await act();ok('same letter cycles',a.l==='Net 30',a);
 await k('Tab');a=await act();ok('tab picks and moves on',!a.open&&!a.f&&await val()==='Net 30',a);
 await p.click('#sel');a=await act();ok('mouse open',a.open&&a.f,a);await p.click('.dt-list__row:nth-of-type(4)',{force:true}).catch(()=>{});await p.evaluate(()=>0);
 a=await act();if(!a.open)await p.click('#sel');await p.locator('.dt-list__row',{hasText:'Blocked'}).click({force:true});a=await act();ok('disabled click ignored',a.open,a);
 await p.locator('.dt-list__row',{hasText:'Net 15'}).click();a=await act();ok('mouse pick',!a.open&&a.f&&await val()==='Net 15',a);
 await p.click('#sel');await p.mouse.click(880,20);a=await act();ok('outside closes',!a.open,a);
 // radio
 const rg=q=>p.$$eval(q+' [role=radio]',e=>e.map(x=>[x.getAttribute('aria-checked')==='true',x.tabIndex,document.activeElement===x]));
 await p.focus('.rg [role=radio]');await k('ArrowDown');await k('ArrowDown');await anim('radio');a=await rg('.rg');ok('radio skips disabled',a[3].join()==='true,0,true',a);ok('roving one tab stop',a.filter(x=>x[1]===0).length===1);
 await k('ArrowDown');await k('ArrowRight');a=await rg('.rg');ok('radio wraps',a[0][0]&&a[0][2],a);await k('ArrowUp');a=await rg('.rg');ok('radio up wraps',a[4][0],a);
 a=await rg('.rn');ok('unpicked: first is tab stop',a[0][1]===0&&!a.some(x=>x[0]),a);await p.focus('.rn [role=radio]');await k('ArrowDown');a=await rg('.rn');ok('unpicked arrow goes to second',a[1][0],a);
 await p.locator('.rn [role=radio]').nth(2).click({force:true});a=await rg('.rn');ok('disabled radio click',!a[2][0]&&a[1][0]);
 // slider
 const geo=()=>p.evaluate(()=>{const r=e=>document.querySelector(e).getBoundingClientRect(),R=r('.dt-slider__rail'),t=r('.dt-slider__cap'),f=r('.dt-slider__fill'),v=+document.getElementById('sl').value;const c=t.left+t.width/2;return{v,c:c-R.left,want:12+(R.width-24)*v/100,fill:f.right-R.left}});
 await p.focus('#sl');for(const [key,v] of [['Home',0],['End',100]]){await k(key);a=await geo();ok('slider '+v,a.v===v&&Math.abs(a.c-a.want)<.6&&Math.abs(a.fill-a.c)<.6,a)}
 await k('ArrowLeft');a=await geo();ok('slider arrow',a.v===99,a);
 const R=await p.locator('.dt-slider__rail').boundingBox();
 for(const fr of [.1,.5,.9]){await p.mouse.click(R.x+R.width*fr,R.y+4);a=await geo();ok('click lands at '+fr,Math.abs(a.c-R.width*fr)<2&&Math.abs(a.c-a.want)<.6&&Math.abs(a.fill-a.c)<.6,a)}
 await p.mouse.click(R.x+R.width/2,R.y+4);a=await geo();await p.mouse.move(R.x+a.c,R.y+4);await p.mouse.down();await p.mouse.move(R.x+225,R.y+4,{steps:6});a=await geo();ok('drag tracks pointer',Math.abs(a.c-225)<2,a);await anim('slider');await p.mouse.up();
 ok('valuetext',/^\d+%$/.test(await p.getAttribute('#sl','aria-valuetext')));
 // number
 const n=i=>p.inputValue('#'+i);const plus=p.locator('[aria-label="Increase hours"]'),minus=p.locator('[aria-label="Decrease hours"]');
 await plus.click();ok('press adds one',await n('n1')==='6',await n('n1'));
 let bb=await minus.boundingBox();await p.mouse.move(bb.x+9,bb.y+9);await p.mouse.down();await p.waitForTimeout(620);await anim('number');await p.mouse.up();a=+await n('n1');ok('hold repeats',a<5,a);await p.waitForTimeout(250);ok('stops on release',+await n('n1')===a);
 await p.fill('#n1','19');bb=await plus.boundingBox();await p.mouse.move(bb.x+9,bb.y+9);await p.mouse.down();ok('typed draft counts before step',await n('n1')==='20',await n('n1'));await p.waitForTimeout(600);await p.mouse.up();
 await p.focus('#n1');await k('ArrowDown');await k('ArrowDown');await p.waitForTimeout(300);ok('no creep after hitting max',await n('n1')==='18',await n('n1'));
 await p.fill('#n1','18');await p.keyboard.press('Enter');bb=await plus.boundingBox();await p.mouse.move(bb.x+9,bb.y+9);await p.mouse.down();await p.waitForTimeout(700);ok('hold clamps at max',await n('n1')==='20'&&await plus.isDisabled(),await n('n1'));await p.mouse.up();
 await p.fill('#n1','99');await p.press('#n1','Tab');ok('blur clamps',await n('n1')==='20');await p.fill('#n1','abc');await p.press('#n1','Tab');ok('junk reverts',await n('n1')==='20');
 await p.focus('#n2');await k('ArrowUp');await k('ArrowUp');ok('decimals',await n('n2')==='0.3',await n('n2'));await p.fill('#n2','1,200');await k('Enter');ok('thousands comma',await n('n2')==='1200',await n('n2'));await p.fill('#n2','1,5');await k('Enter');ok('decimal comma',await n('n2')==='1.5',await n('n2'));
 // files
 const inp=p.locator('.dt-drop input');const files=()=>p.$$eval('.dt-drop__name',e=>e.map(x=>x.textContent));const F=(name,type='text/plain')=>({name,mimeType:type,buffer:Buffer.from('hi')});
 await inp.setInputFiles([F('a.txt'),F('b.txt')]);await anim('file');ok('add',(await files()).join()==='old.txt,a.txt,b.txt',await files());
 await inp.setInputFiles([F('a.txt')]);ok('duplicate ignored',(await files()).length===3);
 await p.evaluate(()=>{const d=new DataTransfer();d.items.add(new File(['x'],'c.png',{type:'image/png'}));d.items.add(new File(['x'],'bad.exe'));document.querySelector('.dt-drop').dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:d}))});await p.waitForTimeout(50);
 ok('drop honours accept',(await files()).join()==='old.txt,a.txt,b.txt,c.png'&&(await p.textContent('.dt-drop__status')).includes('bad.exe'),await files());
 await p.click('[aria-label="Remove a.txt"]');await anim('remove');ok('remove',(await files()).join()==='old.txt,b.txt,c.png');ok('focus to neighbour',await p.evaluate(()=>document.activeElement.getAttribute('aria-label'))==='Remove b.txt');
 for(const x of ['old.txt','b.txt','c.png'])await p.click(`[aria-label="Remove ${x}"]`);ok('focus back to input',await p.evaluate(()=>document.activeElement.type)==='file');
 // accent
 const seen=new Set();for(const q of await p.evaluate(()=>Detent.accents)){await p.click(`.dt-accents__key[data-accent=${q}]`);await p.waitForTimeout(rm==='reduce'?30:140);seen.add(await p.$eval('.pb .dt-btn__face',e=>getComputedStyle(e).backgroundColor))}ok('eleven button colours',seen.size===11,[...seen]);await anim('accent');
 await k('ArrowRight');ok('picker wraps by arrow',await p.getAttribute('.dt-accents__key[aria-checked=true]','data-accent')==='navy');
 await c.close();
}
// defaultOpen focus + contrast in every theme
for(const th of ['light','dark','cobalt-light','cobalt-dark','pine-light','pine-dark','mulberry-light','mulberry-dark','ochre-light','ochre-dark','crimson-light','crimson-dark']){for(const nm of ['Select','AccentPicker','RadioGroup','FileDrop']){fs.writeFileSync(S+'/_v.html',fs.readFileSync(S+`_${nm}-light.html`,'utf8').replace('data-theme="light"',`data-theme="${th}"`));const p=await b.newPage({viewport:{width:880,height:700}});await p.goto('file://'+S+'/_v.html');await p.waitForTimeout(400);
 if(nm==='Select')ok('defaultOpen keeps focus '+th,await p.evaluate(()=>document.activeElement===document.body));
 const bad=await p.evaluate(()=>{const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const px=(cs)=>{cv.clearRect(0,0,1,1);cs.forEach(c=>{cv.fillStyle=c;cv.fillRect(0,0,1,1)});return cv.getImageData(0,0,1,1).data};const lum=d=>[0,1,2].map(i=>{const v=d[i]/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const out=[];for(const e of document.querySelectorAll('#root *')){if(![...e.childNodes].some(n=>n.nodeType===3&&n.data.trim())||e.tagName==='STYLE'||e.closest('.dt-sr'))continue;let bg=[],x=e,dis=false;for(;x;x=x.parentElement){const s=getComputedStyle(x);if(+s.opacity<1)dis=true;bg.unshift(s.backgroundColor)}if(dis)continue;const B=lum(px(bg)),C=lum(px([...bg,getComputedStyle(e).color]));const r=(Math.max(B,C)+.05)/(Math.min(B,C)+.05);if(r<4.5)out.push(e.className+' '+e.textContent.slice(0,20)+' '+r.toFixed(2))}return out});ok('contrast '+nm+' '+th,!bad.length,bad);await p.close();}}
ok('no console errors or warnings',!errs.length,[...new Set(errs)].slice(0,5));
console.log(pass+' pass, '+fail+' fail');await b.close()})().catch(e=>{console.error(e);process.exit(1)});
