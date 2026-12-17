import {TOOLS,CATS} from './registry.js';
import {h,$} from './ui.js';
import {icon} from './icons.js';
import {startBackground} from './background.js';
import {LANG,setLang} from './i18n.js';
const root=document.body.dataset.root||'',page=document.body.dataset.page,P=new URLSearchParams(location.search);
export function card(t,i=0){const a=h('a',{class:'card',href:root+'tools/'+t.id+'.html'},h('span',{class:'ci','aria-hidden':'true'},icon(t.icon,22)),h('h3',{},t.name),h('p',{},t.desc),h('span',{class:'tag'},t.cat),h('span',{class:'go'},'Open tool →'));a.style.setProperty('--i',Math.min(i,12));return a}
const localized=(en,ar)=>LANG==='ar'?ar:en;
function languageControl(){
 const trigger=h('button',{class:'icon-button language-toggle',type:'button','aria-label':localized('Change language','تغيير اللغة'),'aria-expanded':'false','aria-controls':'language-menu',title:localized('Change language','تغيير اللغة')},icon('globe'));
 const selected=h('button',{class:'language-option',type:'button','aria-pressed':LANG==='en'},'English');
 const other=h('button',{class:'language-option',type:'button','aria-pressed':LANG==='ar'},'العربية');
 const menu=h('div',{id:'language-menu',class:'language-menu',hidden:true,role:'group','aria-label':localized('Choose language','اختر اللغة')},selected,other);
 const picker=h('div',{class:'language-picker'},trigger,menu);
 trigger.addEventListener('click',()=>{
  const open=menu.hidden;
  menu.hidden=!open;
  trigger.setAttribute('aria-expanded',String(open));
  if(open)(LANG==='en'?selected:other).focus();
 });
 selected.addEventListener('click',()=>setLang('en'));
 other.addEventListener('click',()=>setLang('ar'));
 document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target)){menu.hidden=true;trigger.setAttribute('aria-expanded','false')}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){menu.hidden=true;trigger.setAttribute('aria-expanded','false');trigger.focus()}});
 picker.addEventListener('focusout',()=>setTimeout(()=>{if(!picker.contains(document.activeElement)){menu.hidden=true;trigger.setAttribute('aria-expanded','false')}},0));
 return picker;
}
function themeControl(){
 const light=document.body.dataset.theme==='light';
 const initialLabel=light?localized('Switch to dark mode','التبديل إلى الوضع الداكن'):localized('Switch to light mode','التبديل إلى الوضع الفاتح');
 const button=h('button',{class:'icon-button theme-toggle',type:'button','aria-label':initialLabel,'aria-pressed':String(light),title:initialLabel},icon(light?'sun':'moon'));
 button.addEventListener('click',()=>{
  const next=document.body.dataset.theme!=='light';
  document.body.dataset.theme=next?'light':'dark';
  try{localStorage.setItem('flux.theme',next?'light':'dark')}catch{}
  const label=next?localized('Switch to dark mode','التبديل إلى الوضع الداكن'):localized('Switch to light mode','التبديل إلى الوضع الفاتح');
  button.setAttribute('aria-pressed',String(next));
  button.setAttribute('aria-label',label);
  button.title=label;
  button.replaceChildren(icon(next?'sun':'moon'));
 });
 return button;
}
function controls(){return h('div',{class:'header-controls'},languageControl(),themeControl())}
function drawer(o){$('#nav').classList.toggle('open',o);$('#ov').classList.toggle('on',o);document.body.classList.toggle('lock',o);$('#burger').setAttribute('aria-expanded',o);(o?$('#xc'):$('#burger')).focus()}
function renderNav(){const n=$('#nav');
 const A=(href,t,ic)=>{const a=h('a',{class:'nl',href:root+href},h('span',{class:'ic','aria-hidden':'true'},icon(ic,18)),h('span',{class:'lb'},t));if(location.pathname.endsWith('/'+href)||(href==='index.html'&&location.pathname.endsWith('/')))a.setAttribute('aria-current','page');return a};
 const kids=[h('div',{class:'nh'},h('a',{class:'brand',href:root+'index.html'},h('b',{},'◆'),h('span',{},'Flux')),h('button',{id:'cl',class:'ib','aria-label':'Collapse sidebar','aria-expanded':!document.body.classList.contains('collapsed')},icon('panel-left-close',18)),h('button',{id:'xc',class:'ib','aria-label':'Close menu'},icon('x',18))),
 h('form',{action:root+'tools.html',role:'search'},h('input',{name:'q',type:'search','aria-label':'Search tools','placeholder':'Search tools…'})),controls(),A('index.html','Home','house'),A('tools.html','All tools','grid')];
 for(const c of CATS){const ts=TOOLS.filter(t=>t.cat===c);if(!ts.length)continue;kids.push(h('h3',{},c));ts.forEach(t=>kids.push(A('tools/'+t.id+'.html',t.name,t.icon)))}
 kids.push(h('h3',{},'Flux'),A('developer.html','Developer','user'),A('about.html','About','info'),A('privacy.html','Privacy Policy','shield'));n.replaceChildren(...kids);
 const cl=$('#cl');cl.onclick=()=>{const c=document.body.classList.toggle('collapsed');cl.setAttribute('aria-expanded',!c);try{localStorage.setItem('flux.col',c?1:0)}catch{}};
 $('#xc').onclick=()=>drawer(false);n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{if(n.classList.contains('open'))drawer(false)}))}
try{if(localStorage.getItem('flux.col')==='1')document.body.classList.add('collapsed')}catch{}
$('#burger').onclick=()=>drawer(true);$('#ov').onclick=()=>drawer(false);addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open'))drawer(false)});
startBackground();
try{document.body.dataset.theme=localStorage.getItem('flux.theme')==='light'?'light':'dark'}catch{document.body.dataset.theme='dark'}
renderNav();
$('#burger')?.replaceChildren(icon('menu',20));
const g=$('#grid');
if(page==='home')TOOLS.slice(0,6).forEach((t,i)=>g.append(card(t,i)));
if(page==='tools'){const q=$('#q'),c=$('#cat');q.value=P.get('q')||'';
 CATS.filter(k=>TOOLS.some(t=>t.cat===k)).forEach(k=>c.append(h('option',{value:k},k)));c.value=CATS.includes(P.get('cat'))?P.get('cat'):'';
 const draw=()=>{const s=q.value.trim().toLowerCase(),ts=TOOLS.filter(t=>(!c.value||t.cat===c.value)&&(t.name+' '+t.desc).toLowerCase().includes(s));g.replaceChildren(...ts.map((t,i)=>card(t,i)));$('#empty').hidden=!!ts.length;$('#count').textContent=ts.length+' tools'};
 q.oninput=draw;c.onchange=draw;draw()}
const tid=$('#tool')?.dataset.tool,t=TOOLS.find(x=>x.id===tid);
if(t){try{const m=await import('./tools/'+(t.mod||t.id)+'.js');(m.default||m.T[t.id])($('#tool'))}catch(e){$('#tool').append(h('p',{class:'msg'},'This tool failed to load: '+e.message))}
 $('#rel').append(...TOOLS.filter(x=>x.id!==tid&&x.cat===t.cat).slice(0,3).map((x,i)=>card(x,i)))}
