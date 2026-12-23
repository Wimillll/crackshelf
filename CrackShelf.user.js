// ==UserScript==
// @name         크랙 서재 · 일기장과 책갈피
// @namespace    local.crack.shelf
// @version      0.4.0
// @match        https://crack.wrtn.ai/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @noframes
// @run-at       document-idle
// ==/UserScript==
(()=>{
'use strict';
const room=()=>location.pathname.match(/\/episodes\/([\w-]+)/)?.[1];
const host=document.createElement('div'), root=host.attachShadow({mode:'open'});
document.body.append(host);
root.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 20% 20%,var(--glow),transparent 56%),var(--bg);color:var(--ink);font:15px system-ui,sans-serif;min-height:100vh;padding:6vh 3vw;letter-spacing:-.025em}main,footer{max-width:970px;margin:auto}main{border-radius:26px;background:var(--paper);overflow:hidden;box-shadow:0 20px 70px #30305019,0 3px 12px #30305009}header,nav,footer,.line{display:flex;align-items:center;gap:12px}header{padding:21px 26px;border-bottom:1px solid var(--bg)}strong{font-size:19px}svg{height:20px;width:20px;stroke:currentColor;stroke-width:1.65;fill:none;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;padding:9px 12px;border-radius:12px}button:hover{background:var(--bg)}button[aria-pressed=true]{background:var(--paper);color:var(--accent);box-shadow:0 3px 14px #2727450d;font-weight:650}small,footer,time{color:var(--muted);font-size:13px}header small{margin-left:auto}#palette{display:flex;gap:11px}#palette button{width:22px;height:22px;border-radius:50%;padding:0;outline-offset:3px}#palette [aria-pressed=true]{outline:1.5px solid var(--accent)}section{display:grid;grid-template-columns:29% 1fr;min-height:540px}aside{background:color-mix(in srgb,var(--bg) 65%,var(--paper));padding:24px 16px}nav{gap:0;margin-bottom:24px}nav button{flex:1;font-size:14px}#list button{display:block;text-align:left;width:100%;margin:6px 0;padding:15px;line-height:1.8}time{display:block;font-weight:400;font-variant-numeric:tabular-nums}article{padding:38px 8%;min-width:0;display:flex;flex-direction:column}.line{justify-content:space-between}.banner{position:relative;overflow:hidden;padding:25px;border-radius:19px;background:linear-gradient(110deg,var(--bg),var(--glow));isolation:isolate}h1{font-size:clamp(20px,3vw,26px);margin:8px 0 0}.banner small{letter-spacing:.15em;font-size:11px;color:var(--ink)}#copy{white-space:pre-wrap;line-height:2;word-break:keep-all;overflow-wrap:anywhere;margin:27px 3px 36px}article .line:last-child{margin-top:auto;border-top:1px solid var(--bg);padding-top:14px}footer{padding:20px;justify-content:center;flex-wrap:wrap}#mark{color:var(--accent)}button:disabled{opacity:.3;cursor:default}#brand{color:var(--accent)}@media(max-width:680px){section{display:block}body{padding:12px}header{flex-wrap:wrap;padding:16px;gap:8px}aside{padding:10px}nav{margin:0}#list{display:flex;overflow:auto}#list button{flex:none;width:auto;font-size:13px;padding:10px}article{padding:18px}header small{font-size:11px}}\nbody{padding:0;overflow:hidden}\nmain{position:fixed;display:flex;flex-direction:column;max-width:none;container-type:inline-size;border-radius:21px}\nheader{padding:14px 20px;cursor:move;touch-action:none;user-select:none;flex-wrap:wrap;gap:10px}\nheader button{padding:6px}#palette{margin:0 9px}#palette button{height:19px;width:19px}\nsection{min-height:0;flex:1;grid-template-columns:clamp(205px,28%,280px) 1fr;grid-template-rows:minmax(0,1fr)}\naside,article{overflow:auto;min-height:0}\narticle{padding:16px 6% 12px}article>*{flex-shrink:0}\n.banner{padding:9px 17px 10px;border-radius:12px;background:linear-gradient(104deg,var(--bg),var(--glow))}\n.banner small{display:block;font:500 11px/15px system-ui;letter-spacing:.09em}\nh1{font:700 18px/24px system-ui;margin:2px 0 0;letter-spacing:-.04em}\n#copy{margin:22px 2px 28px;line-height:1.9}\nmain.fold section{grid-template-columns:1fr}main.fold aside{display:none}\nfooter{position:fixed;bottom:0;width:100%;max-width:none;padding:8px;font-size:12px;pointer-events:none;z-index:-1}\n.corner{position:absolute;width:20px;height:20px;touch-action:none;z-index:2}\n#se{right:2px;bottom:2px;background:repeating-linear-gradient(135deg,transparent 0 3px,var(--muted) 3px 4px);clip-path:polygon(100% 20%,20% 100%,100% 100%);opacity:.65}\n.max .corner{display:none}#zoom{margin-left:4px}\n@container (max-width:650px){section{display:flex;flex-direction:column}aside{flex:none;padding:6px 12px}nav{margin:0}#list{display:flex;overflow:auto}#list button{white-space:nowrap;padding:6px 10px;margin:3px 0;width:auto}article{flex:1;padding:10px 18px}header{padding:9px 12px;gap:5px}header strong{font-size:16px}#theme,#brand{display:none}#palette{margin-left:auto;gap:9px}#palette button{width:16px;height:16px}}\n@container(max-width:420px){header strong{font-size:14px}#palette{margin-right:0}button{padding:6px}#zoom{margin:0}}\n\n:host{all:initial;position:fixed;right:18px;top:37%;z-index:2147483000;color:var(--ink);font:15px system-ui,sans-serif;letter-spacing:-.025em}\n[hidden]{display:none!important}main{border:1px solid var(--bg);margin:0}header{padding:9px 18px}button:focus-visible{outline:2px solid var(--accent)}\n.tools{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:7px 15px;font-size:13px;border-top:1px solid var(--bg)}\n.tools button,#whole{background:var(--bg);padding:7px 10px;color:var(--accent);font-size:13px}\n#whole{margin-top:12px;align-self:start}\n#q,select{font:inherit;background:var(--bg);border:0;border-radius:10px;color:inherit;padding:8px;min-width:0}\n#q{flex:1;min-width:100px}select{width:100%;margin-bottom:8px}#note{padding:0 18px 6px;overflow-wrap:anywhere}\n#open,#pin{background:var(--paper);color:var(--accent);border:1px solid var(--glow);box-shadow:0 4px 16px #34326225}\n#open{background:linear-gradient(110deg,var(--paper),var(--glow));font-weight:700;padding:10px 18px;border-radius:24px}\n#pin{position:fixed;padding:6px}#pin:hover{background:var(--bg)}\n#list button,h1{overflow-wrap:anywhere}#list button{line-height:1.55}#list time{margin-bottom:4px}#copy{overflow-wrap:anywhere;tab-size:4}\narticle,aside{overscroll-behavior:contain}article .line:last-child{flex-wrap:wrap}nav{margin-bottom:10px}\n@container(max-width:650px){aside{max-height:30%;overflow:auto}nav{margin:0}#list button{max-width:200px;overflow:hidden;text-overflow:ellipsis}select{margin:3px 0;padding:4px}.tools{padding:4px 8px;gap:3px}.tools button{padding:5px}header{padding:6px}#theme,#brand{display:none}header strong{font-size:13px}#palette{gap:7px}#palette button{height:14px;width:14px}}\n</style>\n<main hidden><header><button id=\"fold\" title=\"목록 접기 또는 펼치기\" aria-label=\"목록 접기 또는 펼치기\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 4H21V20H3ZM9 4V20\"/></svg></button><svg id=brand viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21\"/></svg><strong>나의 서재</strong><small id=theme></small><div id=palette></div><button id=\"zoom\" title=\"최대화 또는 복원\" aria-label=\"최대화 또는 복원\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14\"/></svg></button><button id=\"reset\" title=\"기본 크기와 위치\" aria-label=\"기본 크기와 위치\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 4V10H10M4 10A8 8 0 1 1 5 17\"/></svg></button><button id=\"close\" title=\"닫기\">✕</button></header><div class=\"tools\"><input id=\"q\" placeholder=\"이 방에서 검색\"><button id=\"scan\">현재 수집</button><button id=\"auto\">이전 대화 수집</button><label><input type=\"checkbox\" id=\"fast\">빠르게</label><button id=\"rules\">수집 설정</button></div><small id=\"note\" role=\"status\"></small>\n<section><aside><nav><button id=d>일기장</button><button id=b>책갈피</button></nav><select id=\"folder\" aria-label=\"수집함\"></select><div id=list></div></aside>\n<article><div class=line><small id=who></small><div><button id=minus aria-label=\"글자 줄이기\">가−</button><button id=plus aria-label=\"글자 키우기\">가+</button><button id=mark aria-label=\"책갈피 전환\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button></div></div><div class=banner><small id=date></small><h1 id=title></h1></div><button id=\"whole\">답변 전체 보기</button><div id=copy></div><div class=line><button id=prev>‹　이전</button><small id=page></small><button id=next>다음　›</button></div></article></section><div class=\"tools\"><button id=\"go\">원문으로 이동</button><button id=\"save\">선택문 책갈피</button><button id=\"edit\">제목·메모</button><button id=\"remove\">서재에서 빼기</button></div></main><button id=\"open\">서재</button><button id=\"pin\" hidden title=\"메시지 책갈피\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button>";

const $=id=>root.getElementById(id),themes=[
['라벤더','#efeffc','#fff','#292944','#636482','#6056bf','#d6deff','#aa9af6'],
['파우더 블루','#e6f1fa','#fff','#25374e','#546a82','#32669a','#c5def1','#88b6dd'],
['밀크티','#f6ece6','#fffcf8','#483832','#78615b','#85524c','#edcfc9','#abae98'],
['펄','#eff0f3','#fff','#252933','#606677','#505967','#dadee5','#acb3c1'],
['미드나이트','#222638','#171a28','#f4f1ff','#babed8','#c3b6ff','#39385d','#353654']];
function paint(i){let [name,...colors]=themes[i];$('theme').textContent=name;['bg','paper','ink','muted','accent','glow'].forEach((k,j)=>host.style.setProperty('--'+k,colors[j]));[...$('palette').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));try{GM_setValue('cs-demo-theme',i)}catch{}}
themes.forEach((t,i)=>{let b=document.createElement('button');b.title=t[0];b.setAttribute('aria-label',t[0]);b.style.background='linear-gradient(135deg,'+t[6]+','+t[7]+')';b.onclick=()=>paint(i);$('palette').append(b)});let start=0;try{start=Number(GM_getValue('cs-demo-theme'))||0}catch{}paint(themes[start]?start:0);
const box=root.querySelector('main'),bar=root.querySelector('header');
const initial=()=>{let w=Math.min(970,innerWidth-20),h=Math.min(660,innerHeight-62);return {x:(innerWidth-w)/2,y:(innerHeight-h)/2-12,w,h}};
let rect=initial(),full=false;
try{rect=JSON.parse(GM_getValue('cs-rect-A'))||rect;box.classList.toggle('fold',GM_getValue('cs-fold-A')==='1')}catch{}
function save(){try{GM_setValue('cs-rect-A',JSON.stringify(rect));GM_setValue('cs-fold-A',box.classList.contains('fold')?'1':'0')}catch{}}
function fit(){
 const W=innerWidth-12,H=innerHeight-12;
 let r=full?{x:6,y:6,w:W,h:H}:{...rect};
 r.w=Math.min(W,Math.max(340,r.w));r.h=Math.min(H,Math.max(490,r.h));
 r.x=Math.max(6,Math.min(r.x,W+6-r.w));r.y=Math.max(6,Math.min(r.y,H+6-r.h));
 if(!full)rect=r;
 Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
 box.classList.toggle('max',full);$('zoom').title=full?'복원':'최대화';bar.style.cursor=full?'default':'move';
}
function wire(el,k){
 el.onpointerdown=e=>{
 if(full||e.button!==0||e.target.closest('button'))return;
 el.setPointerCapture(e.pointerId);const a={...rect},x=e.clientX,y=e.clientY;
 el.onpointermove=v=>{
 const dx=v.clientX-x,dy=v.clientY-y;
 if(!k)rect={...a,x:a.x+dx,y:a.y+dy};
 else{
 const l=k.includes('w')?Math.max(6,Math.min(a.x+dx,a.x+a.w-340)):a.x;
 const t=k.includes('n')?Math.max(6,Math.min(a.y+dy,a.y+a.h-490)):a.y;
 const right=k.includes('e')?Math.min(innerWidth-6,a.x+a.w+dx):a.x+a.w;
 const bot=k.includes('s')?Math.min(innerHeight-6,a.y+a.h+dy):a.y+a.h;
 rect={x:l,y:t,w:right-l,h:bot-t};
 }fit()};
 el.onlostpointercapture=()=>{el.onpointermove=null;save()};
 };
}
for(const k of ['nw','ne','sw','se']){
 const c=document.createElement('div');c.className='corner';c.id=k;c.title='크기 조절';c.style[k[0]==='n'?'top':'bottom']='2px';c.style[k[1]==='w'?'left':'right']='2px';c.style.cursor=k+'-resize';box.append(c);wire(c,k)}
