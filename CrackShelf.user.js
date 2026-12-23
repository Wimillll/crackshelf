// ==UserScript==
// @name         크랙 서재 · 일기장과 책갈피
// @namespace    local.crack.shelf
// @version      0.3.0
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
root.innerHTML='<style>:host{all:initial;position:fixed;right:18px;top:37%;z-index:2147483000;font:14px/1.6 system-ui;color:#282533}button,input{font:inherit;border:1px solid #dfdbe2;border-radius:10px;background:white;padding:6px 11px;color:inherit}button{cursor:pointer}button:hover{background:#eee8f5}#open,.on{background:#44345c;color:white}#open:hover,.on:hover{background:#634e80}#open,section{box-shadow:0 8px 35px #28163525}section{position:fixed;right:12px;top:8vh;width:min(780px,94vw);max-height:84vh;background:#faf8f5;border:1px solid #ddd4cd;border-radius:17px;overflow:auto;overscroll-behavior:contain}header{position:sticky;top:0;background:#faf8f5;padding:16px;border-bottom:1px solid #ddd4cd}nav{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:8px}b{font-size:19px;margin-right:auto}input{flex:1;min-width:90px}article{padding:16px;margin:14px;background:white;border-radius:12px}pre{font:13px/1.65 Consolas,monospace;white-space:pre;overflow:auto}small{color:#655778}main:empty:after{display:block;content:"표시할 기록이 없어요.";padding:24px}</style><button id="open">📚 서재</button><section hidden><header><nav><b title="드래그해서 창 이동" style="touch-action:none;user-select:none;cursor:move">⠿ 나의 서재</b><button id="scan">현재 수집</button><label><input type="checkbox" id="fast" style="min-width:0"> 빠르게</label><button id="auto">이전 대화 수집</button><button id="save">선택문 책갈피</button><button id="close">닫기</button></nav><nav><button id="diary">일기장</button><button id="mark">책갈피</button><input placeholder="이 방에서 검색"></nav><small></small></header><main></main></section>';
const $=s=>root.querySelector(s), panel=$('section'), note=$('small'), q=$('input');
let id,tab='diary',clip=null;
const key=()=> 'shelf:'+id, read=()=>GM_getValue(key(),[]);
const group='[data-message-group-id],[data-message-id]';
function sync(){
 if(id!==room()){
 stopRun();id=room();clip=null;panel.hidden=true;q.value='';$('main').replaceChildren();note.textContent='';
 }
 host.hidden=!id;host.style.display=id?'block':'none';$('#open').hidden=!panel.hidden;place();
}