wire(bar,'');$('zoom').onclick=()=>{full=!full;fit()};bar.ondblclick=e=>{if(!e.target.closest('button'))$('zoom').click()};
$('fold').onclick=()=>{box.classList.toggle('fold');save()};
$('reset').onclick=()=>{full=false;rect=initial();box.classList.remove('fold');fit();save()};
addEventListener('resize',fit);fit();
const opener=$('open'), auto=$('auto');
let position=GM_getValue('shelf-position',null),drag,skip=false;
Object.assign(opener.style,{cursor:'grab',touchAction:'none',userSelect:'none',whiteSpace:'nowrap'});
opener.title='드래그해서 이동 · 클릭해서 열기';
function place(){
 if(!position||opener.hidden||!room())return;
 const x=Math.max(4,Math.min(position.x,innerWidth-opener.offsetWidth-4));
 const y=Math.max(4,Math.min(position.y,innerHeight-opener.offsetHeight-4));
 Object.assign(host.style,{right:'auto',left:x+'px',top:y+'px'});
}
window.addEventListener('resize',place);
opener.onpointerdown=e=>{
 if(e.button!==0)return;
 const r=opener.getBoundingClientRect();skip=false;
 drag={x:e.clientX,y:e.clientY,l:r.left,t:r.top};opener.setPointerCapture(e.pointerId);
};
opener.onpointermove=e=>{
 if(!drag)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!skip&&Math.hypot(dx,dy)<5)return;
 skip=true;position={x:drag.l+dx,y:drag.t+dy};place();
};
opener.onpointerup=opener.onpointercancel=()=>{
 if(drag&&skip){rect.x=position.x;rect.y=position.y;full=false;fit();save()}
 if(drag&&skip)GM_setValue('shelf-position',position);
 drag=null;
};
function scroller(){
 const first=[...document.querySelectorAll(group+',.wrtn-markdown')].find(e=>e.getClientRects().length);
 if(!first)return null;
 for(let p=first.parentElement;p;p=p.parentElement){
 if(p.scrollHeight>p.clientHeight+2&&/scroll|auto|overlay/.test(getComputedStyle(p).overflowY))return p;
 }
 const d=document.scrollingElement;
 return d.scrollHeight>d.clientHeight?d:null;
}
const group='[data-message-group-id],[data-message-id]',user='[data-role=user],[data-message-role=user],[data-author-role=user],.rounded-lg.break-all',md='.wrtn-markdown,[data-role=assistant],[data-message-role=assistant]';
const key=()=> 'shelf:'+id, read=()=>GM_getValue(key(),[]), note=m=>$('note').textContent=m;
const rules=()=>GM_getValue('folders4',{'일기장':['/일기','/다이어리']});
let id,tab='diary',folder='일기장',current,clip,hover,run,whole=false,size=GM_getValue('font4',16);
const gid=e=>e?.dataset.messageGroupId||e?.dataset.messageId;
const text=e=>(e?.innerText||e?.textContent||'').trim();
const valid=()=>id&&id===room();
function write(rows){
 if(!valid())throw Error('room');
 GM_setValue(key(),rows)
}
function groups(){return [...document.querySelectorAll(group)].filter(e=>gid(e)&&!e.parentElement.closest(group))}
const title=r=>r.title||r.text.trim().split(/\n/).find(x=>/[가-힣a-zA-Z]{2}/.test(x))?.slice(0,28)||r.label;
const article=root.querySelector('article');
function draw(msg=''){
 if(!valid())return;
 let rows=read(),q=$('q').value.toLowerCase();
 const names=[...new Set([...Object.keys(rules()),...rows.filter(r=>r.type==='diary').map(r=>r.folder||'일기장')])];
 if(!names.includes(folder))folder='일기장';
 $('folder').replaceChildren(...names.map(n=>new Option(n,n)));$('folder').value=folder;
 $('folder').hidden=tab==='mark'||names.length===1;
 $('d').setAttribute('aria-pressed',tab==='diary');$('b').setAttribute('aria-pressed',tab==='mark');
 rows=rows.filter(r=>r.type===tab&&(tab==='mark'||(r.folder||'일기장')===folder)&&[r.text,r.full,r.label,r.memo,r.title].join(' ').toLowerCase().includes(q));
 rows.sort((a,b)=>tab==='mark'?b.time-a.time:(a.time||0)-(b.time||0));
 let i=Math.max(0,rows.findIndex(r=>current?.uid===r.uid));
 if(current?.uid!==rows[i]?.uid)whole=false;
 current=rows[i];const r=current;
 note((msg?msg+' · ':'')+(tab==='mark'?'책갈피':folder)+' '+rows.length+'건');
 $('list').replaceChildren(...rows.map((a,j)=>{
 const b=document.createElement('button'),t=document.createElement('time');t.textContent=a.label;
 b.append(t,title(a));b.setAttribute('aria-pressed',i===j);b.onclick=()=>choose(j);return b
 }));
 function choose(j){current=rows[j];whole=false;draw();$('list').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
 for(const [k,j] of [['prev',i-1],['next',i+1]]){$(k).disabled=!rows[j];$(k).onclick=()=>choose(j)}
 $('page').textContent=(r?i+1:0)+' / '+rows.length;
 $('who').textContent=tab==='mark'?'책갈피':folder;
 $('date').textContent=r?.label||'';
 $('title').textContent=r?title(r):q?'검색 결과가 없어요':'아직 저장한 기록이 없어요';
 $('copy').textContent=r?((r.memo?'메모 · '+r.memo+'\n\n':'')+(whole&&r.full?r.full:r.text)):q?'다른 단어로 검색해 보세요.':tab==='mark'?'메시지 위에 마우스를 올리고 책갈피 아이콘을 눌러 보세요.':'현재 수집을 누르거나 이전 대화를 수집해 보세요.';
 $('copy').style.fontSize=size+'px';
 $('whole').hidden=!r?.full||r.text===r.full;$('whole').textContent=whole?'본문만 보기':'답변 전체 보기';
 for(const k of ['edit','remove','go','mark'])$(k).disabled=!r;
 $('mark').firstChild.style.fill=r&&(tab==='mark'||read().some(a=>a.type==='mark'&&a.source===r.uid))?'currentColor':'none';
 article.scrollTop=0;
}
function change(t){tab=t;current=null;whole=false;$('q').value='';draw()}
$('q').oninput=()=>draw();$('d').onclick=()=>change('diary');$('b').onclick=()=>change('mark');
$('folder').onchange=e=>{folder=e.target.value;change('diary')};
$('whole').onclick=()=>{whole=!whole;draw()};
for(const [k,n] of [['minus',-1],['plus',1]])$(k).onclick=()=>{size=Math.min(26,Math.max(12,size+n));$('copy').style.fontSize=size+'px';GM_setValue('font4',size)};
$('rules').onclick=()=>{
 const obj=rules(),name=prompt('수집함 이름 · 기존 이름을 입력하면 규칙을 수정합니다',folder)?.trim();
 if(!name||name in Object.prototype)return;
 const v=prompt('단축키를 쉼표로 구분하세요. 빈칸으로 저장하면 이 규칙을 끕니다. 저장된 글은 유지됩니다.',(obj[name]||[]).join(', '));
 if(v===null)return;
 const cmds=[...new Set(v.split(/[,，]/).map(x=>x.trim()).filter(Boolean))];
 if(cmds.some(c=>!/^\/\S+$/.test(c)||Object.keys(obj).some(k=>k!==name&&obj[k].includes(c))))return alert('/로 시작하는 단축키를 입력하세요. 다른 수집함과 중복할 수 없어요.');
 if(!cmds.length&&name!=='일기장')delete obj[name];else obj[name]=cmds;
 GM_setValue('folders4',obj);folder=name;change('diary')
};
$('edit').onclick=()=>{
 if(!current)return;
 const t=prompt('제목',title(current));if(t===null)return;
 const m=prompt('메모',current.memo||'');if(m===null)return;
 write(read().map(r=>r.uid===current.uid?{...r,title:t,memo:m}:r));draw()
};
$('remove').onclick=()=>{if(current&&confirm('서재의 이 사본만 지울까요?')){write(read().filter(r=>r.uid!==current.uid));draw()}};
function mark(t,g,source){
 if(!valid()||!t)return;
 const rows=read();const old=rows.find(r=>r.type==='mark'&&(source?r.source===source:!r.source&&r.gid===g&&r.text===t));
 if(old){if(!confirm('저장된 책갈피를 해제할까요?'))return;write(rows.filter(r=>r.uid!==old.uid))}
 else{rows.push({type:'mark',uid:crypto.randomUUID(),source,text:t,gid:g,label:new Date().toLocaleString('ko-KR'),time:Date.now()});write(rows)}
 if(!box.hidden)draw(old?'해제 완료':'책갈피 저장 완료');
 return !old
}
$('mark').onclick=()=>{if(!current)return;if(tab==='mark')$('remove').click();else mark(current.text,current.gid,current.uid)};
function selection(){
 const s=getSelection(),e=s?.anchorNode?.parentElement?.closest(group);
 if(e&&e.contains(s.focusNode)&&s.toString().trim())return {text:s.toString(),gid:gid(e)}
}
root.addEventListener('pointerdown',()=>{clip=selection()||(box.hidden?null:clip)},true);
$('save').onclick=()=>{let c=selection()||clip;if(!c)return note('먼저 메시지 안에서 문장을 드래그해 주세요');mark(c.text,c.gid);clip=null};
const pin=$('pin');
function hide(){pin.hidden=true;hover=null}
document.addEventListener('pointermove',e=>{
 if(!valid()||!box.hidden||e.buttons||e.target===host)return;
 const g=e.target.closest?.(group);if(!g)return hide();
 if(hover===g)return;
 hover=g;const r=g.getBoundingClientRect();
 pin.hidden=false;pin.style.left=Math.max(0,Math.min(innerWidth-40,r.right-44))+'px';
 pin.style.top=Math.max(6,Math.min(innerHeight-42,Math.max(6,r.top)+5))+'px';
 pin.firstChild.style.fill=read().some(a=>a.type==='mark'&&a.gid===gid(g))?'currentColor':'none'
});
document.addEventListener('scroll',hide,true);
pin.onclick=()=>{if(!hover?.isConnected)return;const status=mark(text(hover),gid(hover));if(status!==undefined)pin.firstChild.style.fill=status?'currentColor':'none'};
function command(t,map){
 const c=t.replace(/^(?:↩\s*)?답장\s*/,'').trim().split(/\s/)[0];
 return Object.keys(map).find(k=>map[k].includes(c))
}
function dated(t){
 let d=t.match(/Date\s*:\s*([A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4})/i)?.[1];
 const a=t.match(/\b(\d{4})[.\/-](\d{1,2})[.\/-](\d{1,2})/);
 if(!d&&a)d=a.slice(1).join('/');
 return {label:d||'날짜 미상',time:Date.parse(d)||0}
}
function collect(cache){
 const rows=read(),map=rules();let added=0,updated=0,pending=null;
 const extra=[...document.querySelectorAll('pre,code')].filter(n=>!n.closest(group)&&!n.parentElement.closest('pre')&&n.textContent.includes('Date'));
 for(const el of [...groups(),...extra]){
 const u=el.matches(user)?el:el.querySelector(user);
 const blocks=[...el.querySelectorAll('.wrtn-markdown')].filter(n=>!u?.contains(n)&&!n.parentElement.closest('.wrtn-markdown'));
 const promptText=u?text(u):'';
 if(!u&&!blocks.length&&command(text(el),map)){pending=command(text(el),map);continue}
 if(u)pending=command(promptText,map);
 if(u&&!blocks.length)continue;
 const requested=pending;pending=null;
 const g=gid(el),sig=[requested,el.textContent.length,g,el.textContent.slice(-80)].join('|');
 if(cache?.get(el)===sig)continue;
 cache?.set(el,sig);
 const codes=extra.includes(el)?[el]:[...el.querySelectorAll('pre,code,[class*="whitespace-pre"]')].filter(n=>!u?.contains(n)&&!n.parentElement.closest('pre,code')&&!n.querySelector('pre'));
 const logs=codes.map(n=>(n.querySelector('code')||n).textContent).filter(t=>{
 const h=t.slice(0,650);return /\b(LOG|DIARY|JOURNAL)\b/i.test(h)&&/TOP\s+SECRET|PIGEON|SERGEI/i.test(h)&&/Date\s*:/i.test(h)&&/(Weather|Mood)\s*:/i.test(h)
 });
 if(!requested&&!logs.length)continue;
 const all=blocks.map(text).join('\n\n')||text(el);
 if(!all)continue;
 const clean=all.match(/(?:^|\n)\s*(\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\][\s\S]*)/);
 const body=logs[0]||clean?.[1]||all, f=requested||'일기장';
 const prev=rows.find(r=>r.type==='diary'&&(r.gid===g||!r.gid&&r.text===body)&&(g||r.text===body)&&((r.folder||'일기장')===f||r.text===body));
 const item={...dated(body+'\n'+all),type:'diary',folder:f,text:body,full:all,gid:g};
 if(!prev){rows.push({...item,uid:crypto.randomUUID()});added++}
 else if(!prev.full&&prev.text===body){Object.assign(prev,item);updated++}
 }
 if(added||updated)write(rows);
 return added
}
function stop(){
 run=null;auto.textContent='이전 대화 수집';$('go').textContent='원문으로 이동';
 for(const k of ['scan','remove','edit','rules'])$(k).disabled=false
}
function close(){stop();box.hidden=true;opener.hidden=false;clip=null;place()}
function sync(){
 if(room()!==id){id=room();hide();close();current=null;$('q').value='';$('copy').textContent='';$('list').replaceChildren()}
 host.style.display=id?'block':'none'
}
opener.onclick=e=>{
 if(skip&&e.detail){skip=false;return}
 if(!valid())return sync();
 hide();box.hidden=false;opener.hidden=true;fit();draw()
};
$('close').onclick=close;
$('scan').onclick=()=>{try{change('diary');draw('신규 '+collect()+'건')}catch{note('저장하지 못했어요. 저장 공간을 확인하세요.')}};
function locate(row){
 const norm=t=>t.replace(/\s+/g,'');
 const key=norm(row.text);
 const targets=groups();
 let el=row.gid&&targets.find(n=>gid(n)===row.gid||[...n.querySelectorAll(group)].some(m=>gid(m)===row.gid));
 if(!el&&key.length>=24){
 const similar=targets.filter(n=>norm(n.textContent).includes(key));
 if(similar.length===1)el=similar[0]
 }
 if(!el&&key.length>=24){
 const hits=[...document.querySelectorAll('pre')].filter(n=>norm(n.textContent).includes(key));if(hits.length===1)el=hits[0]
 }
 if(!el)return false;
 const hit=[...el.querySelectorAll('pre,p,blockquote,.wrtn-markdown')].find(n=>norm(n.textContent).includes(key))||el;
 close();hit.scrollIntoView({block:'center',behavior:'instant'});
 hit.animate?.([{backgroundColor:'#9888ff66',outline:'2px solid #9988ff'},{backgroundColor:'transparent',outline:'2px solid transparent'}],{duration:2900});
 return true
}
async function walk(row){
 if(run){stop();draw('중지했어요');return}
 if(!valid())return;
 if(row&&locate(row))return;
 const p=scroller();
 if(!p){note('스크롤 영역을 찾지 못했어요. 채팅을 조금 움직여 주세요.');return}
 if(!row)change('diary');
 const token=run={},fast=$('fast').checked,limit=fast?1000:250,cache=new WeakMap();
 let total=0,stale=0,last='',dir=-1,msg='이동 한도에 도달했어요';
 for(const k of ['scan','remove','edit','rules'])$(k).disabled=true;
 auto.textContent='중지';$('go').textContent='중지';
 try{
 for(let i=0;i<=limit;i++){
 if(run!==token||!valid())return;
 if(!p.isConnected){msg='대화 화면이 변경됐어요';break}
 if(row){if(locate(row))return}else total+=collect(cache);
 const top=p.scrollTop,stamp=[top,p.scrollHeight,gid(p.querySelector(group))].join('/');
 stale=stamp===last?stale+1:0;last=stamp;
 if(stale>=7){
 if(row&&dir===-1){dir=1;stale=0;last=''}
 else{msg=row?'원문을 찾지 못했어요':'더 불러온 대화가 없어요';break}
 }
 note((row?'원문 찾는 중':'신규 '+total+'건')+' · '+i+'회 이동 · 닫으면 중지');
 if(i===limit)break;
 p.scrollTop=top+dir*Math.max(100,p.clientHeight*.78);
 await new Promise(r=>setTimeout(r,stale?900:fast?200:550))
 }
 }catch{msg='탐색 중 오류가 발생했어요'}
 finally{if(run===token){stop();draw(msg+(row?'':' · 신규 '+total+'건'))}}
}
auto.onclick=()=>walk(null);$('go').onclick=()=>walk(current);
sync();setInterval(sync,500)
})();