function capture(){
 const sel=getSelection();
 if(!sel?.toString().trim())return null;
 const el=sel.anchorNode?.parentElement?.closest(group);
 if(!el||!el.contains(sel.focusNode))return null;
 return {text:sel.toString(),gid:el.dataset.messageGroupId||el.dataset.messageId};
}
host.addEventListener('pointerdown',()=>{if(panel.hidden)clip=capture();else clip=capture()||clip},true);
function draw(msg=''){
 if(!id||id!==room())return sync();
 const rows=read().filter(r=>r.type===tab&&r.text.toLowerCase().includes(q.value.toLowerCase()));
 if(tab==='diary')rows.sort((a,b)=>a.time-b.time);
 $('#diary').className=tab==='diary'?'on':'';$('#mark').className=tab==='mark'?'on':'';
 note.textContent=msg+' · '+rows.length+'건 · 이 방에서 저장한 기록만 표시';
 const main=$('main');main.replaceChildren();
 for(const row of rows){
 const a=document.createElement('article'), bar=document.createElement('nav'),pre=document.createElement('pre');
 pre.textContent=row.text;if(tab==='mark')pre.style.whiteSpace='pre-wrap';
 bar.textContent=row.label;
 function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if(room()===id)fn();else sync()};bar.append(b)}
 button('원문',()=>{
 const e=[...document.querySelectorAll(group)].find(n=>row.gid&&(n.dataset.messageGroupId===row.gid||n.dataset.messageId===row.gid));
 if(!e){note.textContent='원문이 로드되지 않았어요. 이전 대화를 불러와 주세요.';panel.scrollTop=0;return}
 stopRun();panel.hidden=true;sync();e.scrollIntoView({block:'center'});
 });
 button('서재에서 빼기',()=>{if(confirm('서재에 저장한 사본만 지울까요?')){const left=read().filter(r=>r.uid!==row.uid);if(left.length)GM_setValue(key(),left);else GM_deleteValue(key());draw('제거 완료')}});
 a.append(bar,pre);main.append(a);
 }
}
function add(rows,type,text,gid,label,time){
 if(rows.some(r=>r.type===type&&r.gid===gid&&r.text===text))return;
 rows.push({type,text,gid,label,time,uid:crypto.randomUUID()});
}
function scan(quiet=false){
 if(!id||room()!==id)return sync();
 let rows,before=0;
 const nodes=[...document.querySelectorAll('pre,code,[data-message-group-id] [class*="whitespace-pre"]')].filter(e=>!e.parentElement.closest('pre,code')&&!e.querySelector('pre')&&!e.closest('textarea,[contenteditable=true]'));
 let found=0;
 for(const n of nodes){
 const text=(n.querySelector('code')||n).textContent, head=text.slice(0,650);
 const cache=quiet===true?run?.seen:null;
 const gid=n.closest(group)?.dataset;
 const sig=(gid?.messageGroupId||gid?.messageId||'')+'|'+text;
 if(cache?.get(n)===sig)continue;
 cache?.set(n,sig);
 const date=head.match(/\bDate\s*:\s*([A-Za-z]{3,9}\s+\d{1,2},?\s+\d{4})/i);
 if(!date||!/\b(LOG|DIARY|JOURNAL)\b/i.test(head)||!/\b(TOP\s+SECRET|PIGEON|SERGEI)\b/i.test(head)||!/\b(Weather|Mood)\s*:/i.test(head))continue;
 if(!rows){rows=read();before=rows.length}
 const g=gid;
 found++;add(rows,'diary',text,g?.messageGroupId||g?.messageId,date[1],Date.parse(date[1])||0);
 }
 if(!rows)rows=[];
 if(rows.length>before)GM_setValue(key(),rows);
 if(quiet===true)return rows.length-before;
 tab='diary';q.value='';draw('화면 블록 '+nodes.length+'개 · 일기 감지 '+found+'개 · 신규 '+(rows.length-before)+'개');
}
const opener=$('#open'), auto=$('#auto');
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
 if(drag&&skip){panelPos=null;GM_deleteValue('shelf-panel')}
 if(drag&&skip)GM_setValue('shelf-position',position);
 drag=null;
};
const grip=$('b');
let panelPos=GM_getValue('shelf-panel',null),moving=null;
function locate(){
 if(panel.hidden)return;
 const x=panelPos?.x??position?.x??(innerWidth-panel.offsetWidth-12);
 const y=panelPos?.y??position?.y??innerHeight*.08;
 Object.assign(panel.style,{right:'auto',left:Math.max(4,Math.min(x,innerWidth-panel.offsetWidth-6))+'px',
 top:Math.max(4,Math.min(y,innerHeight-Math.ceil(innerHeight*.84)-8))+'px'});
}
grip.onpointerdown=e=>{
 if(e.button!==0)return;
 const r=panel.getBoundingClientRect();
 moving=[e.clientX-r.left,e.clientY-r.top];grip.setPointerCapture(e.pointerId);
};
grip.onpointermove=e=>{
 if(!moving)return;
 panelPos={x:e.clientX-moving[0],y:e.clientY-moving[1]};locate();
};
grip.onpointerup=grip.onpointercancel=()=>{
 if(moving&&panelPos)GM_setValue('shelf-panel',panelPos);
 moving=null;
};
window.addEventListener('resize',locate);
let run=null;
function stopRun(){
 run=null;auto.textContent='이전 대화 수집';
}
function scroller(){
 const first=[...document.querySelectorAll(group+',.wrtn-markdown')].find(e=>e.getClientRects().length);
 if(!first)return null;
 for(let p=first.parentElement;p;p=p.parentElement){
 if(p.scrollHeight>p.clientHeight+2&&/scroll|auto|overlay/.test(getComputedStyle(p).overflowY))return p;
 }
 const d=document.scrollingElement;
 return d.scrollHeight>d.clientHeight?d:null;
}
auto.onclick=async()=>{
 if(run){stopRun();draw('중지 · 수집된 일기는 유지됩니다');return}
 if(!id||room()!==id)return sync();
 tab='diary';q.value='';panel.scrollTop=0;
 const p=scroller();
 if(!p){scan();note.textContent+=' · 스크롤 영역을 찾지 못했어요. 직접 위로 올린 뒤 현재 수집을 눌러 주세요';return}
 const fast=$('#fast').checked,limit=fast?1000:250;
 const token=run={seen:new WeakMap()};auto.textContent='수집 중지';
 let count=0,idle=0,last='',reason='한 번에 ' + limit + '회까지 이동합니다. 이어서 수집할 수 있어요';
 try{
 for(let i=0;i<=limit;i++){
 if(run!==token||room()!==id)return;
 if(!p.isConnected){reason='채팅 화면이 바뀌어 멈췄어요';break}
 count+=scan(true);
 const top=p.scrollTop,first=p.querySelector(group);
 const stamp=[Math.round(top),p.scrollHeight,first?.dataset.messageGroupId,first?.dataset.messageId].join('/');
 idle=stamp===last?idle+1:0;last=stamp;
 if(idle>=7){reason='더 불러온 대화가 없어 멈췄어요';break}
 if(i===limit)break;
 note.textContent='이전 대화로 이동 중 · '+i+'회 · 신규 '+count+'개 · 닫으면 중지';
 const reverse=getComputedStyle(p).flexDirection==='column-reverse';
 const min=reverse?p.clientHeight-p.scrollHeight:0;
 p.scrollTop=Math.max(min,top-Math.max(100,p.clientHeight*.78));
 await new Promise(resolve=>setTimeout(resolve,top<=min+2||idle?950:(fast?200:550)));
 }
 }catch(e){reason='수집 오류로 중지 · 저장 공간과 화면을 확인해 주세요'}
 finally{if(run===token){stopRun();if(id===room())draw(reason+' · 신규 '+count+'개')}}
};
$('#open').onclick=e=>{if(skip&&e.detail){skip=false;return}if(room()!==id)return sync();clip=capture()||clip;panel.hidden=false;sync();draw('현재 수집 또는 이전 대화 수집을 선택하세요');locate()};
$('#close').onclick=()=>{stopRun();panel.hidden=true;clip=null;sync()};
$('#scan').onclick=scan;
$('#save').onclick=()=>{
 if(!id||room()!==id)return sync();
 const c=capture()||clip;if(!c){note.textContent='채팅 메시지 하나에서 글을 드래그한 뒤 눌러 주세요.';return}
 const rows=read();add(rows,'mark',c.text,c.gid,new Date().toLocaleString('ko-KR'),Date.now());
 GM_setValue(key(),rows);clip=null;tab='mark';q.value='';draw('선택문 저장');
};
for(const t of ['mark','diary'])$('#'+t).onclick=()=>{tab=t;q.value='';draw('저장 목록')};
q.oninput=()=>draw('검색 결과');
setInterval(sync,500);sync();
})();
