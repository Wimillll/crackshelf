// ==UserScript==
// @name         크랙 서재 · 일기장과 책갈피
// @namespace    local.crack.shelf
// @version      0.9.3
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
root.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 20% 20%,var(--glow),transparent 56%),var(--bg);color:var(--ink);font:15px system-ui,sans-serif;min-height:100vh;padding:6vh 3vw;letter-spacing:-.025em}main,footer{max-width:970px;margin:auto}main{border-radius:26px;background:var(--paper);overflow:hidden;box-shadow:0 20px 70px #30305019,0 3px 12px #30305009}header,nav,footer,.line{display:flex;align-items:center;gap:12px}header{padding:21px 26px;border-bottom:1px solid var(--bg)}strong{font-size:19px}svg{height:20px;width:20px;stroke:currentColor;stroke-width:1.65;fill:none;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;padding:9px 12px;border-radius:12px}button:hover{background:var(--bg)}button[aria-pressed=true]{background:var(--paper);color:var(--accent);box-shadow:0 3px 14px #2727450d;font-weight:650}small,footer,time{color:var(--muted);font-size:13px}header small{margin-left:auto}#palette{display:flex;gap:11px}#palette button{width:22px;height:22px;border-radius:50%;padding:0;outline-offset:3px}#palette [aria-pressed=true]{outline:1.5px solid var(--accent)}section{display:grid;grid-template-columns:29% 1fr;min-height:540px}aside{background:color-mix(in srgb,var(--bg) 65%,var(--paper));padding:24px 16px}nav{gap:0;margin-bottom:24px}nav button{flex:1;font-size:14px}#list button{display:block;text-align:left;width:100%;margin:6px 0;padding:15px;line-height:1.8}time{display:block;font-weight:400;font-variant-numeric:tabular-nums}article{padding:38px 8%;min-width:0;display:flex;flex-direction:column}.line{justify-content:space-between}.banner{position:relative;overflow:hidden;padding:25px;border-radius:19px;background:linear-gradient(110deg,var(--bg),var(--glow));isolation:isolate}h1{font-size:clamp(20px,3vw,26px);margin:8px 0 0}.banner small{letter-spacing:.15em;font-size:11px;color:var(--ink)}#copy{white-space:pre-wrap;line-height:2;word-break:keep-all;overflow-wrap:anywhere;margin:27px 3px 36px}article .line:last-child{margin-top:auto;border-top:1px solid var(--bg);padding-top:14px}footer{padding:20px;justify-content:center;flex-wrap:wrap}#mark{color:var(--accent)}button:disabled{opacity:.3;cursor:default}#brand{color:var(--accent)}@media(max-width:680px){section{display:block}body{padding:12px}header{flex-wrap:wrap;padding:16px;gap:8px}aside{padding:10px}nav{margin:0}#list{display:flex;overflow:auto}#list button{flex:none;width:auto;font-size:13px;padding:10px}article{padding:18px}header small{font-size:11px}}\nbody{padding:0;overflow:hidden}\nmain{position:fixed;display:flex;flex-direction:column;max-width:none;container-type:inline-size;border-radius:21px}\nheader{padding:14px 20px;cursor:move;touch-action:none;user-select:none;flex-wrap:wrap;gap:10px}\nheader button{padding:6px}#palette{margin:0 9px}#palette button{height:19px;width:19px}\nsection{min-height:0;flex:1;grid-template-columns:clamp(205px,28%,280px) 1fr;grid-template-rows:minmax(0,1fr)}\naside,article{overflow:auto;min-height:0}\narticle{padding:16px 6% 12px}article>*{flex-shrink:0}\n.banner{padding:9px 17px 10px;border-radius:12px;background:linear-gradient(104deg,var(--bg),var(--glow))}\n.banner small{display:block;font:500 11px/15px system-ui;letter-spacing:.09em}\nh1{font:700 18px/24px system-ui;margin:2px 0 0;letter-spacing:-.04em}\n#copy{margin:22px 2px 28px;line-height:1.9}\nmain.fold section{grid-template-columns:1fr}main.fold aside{display:none}\nfooter{position:fixed;bottom:0;width:100%;max-width:none;padding:8px;font-size:12px;pointer-events:none;z-index:-1}\n.corner{position:absolute;width:20px;height:20px;touch-action:none;z-index:2}\n#se{right:2px;bottom:2px;background:repeating-linear-gradient(135deg,transparent 0 3px,var(--muted) 3px 4px);clip-path:polygon(100% 20%,20% 100%,100% 100%);opacity:.65}\n.max .corner{display:none}#zoom{margin-left:4px}\n@container (max-width:650px){section{display:flex;flex-direction:column}aside{flex:none;padding:6px 12px}nav{margin:0}#list{display:flex;overflow:auto}#list button{white-space:nowrap;padding:6px 10px;margin:3px 0;width:auto}article{flex:1;padding:10px 18px}header{padding:9px 12px;gap:5px}header strong{font-size:16px}#theme,#brand{display:none}#palette{margin-left:auto;gap:9px}#palette button{width:16px;height:16px}}\n@container(max-width:420px){header strong{font-size:14px}#palette{margin-right:0}button{padding:6px}#zoom{margin:0}}\n\n:host{all:initial;position:fixed;right:18px;top:37%;z-index:2147483000;color:var(--ink);font:15px system-ui,sans-serif;letter-spacing:-.025em}\n[hidden]{display:none!important}main{border:1px solid var(--bg);margin:0}header{padding:9px 18px}button:focus-visible{outline:2px solid var(--accent)}\n.tools{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:7px 15px;font-size:13px;border-top:1px solid var(--bg)}\n.tools button,#whole{background:var(--bg);padding:7px 10px;color:var(--accent);font-size:13px}\n#whole{margin-top:12px;align-self:start}\n#q,select{font:inherit;background:var(--bg);border:0;border-radius:10px;color:inherit;padding:8px;min-width:0}\n#q{flex:1;min-width:100px}select{width:100%;margin-bottom:8px}#note{padding:0 18px 6px;overflow-wrap:anywhere}\n#open,#pin{background:var(--paper);color:var(--accent);border:1px solid var(--glow);box-shadow:0 4px 16px #34326225}\n#open{background:linear-gradient(110deg,var(--paper),var(--glow));font-weight:700;padding:10px 18px;border-radius:24px}\n#pin{position:fixed;padding:6px}#pin:hover{background:var(--bg)}\n#list button,h1{overflow-wrap:anywhere}#list button{line-height:1.55}#list time{margin-bottom:4px}#copy{overflow-wrap:anywhere;tab-size:4}\narticle,aside{overscroll-behavior:contain}article .line:last-child{flex-wrap:wrap}nav{margin-bottom:10px}\n@container(max-width:650px){aside{max-height:30%;overflow:auto}nav{margin:0}#list button{max-width:200px;overflow:hidden;text-overflow:ellipsis}select{margin:3px 0;padding:4px}.tools{padding:4px 8px;gap:3px}.tools button{padding:5px}header{padding:6px}#theme,#brand{display:none}header strong{font-size:13px}#palette{gap:7px}#palette button{height:14px;width:14px}}\n#open{border-radius:50%;width:37px;height:37px;padding:0;background:var(--paper);opacity:.88}#open:hover{opacity:1}\n#open.working:after{content:\"\";position:absolute;inset:-2px;border:2px solid var(--glow);border-top-color:var(--accent);border-radius:50%;animation:spin 1s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n#history,#cancel{background:var(--accent);color:var(--paper)}\n#list button{overflow-wrap:anywhere;white-space:normal}#list time{font-weight:650;color:var(--accent)}\n#copy{white-space:pre-wrap}#note{font-size:12px}\n#open{display:grid;place-items:center;line-height:0;width:38px;height:38px}#open svg{display:block;width:20px;height:20px;margin:0}\nheader strong{margin-right:auto}article{padding:14px clamp(10px,3%,32px);align-items:center}\narticle>*{width:100%;max-width:860px;min-width:0}#copy{margin:12px auto;padding:clamp(12px,3%,24px);background:color-mix(in srgb,var(--bg) 43%,var(--paper));border-radius:13px;overflow-wrap:anywhere;word-break:normal;line-height:1.85}#whole{align-self:center}\n#more,#apply6{color:var(--paper);background:var(--accent)}\n#prefs{position:absolute;inset:0 0 0 auto;width:min(100%,475px);overflow:auto;background:var(--paper);padding:20px;box-shadow:-10px 0 38px #2e314024;z-index:4;font-size:14px;overscroll-behavior:contain}\n#prefs h3{font-size:15px;margin:20px 0 6px}#prefs p{color:var(--muted);line-height:1.6}\n#prefs button{font-size:13px;padding:7px 10px}#prefs #palette button{padding:0}\n#ruleList .line{gap:4px;padding:8px 0;border-bottom:1px solid var(--bg)}#ruleList span{flex:1;overflow-wrap:anywhere}\n#form{background:var(--bg);padding:14px;border-radius:14px;margin:14px 0}\n#form input{display:block;width:100%;color:inherit;background:var(--paper);font:inherit;border:none;border-radius:8px;padding:9px;margin:5px 0 10px}\n#form small{display:block;margin:8px 0}#feedback{font-size:13px;color:var(--accent);margin-top:8px;overflow-wrap:anywhere}\n#debug{white-space:pre-line;line-height:1.7;padding:12px}summary{cursor:pointer}\n#prefs #theme{display:block;margin:0}#prefs #palette{margin:6px}\n#more{margin-left:auto;background:var(--bg);color:var(--accent);font-weight:700}#prefs details{margin:16px 0;padding:12px;border-radius:12px;background:var(--bg)}#prefs summary{font-weight:600}#prefs #methods button,#trashList button{background:var(--paper);color:var(--accent)}\n#trashList span{flex:1;overflow-wrap:anywhere}#trashList .line{padding:10px 0;font-size:13px}aside .tools{padding:4px 0;gap:1px}aside .tools button{padding:5px 6px}#selection{display:flex;flex-wrap:wrap}#list input{margin:0 6px 0 0;pointer-events:none;accent-color:var(--accent)}\n#copy.cards,#copy.book{white-space:normal}#copy.cards{display:grid;grid-template-columns:minmax(0,1fr);gap:13px;padding:12px}\n#copy p,#copy h4,#copy pre{margin:0;white-space:pre-wrap;min-width:0}\n#copy.cards p,#copy.cards h4,#copy pre{background:var(--paper);padding:12px 16px;border-radius:12px;border:1px solid var(--glow)}\n#copy.book p,#copy.book h4{margin-bottom:1em}#copy em{color:var(--muted);font-style:normal}#copy strong{font-size:1em}\n#copy code,#copy pre{font-family:Consolas,'Liberation Mono',monospace;letter-spacing:normal;font-variant-ligatures:none;tab-size:4}\n#copy code{padding:1px 4px;background:var(--bg);border-radius:5px;white-space:pre-wrap}\n#copy pre{white-space:pre;overflow:auto;line-height:1.55;font-size:.94em}#copy pre.soft{white-space:pre-wrap;overflow-wrap:anywhere}#copy.raw{font-family:monospace;letter-spacing:normal;white-space:pre-wrap}\n/* Reading preferences and touch-size layouts */\narticle.book-reader>*{max-width:740px}\n#copy{--reading-font:system-ui,sans-serif;--reading-leading:1.85;--reading-gap:1.1em;--reading-padding:20px;font-family:var(--reading-font);line-height:var(--reading-leading);letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere}\n#copy.book{background:color-mix(in srgb,var(--paper) 94%,var(--bg));padding:var(--reading-padding);border-radius:10px;border:1px solid color-mix(in srgb,var(--glow) 45%,var(--paper));box-shadow:0 2px 9px #15172c06}\n#copy.book p,#copy.book h4{margin:0 0 var(--reading-gap);white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all}\n#copy.book p:last-child,#copy.book h4:last-child{margin-bottom:0}\n#copy.book h4{font-weight:650;font-size:1em;letter-spacing:.015em;color:var(--accent)}\n#copy.book pre{background:color-mix(in srgb,var(--paper) 70%,var(--bg));margin:0 0 var(--reading-gap);padding:10px 12px;border:0;border-left:2px solid var(--glow);border-radius:6px;max-width:100%;font-size:.84em;white-space:pre;overflow:auto}\n#copy.book .reading-divider{border:0;border-top:1px solid var(--glow);margin:1.2em 0}\n#copy .translation{display:block;margin-top:.22em;font-size:.93em;color:var(--muted);line-height:inherit}\n#copy.book .log-heading{margin:1.3em 0 .7em;color:var(--accent);font-weight:650}\n#copy.raw{font-family:Consolas,'Liberation Mono',monospace;white-space:pre-wrap;word-break:normal}\n#copy.cards{padding:calc(var(--reading-padding) * .6);gap:calc(var(--reading-gap) * .65)}\n#copy.cards pre{word-break:normal}\n#readingSettings label{display:block;font-size:13px;color:var(--muted);margin:10px 0 3px}\n#readingSettings select{font-size:14px;padding:9px;margin:0}\n#readingSettings .tools{padding:8px 0 0;border:0}\n#trashList .line{flex-wrap:wrap;gap:6px}\n#trashList .line span{flex:1 0 100%}\n#trashList .danger,#emptyTrash{color:#a74545;background:color-mix(in srgb,#d48c8c 16%,var(--paper))}\n#emptyTrash:disabled{opacity:.45}\n#trashTools{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}\n#clearExcluded{background:var(--paper);color:var(--accent)}\n#focus,#foldLabel{display:none}\n#list .entry-preview{display:block;font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis}\n#list .mobile-date{display:none}\n#sizeLabel{display:none}\n#touchPins{position:fixed;inset:0;pointer-events:none}\n.touch-pin{position:fixed;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid var(--glow);border-radius:12px;background:var(--paper);color:var(--accent);box-shadow:0 2px 8px #2a28471a;pointer-events:auto;touch-action:manipulation;opacity:.93}\n.touch-pin svg{display:block;width:19px;height:19px;margin:0}\nmain.mobile{border-radius:20px 20px 14px 14px;box-shadow:0 -8px 40px #20203724,0 3px 12px #20203716}\nmain.mobile .corner,main.mobile #reset,main.mobile #brand{display:none}\nmain.mobile header{cursor:default;touch-action:auto;padding:6px 9px;gap:5px;flex-wrap:nowrap;min-height:48px}\nmain.mobile header strong{font-size:16px;white-space:nowrap}\nmain.mobile header button{min-width:40px;min-height:40px;padding:6px}\nmain.mobile #fold{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--accent);white-space:nowrap}\nmain.mobile #foldLabel{display:inline}\nmain.mobile #zoom{display:flex;align-items:center;justify-content:center;gap:4px;font-size:12px;white-space:nowrap;background:var(--bg);margin:0;padding:6px 8px}\nmain.mobile #sizeLabel{display:inline}\nmain.mobile>.tools{padding:5px 9px;gap:5px}\nmain.mobile>.tools button{min-height:36px;font-size:12px;padding:6px 9px}\nmain.mobile #q{font-size:16px;min-width:72px;flex-basis:85px;padding:7px 8px}\nmain.mobile #note{padding:2px 12px 5px;font-size:11px;line-height:1.35;max-height:3em;overflow:hidden}\nmain.mobile section{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}\nmain.mobile aside{flex:none;display:flex;flex-direction:column;max-height:40%;padding:4px 9px 6px;gap:3px;overflow:auto}\nmain.mobile nav{margin:0;gap:3px}\nmain.mobile nav button{min-height:34px;padding:5px}\nmain.mobile aside .tools{padding:0;min-height:25px;flex-wrap:wrap;border:0}\nmain.mobile aside .tools button{font-size:12px;padding:4px 8px}\nmain.mobile #list{display:flex;overflow-x:auto;overflow-y:hidden;flex-shrink:0;gap:6px;padding:3px 0 5px;scrollbar-width:thin;overscroll-behavior-inline:contain}\nmain.mobile #list button{display:flex;flex-direction:column;justify-content:center;min-width:84px;max-width:144px;min-height:54px;padding:6px 10px;margin:0;line-height:1.25;border:1px solid transparent;flex:none;gap:2px;text-align:left}\nmain.mobile #list button[aria-pressed=true]{border-color:var(--glow);box-shadow:none}\nmain.mobile #list button.dated time,main.mobile #list button.dated .entry-preview{display:none}\nmain.mobile #list .mobile-date{display:flex;flex-direction:column;gap:2px}\nmain.mobile #list .mobile-date strong{font-size:17px;line-height:1.25;color:var(--accent);font-variant-numeric:tabular-nums}\nmain.mobile #list .mobile-date small{font-size:10px}\nmain.mobile #list button:not(.dated) time{font-size:12px;margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\nmain.mobile #list button:not(.dated) .entry-preview{font-size:11px;max-width:100%;white-space:nowrap}\nmain.mobile #list input{align-self:start}\nmain.mobile article{flex:1;overflow:auto;min-height:0;padding:7px 10px 12px;align-items:stretch}\nmain.mobile article>*{max-width:none}\nmain.mobile article>.line:first-child{gap:3px;flex-wrap:nowrap}\nmain.mobile article>.line:first-child>div{display:flex;align-items:center;gap:2px}\nmain.mobile article>.line:first-child button{min-height:36px;padding:5px 7px}\nmain.mobile .banner{padding:10px 12px;border-radius:10px}\nmain.mobile .banner h1{font-size:17px;line-height:1.4}\nmain.mobile .banner small{font-size:10px}\nmain.mobile #copy{margin:9px 0 17px;padding:var(--mobile-reading-padding,var(--reading-padding));border-radius:8px;max-width:100%;overflow-wrap:anywhere}\nmain.mobile #copy.cards{padding:4px;background:transparent}\nmain.mobile #copy.cards p,main.mobile #copy.cards h4{padding:10px 12px}\nmain.mobile #copy.cards pre{padding:9px;font-size:.85em}\nmain.mobile #copy.book pre{padding:8px 9px;font-size:.8em}\nmain.mobile #whole{font-size:12px;margin-top:7px}\nmain.mobile #focus{display:inline-block;color:var(--accent);font-size:12px}\nmain.mobile #prefs{padding:14px;max-width:100%}\nmain.mobile #prefs button{min-height:36px}\nmain.mobile #form input,main.mobile #prefs select{font-size:16px}\nmain.mobile.fold aside{display:none}\n\nmain.mobile.fold article{padding-top:5px}\nmain.mobile.fold #focus{display:none}\nmain.mobile.max{border-radius:13px}\n@media(pointer:coarse){#open{width:44px;height:44px}}\nmain.mobile.fold.collecting>.tools:first-of-type{display:flex}\nmain.mobile.fold.collecting #note{display:block}\n#open{position:relative;z-index:3}\n#touchPins{z-index:1}\nmain{z-index:4}\nmain.mobile #list button:not(.dated) .entry-preview:empty{display:none}\n@media(max-width:360px){main.mobile header strong{font-size:14px}main.mobile #fold{font-size:11px;gap:2px}main.mobile #zoom{font-size:11px;gap:3px}main.mobile #fold svg,main.mobile #zoom svg{width:17px;height:17px}}\n/* Thumb-accessible reading controls and vertical sheet dragging. */\n#dragGrip{display:none}\n#bottomFold,.short-label{display:none}\n#bottomTools{flex-shrink:0}\n#readerToggle[aria-expanded=true],#bottomFold[aria-expanded=false]{background:var(--accent);color:var(--paper)}\n#readerPanel{flex-shrink:0;max-height:40%;overflow:auto;overscroll-behavior:contain;background:var(--paper);border-top:1px solid var(--glow);padding:8px 14px;min-height:0}\n#readerPanel .read-head{display:flex;align-items:center;gap:8px;margin-bottom:6px;justify-content:space-between}\n#readerPanel .read-head strong{font-size:14px;white-space:nowrap}\n#readerPanel .read-head button,#readerPanel #resetReading{padding:6px 9px;background:var(--bg);color:var(--accent);font-size:12px;border-radius:8px}\n#readerPanel .read-size{display:flex;align-items:center;gap:4px;margin-left:auto}\n#quickFontSize{font-size:11px;font-variant-numeric:tabular-nums;min-width:29px;text-align:center}\n#readingSettings{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px 10px;align-items:end}\n#readingSettings .read-field{min-width:0}\n#readingSettings label{margin:0 0 3px;font-size:11px}\n#readingSettings select{width:100%;padding:5px 6px;min-height:30px;font-size:13px}\n#readingSettings .read-extra{display:flex;align-items:center;justify-content:space-between;gap:5px}\n#readingSettings .read-extra label{display:flex;align-items:center;gap:3px;margin:0}\n#copy.cards p,#copy.cards h4{padding:calc(var(--reading-padding) * .58) calc(var(--reading-padding) * .8)}\n#copy pre{line-height:var(--reading-leading)}\nmain.mobile:not(.max) header{touch-action:none;cursor:grab}\nmain.mobile:not(.max) #dragGrip{display:inline-block;font-size:17px;margin-right:5px;color:var(--muted);vertical-align:middle;letter-spacing:0}\nmain.mobile #dragTitle{min-width:0;flex:1}\nmain.mobile #fold,main.mobile #focus{display:none}\nmain.mobile #readerPanel{max-height:42%;padding:7px 9px}\nmain.mobile #readingSettings{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 8px}\nmain.mobile #readingSettings select{font-size:16px;min-height:34px;padding:4px 5px}\nmain.mobile #readingSettings .read-extra{flex-wrap:wrap}\nmain.mobile #bottomTools{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;padding:5px 7px}\nmain.mobile #bottomTools button{min-height:40px;padding:6px 7px;font-size:12px;white-space:nowrap}\nmain.mobile #bottomFold{display:flex;align-items:center;gap:3px}\nmain.mobile #bottomFold svg{width:15px;height:15px;margin:0}\nmain.mobile #bottomTools #more{margin-left:0}\nmain.mobile #bottomTools .wide-label{display:none}\nmain.mobile #bottomTools .short-label{display:inline}\nmain.mobile #bottomTools #actions{flex-basis:100%;display:flex;justify-content:flex-end;gap:4px}\nmain.mobile #copy.cards{padding:calc(var(--mobile-reading-padding) * .4)}\nmain.mobile #copy.cards p,main.mobile #copy.cards h4{padding:calc(var(--mobile-reading-padding) * .6 + 4px) calc(var(--mobile-reading-padding) + 2px)}\nmain.mobile #copy.book pre{padding:calc(var(--mobile-reading-padding) * .5 + 3px)}\nmain.mobile #prefs #palette button{min-height:22px;width:22px;height:22px}\n@media(max-width:350px){main.mobile #bottomTools button{font-size:11px;padding:5px 6px}main.mobile #bottomFold svg{display:none}}\n\nmain:not(.mobile) #resetMobilePos{display:none}\n#shelfRelease{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;margin-top:20px;padding-top:14px;border-top:1px solid var(--glow)}\n#shelfRelease small{font-size:12px;white-space:nowrap}\n#shelfRelease a{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 12px;border-radius:12px;background:var(--bg);color:var(--accent);text-decoration:none;white-space:nowrap;font-size:13px;font-weight:600}\n#shelfRelease a:hover{background:var(--glow)}\n#shelfRelease a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\nmain.mobile #bottomFold{flex:none;align-self:stretch;justify-content:center;border-radius:0;min-height:34px;border-block:1px solid var(--glow);font-size:12px}\nmain.mobile:not(.max) header{min-height:56px;padding-block:0}\nmain.mobile:not(.max) #dragTitle{display:flex;align-items:center;min-height:52px;align-self:stretch;user-select:none}\nmain.mobile:not(.max) #dragGrip{font-size:22px}\narticle,main.mobile article>*{min-width:0;max-width:100%;overflow-wrap:anywhere}\n#copy.book,#copy.cards{min-width:0;max-width:100%}\n#copy.book pre,#copy.book code,#copy.cards pre.soft{white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;max-width:100%;font:inherit;letter-spacing:inherit}\n#copy.cards p,#copy.cards pre.soft{line-height:max(1.55em,var(--reading-leading) * 1em);color:inherit}\n#copy.cards pre.soft{border-left:3px solid var(--glow)}\nmain.mobile #copy.cards pre.soft{font-size:1em;padding:12px 14px}\n#copy.cards em{color:inherit;font-style:italic}\n\n#shelfRelease [hidden],#quote93[hidden]{display:none!important}\n#rules.available93::after{content:'';display:inline-block;background:var(--accent);width:7px;height:7px;border-radius:50%;margin-left:4px}\n#quote93{position:fixed;z-index:2147483647;pointer-events:auto;background:var(--accent);color:var(--paper);border-radius:20px;font-size:14px;padding:10px 16px;box-shadow:0 2px 10px #14133830;touch-action:manipulation}\n#bottomTools{display:flex;justify-content:space-between}\n#copy.cards{display:block;background:var(--bg)}\n#copy.cards .journal93{border:1px solid var(--glow);border-radius:14px;padding:var(--reading-padding);background:var(--paper);overflow-wrap:anywhere}\nmain.mobile #copy.cards .journal93{padding:calc(var(--mobile-reading-padding) + 5px)}\n#copy.cards .journal93 .journalHead{border-bottom:1px dashed var(--accent);padding-bottom:.7em;margin-bottom:1em;display:flex;flex-wrap:wrap;gap:.45em;align-items:center}\n.journalHead strong{color:var(--accent);flex-basis:100%}\n.journalHead span{border-radius:8px;padding:3px 9px;background:var(--bg);font-size:.89em;white-space:pre-wrap}\n#copy.cards .journal93 :is(p,h4,pre){border:0;border-radius:0;background:none;padding:0;margin:0 0 var(--reading-gap);font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}\n#copy.cards .journal93 h4{font-weight:650;color:var(--accent)}\n#copy.cards .journal93 .special93{background:var(--bg);border-radius:8px;padding:.7em}\n#copy.cards .journal93 hr{border:none;border-top:1px dashed var(--glow)}\n</style>\n<main hidden><header><button id=\"fold\" title=\"목록 접기 또는 펼치기\" aria-label=\"목록 접기 또는 펼치기\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 4H21V20H3ZM9 4V20\"/></svg><span id=\"foldLabel\">목록 접기</span></button><svg id=brand viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21\"/></svg><strong id=\"dragTitle\"><span id=\"dragGrip\" aria-hidden=\"true\">⠿</span>나의 서재</strong><button id=\"zoom\" title=\"최대화 또는 복원\" aria-label=\"최대화 또는 복원\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14\"/></svg><span id=\"sizeLabel\">기본</span></button><button id=\"reset\" title=\"기본 크기와 위치\" aria-label=\"기본 크기와 위치\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 4V10H10M4 10A8 8 0 1 1 5 17\"/></svg></button><button id=\"close\" title=\"닫기\">✕</button></header><div class=\"tools\"><input id=\"q\" placeholder=\"이 방에서 검색\"><button id=\"history\">수집하기</button><button hidden id=\"cancel\">중지</button><button id=\"rules\" title=\"서재 설정\" aria-label=\"서재 설정\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4m4 0h10M3 17h10m4 0h4\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/><circle cx=\"15\" cy=\"17\" r=\"2\"/></svg> 설정</button></div>\n\n<div hidden id=\"prefs\">\n<div class=\"line\"><strong>서재 설정</strong><button id=\"back\">닫기</button></div>\n<h3>색상 테마</h3><div class=\"line\"><div id=palette></div><small id=theme></small></div>\n<h3>읽기와 창</h3><div class=\"tools\"><button id=\"openReaderPrefs\">읽기 설정 열기</button><button id=\"resetMobilePos\">창 위치 초기화</button></div><details><summary id=\"trashCount\">이 방의 휴지통</summary><p>휴지통에 있는 일기는 다시 수집하지 않아요. 복원하면 서재로 돌아와요.</p><p>영구 삭제하면 서재 사본과 그 기록의 메모는 복원할 수 없어요. 크랙 원문은 그대로 남아요. 아래에서 재수집을 허용한 뒤 수집하기를 누르면 이 방에서 영구 삭제한 일기를 다시 가져올 수 있어요.</p><div id=\"trashTools\"><button id=\"emptyTrash\">휴지통 비우기</button><button id=\"clearExcluded\">영구 삭제한 일기 재수집 허용</button></div><div id=\"trashList\"></div></details>\n<details id=\"advanced\"><summary>고급 기능</summary><p>평소에는 서재의 수집하기를 사용하세요. 누락된 글이 있을 때 아래 방법을 쓸 수 있어요.</p><div class=\"tools\" id=\"methods\"><button id=\"allPages\">전체 재검사</button><button id=\"scan\">현재 화면만</button><button id=\"auto\">스크롤 수집</button><label><input type=\"checkbox\" id=\"fast\">빠르게</label></div><small>빠르게는 스크롤 수집에만 적용됩니다.</small><details><summary>최근 기록 수집 진단</summary><div id=\"debug\"></div></details></details>\n<h3>수집 규칙</h3>\n<p>모든 방에 적용돼요. 예를 들어 <b>/일기 오늘의 일기</b>를 입력하면 바로 다음 답변이 일기장에 수집돼요. 일기장 규칙이 켜져 있으면 일부 일기 양식도 자동 인식해요.</p>\n<div id=\"ruleList\"></div>\n<div id=\"form\">\n<label>수집함 이름<input id=\"name6\" placeholder=\"예) 외전\"></label>\n<label>단축키<input id=\"keys6\" placeholder=\"/외전, /IF\"></label>\n<small>여러 개는 쉼표로 구분하세요. 규칙을 삭제해도 저장한 글은 남아요.</small>\n<div><button id=\"apply6\">저장</button> <button id=\"new6\">새 규칙</button> <button id=\"restore6\">기본 단축키 복구</button></div>\n<div id=\"feedback\" role=\"status\"></div></div>\n<div id=\"shelfRelease\"><small>크랙 서재 v<span id=\"shelfVersion\">0.9.3</span></small><small id=\"versionStatus\" role=\"status\">업데이트 확인 중…</small><button id=\"retry93\" hidden>다시 확인</button><a hidden id=\"update93\" href=\"https://raw.githubusercontent.com/Wimillll/crackshelf/main/CrackShelf.user.js\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"업데이트하러 가기 (새 탭)\">업데이트하러 가기<span aria-hidden=\"true\">↗</span></a></div>\n</div>\n<small id=\"note\" role=\"status\"></small>\n<section><aside><nav><button id=d>일기장</button><button id=b>책갈피</button></nav><select id=\"folder\" aria-label=\"수집함\"></select><div class=\"tools\"><button id=\"batch\">편집</button><span hidden id=\"selection\"><button id=\"selectAll\">전체 선택</button><button id=\"bulk\"></button></span></div><div id=list></div></aside>\n<button id=\"bottomFold\" aria-label=\"목록 접기\" aria-expanded=\"true\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 4H21V20H3ZM9 4V20\"/></svg><span id=\"bottomFoldText\">목록 접기</span></button><article><div class=line><small id=who></small><div><button id=\"focus\">읽기 전용</button><button id=minus aria-label=\"글자 줄이기\">가−</button><button id=plus aria-label=\"글자 키우기\">가+</button><button id=mark aria-label=\"책갈피 전환\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button></div></div><div class=banner><small id=date></small><h1 id=title></h1></div><button id=\"whole\">답변 전체 보기</button><div id=copy></div><div class=line><button id=prev>‹　이전</button><small id=page></small><button id=next>다음　›</button></div></article></section><div id=\"readerPanel\" hidden><div class=\"read-head\"><strong>읽기 설정</strong><div class=\"read-size\"><button id=\"quickMinus\" aria-label=\"글자 줄이기\">가−</button><small id=\"quickFontSize\"></small><button id=\"quickPlus\" aria-label=\"글자 키우기\">가+</button></div><button id=\"closeReader\" aria-label=\"읽기 설정 닫기\">닫기</button></div><div id=\"readingSettings\"><div class=\"read-field\"><label for=\"reading\">본문 표시</label><select id=\"reading\" aria-label=\"본문 표시\"><option value=\"cards\">다이어리 모드</option><option value=\"book\">독서 모드</option><option value=\"raw\">원본 모드</option></select></div>\n<div class=\"read-field\"><label for=\"font8\">본문 글꼴</label><select id=\"font8\"><option value=\"sans\">고딕체</option><option value=\"serif\">명조체</option></select></div>\n<div class=\"read-field\"><label for=\"leading8\">줄 간격</label><select id=\"leading8\"><option value=\"tight\">좁게</option><option value=\"normal\">보통</option><option value=\"wide\">넓게</option></select></div>\n<div class=\"read-field\"><label for=\"gap8\">문단 간격</label><select id=\"gap8\"><option value=\"tight\">좁게</option><option value=\"normal\">보통</option><option value=\"wide\">넓게</option></select></div>\n<div class=\"read-field\"><label for=\"padding8\">본문 여백</label><select id=\"padding8\"><option value=\"tight\">좁게</option><option value=\"normal\">보통</option><option value=\"wide\">넓게</option></select></div>\n<div class=\"read-extra\"><button id=\"resetReading\">초기화</button></div>\n</div></div><div class=\"tools\" id=\"bottomTools\"><button id=\"readerToggle\" aria-expanded=\"false\" title=\"읽기 설정\" aria-label=\"읽기 설정\">읽기 설정</button><button id=\"go\" aria-label=\"채팅 원문으로 이동\">원문 이동</button><button id=\"remove\" class=\"danger\">삭제</button></div></main><button hidden id=\"quote93\">문장 책갈피</button><button id=\"open\" aria-label=\"서재 열기\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21\"/></svg></button><button id=\"pin\" hidden title=\"메시지 책갈피\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button><div id=\"touchPins\" hidden></div>";

if(typeof GM_info!=='undefined' && GM_info?.script?.version)root.getElementById('shelfVersion').textContent=GM_info.script.version;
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
const mobileView=()=>innerWidth<=640||!!window.matchMedia?.('(pointer: coarse)').matches;
let sheetSize=GM_getValue('sheet8','normal');
if(!['small','normal','full'].includes(sheetSize))sheetSize='normal';
let mobileFocus=false;
let mobilePosition9=GM_getValue('mobilePosition9',{});
if(!mobilePosition9||typeof mobilePosition9!=='object'||Array.isArray(mobilePosition9))mobilePosition9={};
function mobileBounds9(v,r){
 const lo=v.y+6,hi=Math.max(lo,v.y+v.h-6-r.h);
 return {lo,hi}
}
function mobilePlaced9(v,r,mode,pos=mobilePosition9){
 if(mode==='full')return r;
 const {lo,hi}=mobileBounds9(v,r),f=pos[mode];
 return {...r,y:Number.isFinite(f)?lo+(hi-lo)*Math.max(0,Math.min(1,f)):r.y}
}
function setMobileY9(v,r,mode,y){
 const {lo,hi}=mobileBounds9(v,r);
 mobilePosition9[mode]=hi>lo?Math.max(0,Math.min(1,(y-lo)/(hi-lo))):0
}
function viewport8(){
 const v=window.visualViewport;
 return {x:v?.offsetLeft||0,y:v?.offsetTop||0,w:v?.width||innerWidth,h:v?.height||innerHeight};
}
function composerTop8(v){
 const bottom=v.y+v.h;
 let top=bottom-Math.min(110,v.h*.21);
 // The composer may change with themes. Use a visible text input near the bottom.
 for(const e of document.querySelectorAll('textarea,[contenteditable="true"],[role="textbox"]')){
  if(!e.getClientRects().length||e.closest?.(group))continue;
  const r=e.getBoundingClientRect();
  if(r.width<60||r.height<12||r.bottom<=v.y+v.h*.58||r.top>=bottom)continue;
  top=Math.min(top,r.top-8);
 }
 return Math.max(v.y+Math.min(260,v.h*.70),top);
}
function focus8(on){
 mobileFocus=!!on;box.classList.toggle('fold',mobileFocus);
 $('foldLabel').textContent=mobileFocus?'목록':'목록 접기';
 $('fold').title=mobileFocus?'목록 보기':'목록 접기';
 $('fold').setAttribute('aria-label',$('fold').title);
 $('bottomFoldText').textContent=mobileFocus?'목록 펼치기':'목록 접기';
 $('bottomFold').setAttribute('aria-label',$('bottomFoldText').textContent);$('bottomFold').setAttribute('aria-expanded',String(!mobileFocus));
}
function mobileRect8(v,mode,composer){
 const small=mode==='small',max=mode==='full',margin=Math.min(8,v.w*.025);
 const bottom=max?v.y+v.h-6:Math.max(v.y+80,composer-4);
 const available=Math.max(80,bottom-v.y-8);
 const h=max?Math.max(80,v.h-12):Math.min(available,Math.max(small?245:330,available*(small ? .50 : .88)));
 return {x:v.x+margin,y:bottom-h,w:Math.max(80,v.w-margin*2),h};
}
try{rect=JSON.parse(GM_getValue('cs-rect-A'))||rect;box.classList.toggle('fold',GM_getValue('cs-fold-A')==='1')}catch{}
function save(){try{GM_setValue('cs-rect-A',JSON.stringify(rect));if(!mobileView())GM_setValue('cs-fold-A',box.classList.contains('fold')?'1':'0')}catch{}}
function fit(){
 const mobile=mobileView(),wasMobile=box.classList.contains('mobile');
 box.classList.toggle('mobile',mobile);
 if(mobile){
  if(!wasMobile)mobileFocus=false;
  const v=viewport8(),composer=box.hidden?v.y+v.h-Math.min(110,v.h*.21):composerTop8(v);
  const r=mobilePlaced9(v,mobileRect8(v,sheetSize,composer),sheetSize);
  Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
  box.classList.toggle('max',sheetSize==='full');focus8(mobileFocus);
  $('sizeLabel').textContent=({small:'작게',normal:'기본',full:'전체'})[sheetSize];
  $('zoom').title='창 크기 변경';$('zoom').setAttribute('aria-label','창 크기 변경 · 현재 '+$('sizeLabel').textContent);
  bar.style.cursor=sheetSize==='full'?'default':'move';return;
 }
 if(wasMobile)box.classList.toggle('fold',GM_getValue('cs-fold-A')==='1');
 const W=innerWidth-12,H=innerHeight-12;
 let r=full?{x:6,y:6,w:W,h:H}:{...rect};
 r.w=Math.min(W,Math.max(340,r.w));r.h=Math.min(H,Math.max(490,r.h));
 r.x=Math.max(6,Math.min(r.x,W+6-r.w));r.y=Math.max(6,Math.min(r.y,H+6-r.h));
 if(!full)rect=r;
 Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
 box.classList.toggle('max',full);$('zoom').title=full?'복원':'최대화';$('zoom').setAttribute('aria-label',$('zoom').title);bar.style.cursor=full?'default':'move';
}
function wire(el,k){
 el.onpointerdown=e=>{
 if(e.button!==0||e.target.closest('button'))return;
 if(mobileView()){
  if(k||sheetSize==='full')return;
  const mode=sheetSize,v=viewport8(),base=mobileRect8(v,mode,composerTop8(v)),start=mobilePlaced9(v,base,mode),y=e.clientY;
  el.setPointerCapture(e.pointerId);
  let moved=false;
  el.onpointermove=ev=>{
   if(Math.abs(ev.clientY-y)<5&&!moved)return;
   moved=true;setMobileY9(v,base,mode,start.y+ev.clientY-y);fit()
  };
  el.onlostpointercapture=()=>{el.onpointermove=null;if(moved)GM_setValue('mobilePosition9',mobilePosition9)};
  return
 }
 if(full)return;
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
wire(bar,'');$('zoom').onclick=()=>{
 if(mobileView()){sheetSize=({small:'normal',normal:'full',full:'small'})[sheetSize];GM_setValue('sheet8',sheetSize);}
 else full=!full;fit()
};bar.ondblclick=e=>{if(!mobileView()&&!e.target.closest('button'))$('zoom').click()};
$('fold').onclick=()=>{if(mobileView())focus8(!mobileFocus);else{box.classList.toggle('fold');save()}};
$('focus').onclick=()=>{if(mobileView())focus8(true)};
$('bottomFold').onclick=()=>{if(mobileView())focus8(!mobileFocus)};
$('resetMobilePos').onclick=()=>{mobilePosition9={};GM_setValue('mobilePosition9',mobilePosition9);$('prefs').hidden=true;fit()};
$('reset').onclick=()=>{full=false;rect=initial();box.classList.remove('fold');fit();save()};
addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);window.visualViewport?.addEventListener('scroll',()=>{if(mobileView()&&!box.hidden)fit()});fit();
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
 if(drag&&skip&&!mobileView()){rect.x=position.x;rect.y=position.y;full=false;fit();save()}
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
 GM_setValue(key(),rows);counts.delete(id);pinMarks8=null
}
function groups(){return [...document.querySelectorAll(group)].filter(e=>gid(e)&&!e.parentElement.closest(group))}
function dateName(r){
 const raw=r.full||r.text;
 const dt=dated(r.text+'\n'+raw);
 if(dt.label==='날짜 미상')return r.label||'날짜 미상';
 return dt.label+(dt.historical?'':' '+new Date(dt.time).toLocaleDateString('ko-KR',{weekday:'long'}))
}
const preview=r=>r.text.split('\n').map(x=>x.trim()).find(x=>x.length>9&&/[가-힣]{2}|[a-z]{3}/.test(x)&&!/TOP SECRET|^Date|^Weather|^Mood|^\[|유저정보|상태창/i.test(x))?.slice(0,44)||r.folder||'일기장';
const title=r=>r.title||(r.type==='diary'?dateName(r):null)||r.text.trim().split(/\n/).find(x=>/[가-힣a-zA-Z]{2}/.test(x))?.slice(0,28)||r.label;
const article=root.querySelector('article');
// Render stored text as DOM nodes. Never parse user content as HTML.
function node7(tag,txt){
 const el=document.createElement(tag);el.textContent=txt;return el
}
function inline7(el,s){
 let pos=0;
 for(const m of s.matchAll(/\x60([^\x60\n]+)\x60|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|~~([^~\n]+)~~/g)){
  el.append(s.slice(pos,m.index),node7(m[1]?'code':m[2]?'strong':m[3]?'em':'s',m[1]||m[2]||m[3]||m[4]));
  pos=m.index+m[0].length
 }
 el.append(s.slice(pos))
}
// Reading style is global to this browser. The stored diary and ASCII art are never rewritten.
const readDefaults8={font8:'sans',leading8:'normal',gap8:'normal',padding8:'normal'};
const readingValues8={
 font8:{sans:'system-ui,"Noto Sans KR",sans-serif',serif:'Georgia,"Noto Serif KR","Batang",serif'},
 leading8:{tight:'1.6',normal:'1.85',wide:'2.12'},
 gap8:{tight:'.65em',normal:'1.1em',wide:'1.6em'},
 padding8:{tight:'8px',normal:'20px',wide:'32px'}
};
function readPref8(k){const v=GM_getValue(k,readDefaults8[k]);return Object.hasOwn(readingValues8[k],v)?v:readDefaults8[k]}
// Keep the current paragraph visible when live preferences change.
function keepReadingPosition9(change,replace=false){
 const top=Number(article.scrollTop)||0,range=Math.max(0,(article.scrollHeight||0)-(article.clientHeight||0));
 const bounds=article.getBoundingClientRect?.();
 const target=!replace&&bounds&&[...$('copy').children].find(el=>el.getBoundingClientRect?.().bottom>bounds.top+2);
 const offset=target?.getBoundingClientRect?.().top;
 change();
 if(target?.isConnected!==false&&Number.isFinite(offset)&&target.getBoundingClientRect){
  article.scrollTop=top+target.getBoundingClientRect().top-offset
 }else if(range&&replace){
  article.scrollTop=top/range*Math.max(0,(article.scrollHeight||0)-(article.clientHeight||0))
 }
}
function refreshReading9(){
 if(current)keepReadingPosition9(()=>render7(current),true)
}
function showReader9(on){
 $('readerPanel').hidden=!on;$('readerToggle').setAttribute('aria-expanded',String(!!on));
 $('quickFontSize').textContent=size+'px'
}
$('readerToggle').onclick=()=>showReader9($('readerPanel').hidden);
$('closeReader').onclick=()=>showReader9(false);
$('openReaderPrefs').onclick=()=>{$('prefs').hidden=true;showReader9(true)};

function applyReading8(){
 const c=$('copy'),pad=readPref8('padding8');
 for(const [key,prop] of [['font8','font'],['leading8','leading'],['gap8','gap'],['padding8','padding']])c.style.setProperty('--reading-'+prop,readingValues8[key][readPref8(key)]);
 c.style.setProperty('--mobile-reading-padding',({tight:'5px',normal:'11px',wide:'19px'})[pad])
}
for(const k of Object.keys(readDefaults8)){
 $(k).value=readPref8(k);
 $(k).onchange=()=>{GM_setValue(k,$(k).value);keepReadingPosition9(applyReading8)}
}
$('resetReading').onclick=()=>{
 for(const [k,v] of Object.entries(readDefaults8)){GM_setValue(k,v);$(k).value=v}
 size=16;GM_setValue('font4',size);keepReadingPosition9(()=>{$('copy').style.fontSize=size+'px';applyReading8()});$('quickFontSize').textContent=size+'px'
};
function logKind8(line){
 const t=line.trim();
 if(!t)return 'blank';
 if(/^[=─━═_.~*\-]{5,}$/.test(t))return 'rule';
 // Preserve drawing rows, box frames, indentation, aligned tables and checkboxes.
 if(/[╔╗╚╝║╠╣╬┌┐└┘│┃├┤┼┏┓┗┛▁-▟]/u.test(t)||/^\|.*\|$/.test(t)||(/^[|/\\+_.<>@\-]{2,}/.test(t)&&!/^\.{2,}\s*[\p{L}]/u.test(t))||/^\s{2,}\S/.test(line)||/\S\s{3,}\S/.test(line)||/^\[[ xX]\]/.test(t))return 'art';
 if(/^\[[^\[\]]{2,100}\]$/.test(t)||/^(?:[★■◆▶]\s*)?(?:Date|Weather|Mood)\s*:/i.test(t))return 'heading';
 if(/^[-=─━_*\s]*[^\p{L}\p{N}]*$/u.test(t))return 'art';
 if(/^[★■◆▶]\s*[A-Z\d][A-Z\d\s&':(),!?./\-]{3,100}(?:\s*\([^)]*\))?$/.test(t))return 'heading';
 if(/^[0-9]+[.)]\s+.{3,95}$/.test(t)&&!/[.!?。]\s+\p{L}/u.test(t))return 'heading';
 // A single line of ordinary narrative can contain punctuation or emojis.
 const letters=(t.match(/\p{L}/gu)||[]).length;
 if(letters>=4&&letters>=t.length*.34&&(/[가-힣]{2}/.test(t)||/\p{L}{2,}\s+\p{L}{2,}/u.test(t)))return 'prose';
 return 'art';
}
function longLog8(t){
 if(/TOP\s+SECRET|PIGEON.S LOG|SERGEI.+LOG/i.test(t.slice(0,650)))return true;
 const kinds=t.split('\n').map(logKind8).filter(k=>k!=='blank');
 return kinds.length>=5&&kinds.filter(k=>k==='prose').length>=Math.max(4,kinds.length*.65)
}
function proseLine8(el,line){
 // Format only clear bilingual inline translations after complete English sentences.
 // Keep both original strings (including parentheses) and avoid guessing translations.
 const m=line.match(/^(.{8,}[.!?]["'”’]?)\s+(\([^\n]*[가-힣][^\n]*\))$/u);
 if(m&&/^[^가-힣]*[A-Za-z]/.test(m[1])&&!/[가-힣]/.test(m[1])&&/^[^()]*$/.test(m[2].slice(1,-1))){
  el.append(m[1],Object.assign(node7('span',m[2]),{className:'translation'}))
 }else el.append(line)
}
function readLog8(copy,raw){
 let art=[],prose=[];
 const flushArt=()=>{if(art.length){const el=node7('pre',art.join('\n'));el.className='art-log';copy.append(el);art=[]}};
 const flushProse=()=>{if(prose.length){
  const el=document.createElement('p');
  prose.forEach((line,i)=>{if(i)el.append('\n');proseLine8(el,line)});
  copy.append(el);prose=[]
 }};
 const lines=raw.replace(/\r\n?/g,'\n').split('\n');
 for(let i=0;i<lines.length;i++){
  const line=lines[i],kind=logKind8(line);
  if(kind==='blank'){
   if(art.length&&['art','rule'].includes(logKind8(lines[i+1]||'')))art.push(line);
   else{flushArt();flushProse()}
  }else if(kind==='rule'){
   flushProse();
   if(art.length||logKind8(lines[i+1]||'')==='art')art.push(line);
   else {const el=document.createElement('hr');el.className='reading-divider';copy.append(el)}
  }else if(kind==='art'){flushProse();art.push(line)}
  else if(kind==='heading'){flushArt();flushProse();const el=node7('h4',line);el.className='log-heading';copy.append(el)}
  else{flushArt();prose.push(line)}
 }
 flushArt();flushProse()
}

function render7(r){
 const copy=$('copy'),mode=GM_getValue('reading7','cards');
 copy.replaceChildren();copy.className=mode;article.classList.toggle('book-reader',mode==='book');applyReading8();
 const raw=whole&&r.full?r.full:r.text;

 if(mode==='raw'){copy.append(raw);return}
 if(mode==='cards'){
  const page=node7('div',''),head=node7('div','');page.className='journal93';head.className='journalHead';
  head.append(node7('strong',r.type==='diary'?dateName(r):r.label));page.append(head);copy.append(page);
  const body=[];
  for(const line of raw.replace(/\r/g,'').split('\n')){
   if(/^\s*(?:>\s*)?\x60{3}[\w-]*\s*$/.test(line))continue;
   const field=line.replace(/[*_]/g,'').trim();
   if(/^(?:[^\w가-힣]{0,6})(날씨|기분|감정|장소|시간|Weather|Mood|Location|Time)\s*[:：]/i.test(field)){
    head.append(node7('span',field));continue
   }
   if(/^(?:날짜|Date)\s*[:：]\s*(?:\d{1,4}년\s*\d+월\s*\d+일|\d{2,4}[.\/-]\d+[.\/-]\d+|[A-Za-z]+ \d+,? \d{4})$|^\[\d{2,4}[.\/-]\d+[.\/-]\d+\]$/i.test(field)&&dated(field).year&&dated(field).label===dated(r.text).label&&r.type==='diary'&&!whole)continue;
   body.push(/^\s*(특이사항|특이 사항|Notes?|Highlights?)\s*[:：]/i.test(field)?'\n'+line:line)
  }
  readLog8(page,body.join('\n'));
  for(const el of page.querySelectorAll('p,h4'))if(/^(특이\s*사항|Notes?|Highlights?)\s*[:：]/i.test(el.textContent.trim()))el.classList.add('special93');
  return
 }
 const pre=t=>{const el=node7('pre',t);el.className='soft';copy.append(el)};
 if((!whole||!r.full)&&r.type==='diary'&&/TOP\s+SECRET|PIGEON.S LOG|SERGEI.+LOG/i.test(raw.slice(0,500))&&!/^\s*\x60{3}/m.test(raw)){
  if(mode==='book')readLog8(copy,raw);else pre(raw,true);return
 }
 let paragraph=[],code=null;
 function flush(){
  if(!paragraph.length)return;
  const line=paragraph.join('\n').replace(/^>\s?/gm,'').replace(/^\s*(\[\d{2,4}[./-]\d\d[./-]\d\d\])\*\*/,'**$1**');
  const el=document.createElement(/^#{1,6}\s/.test(line)?'h4':'p');
  inline7(el,line.replace(/^#{1,6}\s+/,''));copy.append(el);paragraph=[]
 }
 for(const line of raw.replace(/\r\n?/g,'\n').split('\n')){
  if(/^\s*(?:>\s*)?\x60{3}/.test(line)){
   flush();if(code===null)code=[];else{let t=code.join('\n');if(mode==='book'&&r.type==='diary'&&longLog8(t))readLog8(copy,t);else pre(t,/TOP SECRET|PIGEON.S LOG/i.test(t));code=null}continue
  }
  if(code!==null){code.push(line);continue}
  if(!line.trim()||/^\s*>\s*$/.test(line)){flush();continue}
  paragraph.push(line)
 }
 flush();if(code!==null){let t=code.join('\n');if(mode==='book'&&r.type==='diary'&&longLog8(t))readLog8(copy,t);else pre(t,false)}
}
$('reading').value=GM_getValue('reading7','cards');

$('reading').onchange=()=>{GM_setValue('reading7',$('reading').value);refreshReading9()};

let batch=false,visible7=[],selected7=new Set();
function reset7(){selected7.clear();batch=false}
function trash7(ids){
 if(!valid()||!ids.size)return;
 const rows=read();let n=0;
 for(const a of rows)if(ids.has(a.uid)&&a.type!=='trash'){a.savedType=a.type;a.type='trash';n++}
 if(n){write(rows);status=n+'건을 휴지통으로 옮겼어요'}
 reset7();draw(status)
}
function tools7(rows){
 visible7=rows.map(r=>r.uid);selected7=new Set([...selected7].filter(k=>visible7.includes(k)));
 $('batch').textContent=batch?'편집 완료':'편집';
 $('selection').hidden=!batch;
 $('selectAll').textContent=rows.length&&selected7.size===rows.length?'선택 해제':'전체 선택';
 $('bulk').disabled=!selected7.size||!!run;
 $('bulk').textContent=selected7.size+'건 삭제';

}
$('batch').onclick=()=>{batch=!batch;selected7.clear();draw()};
$('selectAll').onclick=()=>{selected7=selected7.size===visible7.length?new Set():new Set(visible7);draw()};
$('bulk').onclick=()=>{if(!run&&selected7.size&&confirm('선택한 '+selected7.size+'건을 서재 휴지통으로 옮길까요? 크랙 원문은 유지됩니다.'))trash7(selected7)};

// Keep only identifiers and short text fingerprints after a permanent diary deletion.
// Marks can always be made again. The original chat is never changed.
function fingerprint8(t){
 let h1=2166136261,h2=0x9e3779b9;
 for(let i=0;i<t.length;i++){let c=t.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,0x5bd1e995)}
 return t.length+':'+(h1>>>0).toString(16)+':'+(h2>>>0).toString(16)
}
function keys8(r){
 const ids=[r.mid,r.gid,r.turnId].filter(Boolean).map(x=>'id:'+x);
 // Include the text only as a short fingerprint, never the actual content.
 const texts=[compact(r.text),compact(r.full||r.text)].filter(Boolean).map(t=>'text:'+fingerprint8(t));
 return [...new Set([...ids,...texts])]
}
const excludedStore8=()=> 'excluded8:'+id;
function excludedKeys8(){return new Set(GM_getValue(excludedStore8(),[]))}
function purge8(uids){
 if(!valid()||run)return;
 const roomId=id,rows=read(),targets=rows.filter(a=>a.type==='trash'&&uids.has(a.uid));
 if(!targets.length||!confirm('휴지통의 '+targets.length+'건을 영구 삭제할까요? 서재에서 복원할 수 없지만 크랙 원문은 그대로 남습니다.'))return;
 if(!valid()||id!==roomId||run)return;
 const excluded=excludedKeys8();
 for(const a of targets)if(a.savedType==='diary')for(const k of keys8(a))excluded.add(k);
 try{
  GM_setValue(excludedStore8(),[...excluded]);
  write(read().filter(a=>a.type!=='trash'||!uids.has(a.uid)));
  status=targets.length+'건을 영구 삭제했어요';draw(status);trashList()
 }catch{note('삭제 중 저장 오류가 발생했어요. 휴지통을 확인해 주세요.')}
}
$('emptyTrash').onclick=()=>purge8(new Set(read().filter(a=>a.type==='trash').map(a=>a.uid)));
$('clearExcluded').onclick=()=>{
 if(!valid()||run||!excludedKeys8().size)return;
 const roomId=id;
 if(!confirm('영구 삭제한 일기도 다음 수집에서 다시 가져올 수 있게 할까요? 휴지통에 남은 기록에는 영향이 없어요.'))return;
 if(!valid()||roomId!==id||run)return;
 GM_deleteValue(excludedStore8());GM_deleteValue('latest6:'+id);
 status='재수집 허용 완료 · 설정을 닫고 수집하기를 눌러 주세요';draw(status);trashList();
};

function trashList(){
 const list=$('trashList'),rows=read().filter(r=>r.type==='trash');
 list.replaceChildren();
 $('trashCount').textContent='이 방의 휴지통 · '+rows.length+'건';$('emptyTrash').disabled=!rows.length||!!run;$('clearExcluded').disabled=!excludedKeys8().size||!!run;
 for(const a of rows){
  const line=document.createElement('div'),button=node7('button','복원'),del=node7('button','영구 삭제');
  line.className='line';line.append(node7('span',(a.savedType==='mark'?'책갈피':a.folder||'일기장')+' · '+(a.savedType==='diary'?dateName(a):a.label)+' · '+preview(a)),button);
  button.onclick=()=>{
   const all=read(),item=all.find(r=>r.type==='trash'&&r.uid===a.uid);
   if(item){item.type=item.savedType;delete item.savedType;write(all);folder=item.folder||'일기장';change(item.type);status='복원했어요';draw(status)}
   trashList()
  };
  del.className='danger';del.disabled=!!run;del.onclick=()=>purge8(new Set([a.uid]));line.append(del);list.append(line)
 }
}
function excluded7(rows,r,excluded=excludedKeys8()){
 if(keys8(r).some(k=>excluded.has(k)))return true;
 return rows.some(a=>a.type==='trash'&&a.savedType==='diary'&&(
  (a.mid&&r.mid)?a.mid===r.mid:
  (a.gid&&[r.mid,r.gid,r.turnId].includes(a.gid))||compact(a.text)===compact(r.text)||compact(a.full||a.text)===compact(r.full||r.text)))
}

function draw(msg=''){
 if(!valid())return;
 let rows=read(),q=$('q').value.toLowerCase();
 const names=[...new Set([...Object.keys(rules()),...rows.filter(r=>r.type==='diary').map(r=>r.folder||'일기장')])];
 if(!names.includes(folder))folder='일기장';
 $('folder').replaceChildren(...names.map(n=>new Option(n,n)));$('folder').value=folder;
 $('folder').hidden=tab==='mark'||names.length===1;
 $('d').setAttribute('aria-pressed',tab==='diary');$('b').setAttribute('aria-pressed',tab==='mark');
 rows=rows.filter(r=>r.type===tab&&(tab==='mark'||(r.folder||'일기장')===folder)&&[r.text,r.full,r.label,r.title,r.type==='diary'?dateName(r):null].join(' ').toLowerCase().includes(q));
 if(tab==='diary')rows=rows.map(r=>({...r,_stamp93:dated(r.text+'\n'+(r.full||''))}));
 rows.sort((a,b)=>tab==='mark'?b.time-a.time:a._stamp93.time-b._stamp93.time);
 tools7(rows);
 let i=Math.max(0,rows.findIndex(r=>current?.uid===r.uid));
 if(current?.uid!==rows[i]?.uid)whole=false;
 current=rows[i];const r=current;
 note((msg?msg+' · ':'')+(tab==='mark'?'책갈피':folder)+' '+rows.length+'건');
 $('list').replaceChildren(...rows.map((a,j)=>{
 const b=document.createElement('button'),t=document.createElement('time');t.textContent=a.type==='diary'?title(a):a.label;
 if(batch){
  const check=document.createElement('input');check.type='checkbox';check.checked=selected7.has(a.uid);check.tabIndex=-1;b.append(check);
  b.setAttribute('aria-pressed',check.checked);b.onclick=()=>{if(selected7.has(a.uid))selected7.delete(a.uid);else selected7.add(a.uid);draw()}
 }
 const excerpt=node7('span',a.type==='diary'?preview(a):title(a));excerpt.className='entry-preview';b.append(t,excerpt);
 const stamp93=a._stamp93,d=stamp93?.time;
 if(stamp93?.year){
  const dt=new Date(d),stamp=document.createElement('span');stamp.className='mobile-date';b.classList.add('dated');
  stamp.append(node7('small',stamp93.year+(stamp93.historical?'':' · '+dt.toLocaleDateString('ko-KR',{weekday:'short'}))),node7('strong',String(dt.getMonth()+1).padStart(2,'0')+'.'+String(dt.getDate()).padStart(2,'0')));b.append(stamp)
 }
 if(!batch){b.setAttribute('aria-pressed',i===j);b.onclick=()=>choose(j)}return b
 }));
 function choose(j){current=rows[j];whole=false;draw();$('list').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})}
 for(const [k,j] of [['prev',i-1],['next',i+1]]){$(k).disabled=!rows[j];$(k).onclick=()=>choose(j)}
 $('page').textContent=(r?i+1:0)+' / '+rows.length;
 $('who').textContent=tab==='mark'?'책갈피':folder;
 $('date').textContent=r?.type==='diary'?[r.folder||'일기장',(r.full||r.text).match(/#\d+\b/)?.[0],(r.full||r.text).match(/\b\d{1,2}:\d\d(?:\s?[AP]M)?/i)?.[0]].filter(Boolean).join(' · '):r?.label||'';
 $('title').textContent=r?title(r):q?'검색 결과가 없어요':'아직 저장한 기록이 없어요';
 if(r)render7(r);else $('copy').textContent=q?'다른 단어로 검색해 보세요.':tab==='mark'?'메시지 하단 ⋯ 옆의 책갈피를 눌러 보세요.':'수집하기를 눌러 이 방의 기록을 모아 보세요.';
 $('copy').style.fontSize=size+'px';applyReading8();$('quickFontSize').textContent=size+'px';
 $('whole').hidden=!r?.full||r.text===r.full;$('whole').textContent=whole?'본문만 보기':'답변 전체 보기';
 for(const k of ['remove','go','mark'])$(k).disabled=!r;
 $('mark').firstChild.style.fill=r&&(tab==='mark'||read().some(a=>a.type==='mark'&&a.source===r.uid))?'currentColor':'none';
 article.scrollTop=0;
}
function change(t){reset7();tab=t;current=null;whole=false;$('q').value='';draw()}
$('q').oninput=()=>{selected7.clear();draw()};$('d').onclick=()=>change('diary');$('b').onclick=()=>change('mark');
$('folder').onchange=e=>{folder=e.target.value;change('diary')};
$('whole').onclick=()=>{whole=!whole;draw()};
for(const [k,n] of [['minus',-1],['plus',1],['quickMinus',-1],['quickPlus',1]])$(k).onclick=()=>{size=Math.min(26,Math.max(12,size+n));keepReadingPosition9(()=>{$('copy').style.fontSize=size+'px'});GM_setValue('font4',size);$('quickFontSize').textContent=size+'px'};
let editing6=null;
function settings6(name='일기장',msg=''){
 const map=rules();
 editing6=name;
 $('name6').value=name||'';$('name6').readOnly=!!name;
 $('keys6').value=(map[name]||[]).join(', ');
 $('apply6').textContent=name?'변경 저장':'규칙 추가';
 $('feedback').textContent=msg;
 $('debug').textContent=info||'아직 이 방에서 기록 수집을 실행하지 않았어요.';
 $('ruleList').replaceChildren();
 for(const [k,v] of Object.entries(map)){
  const line=document.createElement('div'),label=document.createElement('span'),edit=document.createElement('button'),remove=document.createElement('button');
  line.className='line';label.textContent=k+'  ·  '+(v.join('  ')||'단축키 꺼짐');
  edit.textContent='수정';edit.onclick=()=>settings6(k);
  remove.textContent=k==='일기장'?'끄기':'삭제';remove.disabled=!v.length&&k==='일기장';
  remove.onclick=()=>{
   if(remove.dataset.ask!=='yes'){remove.dataset.ask='yes';remove.textContent='한 번 더 눌러 확인';return}
   const current=rules();if(k==='일기장')current[k]=[];else delete current[k];
   saveRules6(current,'일기장',k+' 규칙을 해제했어요. 기존 기록은 유지됩니다.')
  };
  line.append(label,edit,remove);$('ruleList').append(line)
 }
}
function saveRules6(obj,name,msg){
 try{GM_setValue('folders4',obj);settings6(name,msg);status=msg;draw(msg)}
 catch{$('feedback').textContent='설정을 저장하지 못했어요. 다시 확인해 주세요.'}
}
function register6(restore=false){
 const obj=rules(),name=restore?'일기장':$('name6').value.trim();
 const fail=x=>$('feedback').textContent=x;
 if(!name||name in Object.prototype)return fail('수집함 이름을 입력하세요.');
 if(!restore&&!editing6&&Object.hasOwn(obj,name))return fail('이미 등록된 수집함이에요. 위에서 수정을 눌러 주세요.');
 const cmds=restore?[...new Set([...(obj[name]||[]),'/일기','/다이어리'])]:[...new Set($('keys6').value.split(/[,，]/).map(c=>c.trim()).filter(Boolean))];
 if(!cmds.length)return fail('단축키를 입력해 주세요. 예) /일기, /다이어리');
 for(const c of cmds){
  if(!/^\/[^\s/]+$/u.test(c))return fail('각 단축키는 /로 시작하고 공백 없이 적어 주세요.');
  const other=Object.keys(obj).find(k=>k!==name&&obj[k].includes(c));
  if(other)return fail(c+' 단축키는 이미 ‘'+other+'’에 등록돼 있어요.')
 }
 obj[name]=cmds;
 saveRules6(obj,name,name+'에 '+cmds.join(', ')+' 저장 완료')
}
let checking93=false,last93=0;
function newer93(remote,local){
 const b=local.split('.').map(Number),a=remote.split('.').map(Number);
 for(let i=0;i<3;i++)if(a[i]!==b[i])return a[i]>b[i];
 return false
}
async function check93(force=false){
 if(checking93||!force&&Date.now()-last93<300000)return;
 const link=$('update93'),label=$('versionStatus'),retry=$('retry93');
 checking93=true;retry.hidden=link.hidden=true;label.textContent='업데이트 확인 중…';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),9000);
 try{
  const res=await fetch(link.href,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal});
  if(!res.ok)throw Error('version');
  const v=(await res.text()).slice(0,1200).match(/^\/\/\s*@version\s+(\d+\.\d+\.\d+)\s*$/m)?.[1];
  if(!v)throw Error('metadata');
  const available=newer93(v,$('shelfVersion').textContent.trim()||'0.9.3');
  label.textContent=available?'새 버전 v'+v+'이 있어요':'현재 최신 버전이에요';
  link.hidden=!available;$('rules').classList.toggle('available93',available);last93=Date.now()
 }catch{
  label.textContent='업데이트를 확인할 수 없어요';retry.hidden=false;$('rules').classList.remove('available93')
 }finally{clearTimeout(timer);checking93=false}
}
$('retry93').onclick=()=>check93(true);
$('rules').onclick=()=>{ check93();
 showReader9(false);trashList();$('prefs').hidden=false;settings6('일기장',!rules()['일기장']?.length?'일기장 자동 인식이 꺼져 있어요. 기본 단축키 복구를 눌러 주세요.':'');$('prefs').scrollTop=0
};
$('back').onclick=()=>$('prefs').hidden=true;

$('apply6').onclick=()=>register6();$('restore6').onclick=()=>register6(true);
$('new6').onclick=()=>{settings6(null);$('name6').focus()};






$('remove').onclick=()=>{if(current&&!run&&confirm('삭제하면 서재 휴지통으로 이동해요. 크랙 원문은 그대로 남아요. 삭제할까요?'))trash7(new Set([current.uid]))};
function mark(t,g,source,offset93){
 if(!valid()||!t)return;
 const rows=read();const old=rows.find(r=>r.type==='mark'&&(source?r.source===source:!r.source&&r.gid===g&&r.text===t&&r.offset93===offset93));
 if(old){if(!confirm('저장된 책갈피를 해제할까요?'))return;trash7(new Set([old.uid]))}
 else{rows.push({type:'mark',uid:crypto.randomUUID(),source,offset93,text:t,gid:g,label:new Date().toLocaleString('ko-KR'),time:Date.now()});write(rows)}
 if(!box.hidden)draw(old?'해제 완료':'책갈피 저장 완료');
 return !old
}
$('mark').onclick=()=>{if(!current)return;if(tab==='mark')$('remove').click();else mark(current.text,current.gid,current.uid)};
const quote93=$('quote93');
function selected93(){
 const s=getSelection();if(!s?.rangeCount||s.isCollapsed)return;
 const range=s.getRangeAt(0);
 let e=range.startContainer.parentElement?.closest(group);
 while(e?.parentElement?.closest(group))e=e.parentElement.closest(group);
 if(!e?.contains(range.endContainer)||!gid(e))return;
 if(!e||!s.toString().trim())return;
 const prefix=document.createRange();prefix.selectNodeContents(e);prefix.setEnd(range.startContainer,range.startOffset);
 return {e,t:s.toString().trim(),offset:prefix.toString().replace(/\s/g,'').length,rect:range.getBoundingClientRect(),room:id}
}
function offer93(){
 quote93.hidden=true;clip=null;
 if(!valid()||!box.hidden)return;
 const c=selected93();if(!c)return;
 const v=viewport8(),r=c.rect;
 if(r.bottom<v.y||r.top>v.y+v.h)return;
 clip=c;quote93.hidden=false;
 const w=quote93.offsetWidth,h=quote93.offsetHeight;
 quote93.style.left=Math.max(v.x+6,Math.min(v.x+v.w-w-6,r.right-w))+'px';
 quote93.style.top=Math.max(v.y+4,Math.min(v.y+v.h-h-4,r.bottom+h+26<v.y+v.h?r.bottom+20:r.top-h-18))+'px'
}
document.addEventListener('selectionchange',offer93);
document.addEventListener('scroll',()=>{if(clip)offer93()},true);
quote93.onpointerdown=e=>e.preventDefault();
quote93.onclick=()=>{
 const c=clip;if(!c||!valid()||id!==c.room||!c.e.isConnected)return;
 const result=mark(c.t,gid(c.e),undefined,c.offset);
 if(result!==undefined){
  getSelection()?.removeAllRanges();clip=null;quote93.hidden=true;
  const toast=node7('span',result?'문장 책갈피 저장 완료':'책갈피 해제 완료');
  toast.style.cssText='position:fixed;top:14%;left:50%;transform:translateX(-50%);background:var(--accent);color:var(--paper);padding:9px 16px;border-radius:20px;pointer-events:none;z-index:2147483647';
  root.append(toast);setTimeout(()=>toast.remove(),1500)
 }
};
function fragment93(el,row){
 if(row.offset93==null)return;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
 let str='',n;
 while(n=walker.nextNode()){
  const part=n.data.replace(/\s/g,'');if(!part)continue;
  nodes.push({n,start:str.length});str+=part
 }
 const key=row.text.replace(/\s/g,'');if(!key)return;
 let start=str.indexOf(key,row.offset93)===row.offset93?row.offset93:str.indexOf(key);
 if(start<0||start!==row.offset93&&str.indexOf(key,start+1)>=0)return;
 function point(i,end){
  const entry=nodes.slice().reverse().find(x=>x.start<=i);
  let j=entry.start;
  for(let k=0;k<entry.n.length;k++)if(!/\s/.test(entry.n.data[k])&&j++===i)return [entry.n,k+end]
 }
 const range=document.createRange();
 range.setStart(...point(start,0));range.setEnd(...point(start+key.length-1,1));return range
}
function highlight93(el,row){
 const range=fragment93(el,row);if(!range||!range.getClientRects().length)return false;
 range.startContainer.parentElement.scrollIntoView({block:'center',behavior:'instant'});
 const sc=scroller(),bounds=sc?.getBoundingClientRect();
 if(sc&&sc.contains(el))sc.scrollTop+=range.getBoundingClientRect().top-bounds.top-sc.clientHeight*.35;
 else window.scrollBy({top:range.getBoundingClientRect().top-innerHeight*.35,behavior:'instant'});
 if(window.CSS?.highlights&&window.Highlight){
  const sheet=document.createElement('style');
  sheet.textContent='::highlight(crackshelf93){background-color:#ffc53199;text-decoration:underline solid #c58700}';
  document.head.append(sheet);const hl=new Highlight(range);CSS.highlights.set('crackshelf93',hl);
  setTimeout(()=>{if(CSS.highlights.get('crackshelf93')===hl)CSS.highlights.delete('crackshelf93');sheet.remove()},3200)
 }else{
  const marks=[];
  for(const r of range.getClientRects()){
   const m=document.createElement('i');m.style.cssText='position:fixed;pointer-events:none;z-index:2147483646;background:#ffc53166;border-bottom:2px solid orange;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';
   root.append(m);marks.push(m)
  }
  const clear=()=>{marks.forEach(m=>m.remove());document.removeEventListener('scroll',clear,true)};
  requestAnimationFrame(()=>document.addEventListener('scroll',clear,true));setTimeout(clear,3200)
 }
 return true
}





const pin=$('pin');
function hide(){pin.hidden=true;hover=null}
// Keep the bookmark beside the native menu, outside message text.
let pins8=new Map(),pinScheduled8=false,pinMarks8=null;
function clearPins8(){for(const p of pins8.values())p.slot.remove();pins8.clear();pinMarks8=null}
function menu92(e){
 const options=e.querySelectorAll('button,[role="button"],[aria-haspopup="menu"],svg');
 for(const item of Array.from(options).reverse()){
  const b=item.matches('svg')?item.closest('button,[role="button"],[aria-haspopup="menu"],[data-state],.cursor-pointer')||item:item;
  if(b===e||!e.contains(b))continue;
  const label=[b.title,b.getAttribute('aria-label'),b.dataset.testid,b.matches('svg')?b.getAttribute('class'):'',b.querySelector('svg')?.getAttribute('class'),b.textContent.trim()].join(' ');
  if(/더\s*보기|추가 작업|메시지 메뉴|ellipsis|\bmore[-_ ]?(horizontal|vertical|options|actions)?\b|⋯|…|\.{3}|···/i.test(label)||
     b.querySelectorAll('svg circle').length===3||Array.from(b.querySelectorAll('svg path')).some(path=>{
      const d=path.getAttribute('d')||'';
      const pts=Array.from(d.matchAll(/M\s*([\d.]+)[ ,]+([\d.]+)/g));
      return pts.length===3&&pts.every(pt=>pt[2]===pts[0][2])&&/[aAcC]/.test(d)&&d.length<700
     })||b.getAttribute('aria-haspopup')==='menu'&&!b.textContent.trim())return b;
 }
}
function updatePins8(){
 if(!valid()||!box.hidden){if(pins8.size)clearPins8();return}
 const keep=new Set();
 if(!pinMarks8||pinMarks8.id!==id||Date.now()-pinMarks8.time>10000)pinMarks8={id,time:Date.now(),marks:read().filter(a=>a.type==='mark'&&!a.source)};
 for(const e of groups()){
  const r=e.getBoundingClientRect();
  if(r.bottom< -150||r.top>innerHeight+150||!r.width)continue;
  const menu=menu92(e);if(!menu)continue;
  keep.add(e);
  let p=pins8.get(e);
  if(!p||p.slot.nextElementSibling!==menu){
   p?.slot.remove();
   if(menu.namespaceURI?.includes('svg')&&menu.parentElement.namespaceURI===menu.namespaceURI)continue;
   const slot=document.createElement('span'),shadow=slot.attachShadow({mode:'open'}),b=document.createElement('button');
   slot.style.cssText='display:inline-flex;flex:none;vertical-align:middle;align-self:center';
   b.type='button';b.style.cssText='all:unset;outline:revert;display:grid;place-items:center;width:34px;height:34px;cursor:pointer;touch-action:manipulation;color:inherit;border-radius:8px';
   const svg=pin.firstChild.cloneNode(true);svg.style.cssText='width:18px;height:18px;stroke:currentColor;stroke-width:1.7;fill:none';
   b.append(svg);shadow.append(b);
   for(const type of ['pointerdown','mousedown','dblclick','touchstart'])b.addEventListener(type,event=>event.stopPropagation());
   b.onclick=event=>{
    event.stopPropagation();
    if(!valid()||!box.hidden||!e.isConnected)return;
    if(mark(text(e),gid(e))!==undefined)updatePins8()
   };
   menu.before(slot);p={slot,b,svg};pins8.set(e,p)
  }
  const mr=menu.getBoundingClientRect(),sr=p.slot.getBoundingClientRect();
  if(mr.width&&sr.width){
   const dy=mr.top+mr.height/2-sr.top-sr.height/2;
   const dx=(mr.left<sr.right||mr.left-sr.right>12)?(mr.left>=sr.width+5?mr.left-sr.right-3:mr.right-sr.left+3):0;
   p.b.style.transform='translate('+dx+'px,'+dy+'px)';
   p.b.style.color=getComputedStyle(menu).color;
  }
  const saved=pinMarks8.marks.some(a=>a.offset93==null&&a.gid===gid(e)&&a.text===text(e));
  p.svg.style.fill=saved?'currentColor':'none';
  p.b.title=saved?'책갈피 해제':'책갈피 저장';p.b.setAttribute('aria-label',p.b.title);p.b.setAttribute('aria-pressed',String(saved))
 }
 for(const [e,p] of pins8)if(!keep.has(e)){p.slot.remove();pins8.delete(e)}
}
function schedulePins8(){
 if(pinScheduled8)return;pinScheduled8=true;
 requestAnimationFrame(()=>{pinScheduled8=false;updatePins8()})
}
document.addEventListener('scroll',schedulePins8,true);
window.addEventListener('resize',schedulePins8);
window.visualViewport?.addEventListener('resize',schedulePins8);
window.visualViewport?.addEventListener('scroll',schedulePins8);

function command(t,map){
 if(typeof t!=='string')return;
 // Leave ordinary dialogue alone. Accept a command at the start of the input,
 // after a turn/reply label or a quoted reply preview.
 const lines=t.normalize('NFKC').replace(/[\u200B-\u200F\u2060\uFEFF\uFE0F]/g,'').trim().split(/\r?\n/);
 while(lines.length>1&&(/^\s*>/.test(lines[0])||/^\s*\d+\s*턴(?:\s*[·|:].*)?$/.test(lines[0])||/^\s*[↩↪]*\s*답장\s*$/.test(lines[0])||!lines[0].trim()))lines.shift();
 const c=lines.join('\n').trim().replace(/^(?:[↩↪]\s*)?답장\s*[:：]?\s*/,'').replace(/^\d+\s*턴\s*[·|:]?\s*(?:사용자\s*)?(?=\s*\/)/,'').replace(/^\s*[*_\x60]+\s*/,'').trim();
 // Exact command token, optionally followed by Markdown closing marks or a delimiter.
 return Object.keys(map).find(k=>map[k].some(key=>{
  const ck=key.normalize('NFKC');if(!c.startsWith(ck))return false;
  return /^(?:$|[\s:：]|[*_\x60]+(?:$|[\s:：]))/.test(c.slice(ck.length))
 }))
}
function diaryEvidence9(raw){
 // A narrow fallback for expanded shortcuts that are absent from the user message.
 // Require a standalone diary heading in the opening, a body, and a date or explicit heading markup.
 const lines=String(raw||'').replace(/\r\n?/g,'\n').split('\n');
 for(let i=0;i<Math.min(14,lines.length);i++){
  const line=lines[i].trim(),heading=line.replace(/^[#>*_\x60\s★☆✦◆◇■□📔📓📒📝📖【〔\[]+/u,'').replace(/[*_\x60★☆✦◆◇■□】〕\]\s]+$/u,'').trim();
  const named=/^(?:(?:[\p{L}\p{N}·.]{1,18}(?:의|\s+))?\s*(?:일기장|일기|다이어리)|(?:personal\s+)?diary)(?:\s*[:：\-–—|]\s*(?:(?:\d|오늘|어제)[^\n]{0,45})?)?$/iu.test(heading);
  if(!named)continue;
  const body=lines.slice(i+1).join('\n').trim();
  if(body.length<32)continue;
  const date=/\d{2,4}[.\/\-]\d{1,2}[.\/\-]\d{1,2}|\d{1,2}월\s*\d{1,2}일|(?:날짜|일자|Date)\s*[:：]/i.test(lines.slice(Math.max(0,i-3),i+5).join('\n'));
  const explicit=/^\s*(?:#{1,6}\s|\*\*|__|【|\[|✦|★|■)/u.test(line);
  // Plain diary labels require a date. Formatted labels must still have a substantial body.
  if(date||explicit&&body.length>=60)return lines.slice(i).join('\n').trim()
 }
}
function role9(m){
 const role=m?.role||m?.speaker||m?.author?.role||m?.sender?.role;
 if(typeof role!=='string')return '';
 return ({assistant:'assistant',bot:'assistant',ai:'assistant',character:'assistant',user:'user',human:'user'})[role.toLowerCase()]||''
}
function content9(value,depth=0){
 if(depth>3)return '';
 if(typeof value==='string')return value;
 if(Array.isArray(value))return value.map(v=>content9(v,depth+1)).filter(Boolean).join('\n');
 if(value&&typeof value==='object'){
  if(value.type&&!['text','input_text','output_text','message','markdown'].includes(String(value.type).toLowerCase()))return '';
  return content9(value.text,depth+1)||content9(value.content,depth+1)||content9(value.message,depth+1)
 }
 return ''
}
function messageRaw9(m){return content9(m.content)||content9(m.message)||content9(m.text)}
function shortcut9(m,map){
 // Only use fields that explicitly describe a shortcut/command; never search arbitrary metadata.
 for(const value of [m.shortcut,m.command,m.slashCommand,m.shortcutName,m.metadata?.shortcut,m.metadata?.command]){
  const parts=typeof value==='string'?[value]:value&&typeof value==='object'?[value.command,value.trigger,value.name,value.shortcut]:[];
  for(const part of parts){
   if(typeof part!=='string')continue;
   const t=part.trim().normalize('NFKC'),key=t.startsWith('/')?t:'/'+t;
   const match=Object.keys(map).find(k=>map[k].some(v=>v.normalize('NFKC')===key));
   if(match)return match
  }
 }
}

function dated(t){
 const m=String(t).normalize('NFKC').match(/(?:^|[^\d])(?:(\d{1,4})\s*년\s*(\d{1,2})\s*월\s*(\d{1,2})\s*일|(\d{2,4})[./-](\d{1,2})[./-](\d{1,2})|((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)\s+(\d{1,2}),?\s+(\d{4}))(?!\d)/i);
 const unknown={label:'날짜 미상',time:0};if(!m)return unknown;
 const y=m[1]||m[4]||m[9],year=Number(y)+(m[4]?.length===2?2000:0);
 const month=Number(m[2]||m[5]||('jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(m[7].slice(0,3).toLowerCase())+1)),day=Number(m[3]||m[6]||m[8]);
 const dt=new Date(2000,0,1,12);dt.setFullYear(year,month-1,day);
 if(dt.getFullYear()!==year||dt.getMonth()!==month-1||dt.getDate()!==day)return unknown;
 const era=m.input.slice(Math.max(0,m.index-12),m.index+1).match(/(제국력|왕국력|황력|신력|대륙력)\s*$/)?.[1];
 return {year,historical:!!era||year<1000,time:dt.getTime(),label:(era?era+' ':'')+year+'년 '+month+'월 '+day+'일'}
}





function collect(cache){
 const rows=read(),map=rules(),excluded=excludedKeys8();let added=0,updated=0,pending=null;
 const extra=[...document.querySelectorAll('pre,code')].filter(n=>!n.closest(group)&&!n.parentElement.closest('pre')&&n.textContent.includes('Date'));
 for(const el of [...groups(),...extra]){
 const u=el.matches(user)?el:el.querySelector(user);
 const blocks=[...el.querySelectorAll('.wrtn-markdown')].filter(n=>!u?.contains(n)&&!n.parentElement.closest('.wrtn-markdown'));
 const promptText=u?text(u):'';
 if(!u&&!blocks.length&&command(text(el),map)){pending=command(text(el),map);continue}
 if(u)pending=command(promptText,map)||command(text(u.querySelector?.('.wrtn-markdown')||u),map);
 if(u&&!blocks.length)continue;
 const requested=pending;pending=null;
 const g=gid(el),sig=[requested,el.textContent.length,g,el.textContent.slice(-80)].join('|');
 if(cache?.get(el)===sig)continue;
 cache?.set(el,sig);
 const codes=extra.includes(el)?[el]:[...el.querySelectorAll('pre,code,[class*="whitespace-pre"]')].filter(n=>!u?.contains(n)&&!n.parentElement.closest('pre,code')&&!n.querySelector('pre'));
 const logs=codes.map(n=>(n.querySelector('code')||n).textContent).filter(t=>{
 const h=t.slice(0,650);return /\b(LOG|DIARY|JOURNAL)\b/i.test(h)&&/TOP\s+SECRET|PIGEON|SERGEI/i.test(h)&&/Date\s*:/i.test(h)&&/(Weather|Mood)\s*:/i.test(h)
 });
 const all=blocks.map(text).join('\n\n')||text(el);
 if(!all)continue;
 const inferred=(!u||blocks.length>0)&&diaryEvidence9(all);
 if(!requested&&(!map['일기장']?.length||(!logs.length&&!inferred)))continue;
 const clean=all.match(/(?:^|\n)\s*(\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\][\s\S]*)/);
 const body=logs[0]||clean?.[1]||inferred||all, f=requested||'일기장';
 const prev=rows.find(r=>r.type==='diary'&&r.mid&&(compact(r.text)===compact(body)||compact(r.full)===compact(all)))||rows.find(r=>r.type==='diary'&&(r.gid===g||!r.gid&&r.text===body)&&(g||r.text===body)&&((r.folder||'일기장')===f||r.text===body));
 const item={...dated(body+'\n'+all),type:'diary',folder:f,text:body,full:all,gid:g};
 if(excluded7(rows,item,excluded))continue;
 if(!prev){rows.push({...item,uid:crypto.randomUUID()});added++}
 else if(!prev.full&&prev.text===body){Object.assign(prev,item);updated++}
 }
 if(added||updated)write(rows);
 return added
}
function stop(){
 run?.ac?.abort();busy(false);
 run=null;auto.textContent='스크롤 수집';
 for(const k of ['scan','remove','rules'])$(k).disabled=false
}
function close(){reset7();showReader9(false);if(mobileView())focus8(false);$('prefs').hidden=true;box.hidden=true;opener.hidden=false;clip=null;place();schedulePins8()}
function sync(){
 if(room()!==id){quote93.hidden=true;stop();status=info="";id=room();hide();clearPins8();close();current=null;$('q').value='';$('copy').textContent='';$('list').replaceChildren()}
 host.style.display=id?'block':'none'
}
opener.onclick=e=>{
 if(skip&&e.detail){skip=false;return}
 if(!valid())return sync();
 quote93.hidden=true;clip=null; hide();clearPins8();box.hidden=false;opener.hidden=true;fit();draw(status||(!rules()['일기장']?.length?'일기장 규칙 꺼짐 · 설정에서 기본 단축키를 복구하세요':''));check93();
};
$('close').onclick=close;
$('scan').onclick=()=>{$('prefs').hidden=true;try{change('diary');draw('신규 '+collect()+'건')}catch{note('저장하지 못했어요. 저장 공간을 확인하세요.')}};
function firstTurn(p){
 const first=p.querySelector(group);
 return first&&/^(?:시작|1턴)(?:\s*[·|]|$)/.test(text(first).trim().slice(0,32))&&first.getBoundingClientRect().top>=-5
}
function locate(row){
 const norm=t=>t.replace(/\s+/g,'');
 const key=compact(row.text),keys=[row.gid,row.mid,row.turnId].filter(Boolean);
 const targets=groups();
 let el=keys.length&&targets.find(n=>keys.includes(gid(n))||[...n.querySelectorAll(group)].some(m=>keys.includes(gid(m))));
 if(!el&&key.length>=24){
 const similar=targets.filter(n=>compact(n.textContent).includes(key));
 if(similar.length===1)el=similar[0]
 }
 if(!el&&key.length>=24){
 const hits=[...document.querySelectorAll('pre')].filter(n=>compact(n.textContent).includes(key));if(hits.length===1)el=hits[0]
 }
 if(!el&&row.mid&&key.length>=28){
 const hint=key.slice(0,28),matches=targets.filter(n=>compact(n.textContent).includes(hint)&&compact(n.textContent).includes(key.slice(-28)));
 if(matches.length===1)el=matches[0]
 }
 if(!el)return false;
 const hit=[...el.querySelectorAll('pre,p,blockquote,.wrtn-markdown')].find(n=>compact(n.textContent).includes(key))||el;
 close();if(highlight93(el,row))return true;hit.scrollIntoView({block:'center',behavior:'instant'});
 hit.animate?.([{backgroundColor:'#9888ff66',outline:'2px solid #9988ff'},{backgroundColor:'transparent',outline:'2px solid transparent'}],{duration:2900});
 return true
}
async function walk(row){
 if(run){stop();draw('중지했어요');return}
 if(!valid())return;
 if(row&&locate(row)){stop();return};
 const p=scroller();
 if(!p){note('스크롤 영역을 찾지 못했어요. 채팅을 조금 움직여 주세요.');return}
 if(!row)change('diary');
 const token=run={},fast=$('fast').checked,limit=fast?1000:250,cache=new WeakMap();
 let total=0,stale=0,last='',dir=-1,msg='이동 한도에 도달했어요';
 for(const k of ['scan','remove','rules'])$(k).disabled=true;
 busy(true);
 try{
 for(let i=0;i<=limit;i++){
 if(run!==token||!valid())return;
 if(!p.isConnected){msg='대화 화면이 변경됐어요';break}
 if(row){if(locate(row)){msg='원문을 찾았어요';return}}else total+=collect(cache);
 const top=p.scrollTop,stamp=[top,p.scrollHeight,gid(p.querySelector(group))].join('/');
 stale=stamp===last?stale+1:0;last=stamp;
 const beginning=dir<0&&firstTurn(p);
 if(stale>=7||beginning){
 if(row&&dir===-1){dir=1;stale=0;last=''}
 else{msg=row?'원문을 찾지 못했어요':'더 불러온 대화가 없어요';break}
 }
 status=row?'원문 찾는 중':'스크롤 수집 중 · 신규 '+total+'건';note(status);
 if(i===limit)break;
 p.scrollTop=top+dir*Math.max(100,p.clientHeight*.78);
 await new Promise(r=>setTimeout(r,stale?700:row?145:fast?200:550))
 }
 }catch{msg='탐색 중 오류가 발생했어요'}
 finally{if(run===token){stop();status=msg+(row?'':' · 신규 '+total+'건');draw(status)}}
}
auto.onclick=()=>{$('prefs').hidden=true;walk(null)};$('go').onclick=()=>walk(current);
// User-triggered, read-only history. Never store the session, raw pages or diagnostic text from the server.
let info='',status='';
function busy(on){box.classList.toggle('collecting',on);$('prefs').hidden=true;$('remove').disabled=on||!current;
 for(const k of ['auto','scan','rules','go','history','fast'])$(k).disabled=on;
 $('cancel').hidden=!on;
 opener.classList.toggle('working',on);
 opener.title=on?'작업 중 · 열어서 중지':'서재 열기 · 드래그로 이동'
}
$('cancel').onclick=()=>{stop();status='중지했어요';draw(status)};

const compact=t=>String(t||'').replace(/[\s*_~\x60>#\u200b]/g,'');
function parsed(raw){
 const blocks=[...raw.matchAll(/\x60{3}[^\n]*\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]);
 const log=blocks.find(t=>/TOP\s+SECRET|PIGEON|SERGEI/i.test(t.slice(0,650))&&/\b(LOG|DIARY|JOURNAL)\b/i.test(t.slice(0,650))&&/Date\s*:/i.test(t.slice(0,650)));
 const plain=raw.slice(0,650);
 const direct=/TOP\s+SECRET/i.test(plain)&&/\b(LOG|DIARY|JOURNAL)\b/i.test(plain)&&/Date\s*:/i.test(plain)&&/(Weather|Mood)\s*:/i.test(plain);
 const body=log||raw.match(/(?:^|\n)[\s>*#_]*?(\[\d{2,4}[.\/-]\d{1,2}[.\/-]\d{1,2}\][\s\S]*)/)?.[1]||raw;
 return {body:body.trim(),log:!!log||direct}
}
function entries(list,map,stats){
 const candidates=[],results=[],byParent=new Map(),ids=new Set(),ordered=[];
 const midOf=m=>String(m._id||m.id||m.messageId||'');
 for(const m of list){
  const role=role9(m),mid=midOf(m);if(mid&&ids.has(mid))continue;
  if(mid)ids.add(mid);
  const raw=messageRaw9(m);
  if(!role){stats.unreadable=(stats.unreadable||0)+1;continue}
  if(role==='assistant'){
   if(!raw.trim()||m.status==='error'){stats.unreadable=(stats.unreadable||0)+1;continue}
   const a={raw,mid,gid:String(m.messageGroupId||m.groupId||mid),turnId:m.turnId,parent:m.parentTurnId,
    parents:[m.parentTurnId,m.parentMessageId,m.replyToMessageId].filter(Boolean).map(String)};
   candidates.push(a);ordered.push({role,a});
   for(const key of a.parents)if(!byParent.has(key))byParent.set(key,a)
  }else ordered.push({role,m,mid,raw})
 }
 let last=null;
 for(const row of ordered){
  if(row.role==='assistant'){
   const a=row.a;
   if(!last||a.parent!==last.parent||!a.parent)last=a;
   continue
  }
  const {m,mid,raw}=row;stats.users++;
  const direct=[m.turnId,mid,m.messageGroupId,m.groupId].filter(Boolean).map(String).map(k=>byParent.get(k)).find(a=>a&&!a.matched);
  const a=direct||last;last=null;
  const typed=command(raw,map),extra=!typed&&shortcut9(m,map),name=typed||extra;
  if(!raw.trim()&&!extra)stats.unreadable=(stats.unreadable||0)+1;
  if(extra)stats.shortcut=(stats.shortcut||0)+1;
  if(!name)continue;
  stats.commands++;
  if(!a||a.matched)continue;
  stats.pairs++;a.matched=true;
  const {body}=parsed(a.raw);
  results.push({uid:crypto.randomUUID(),type:'diary',folder:name,mid:a.mid,gid:a.gid,turnId:a.turnId,text:body,full:a.raw,...dated(body+'\n'+a.raw)})
 }
 stats.fallback=0;
 if(map['일기장']?.length)for(const a of candidates){
  if(a.matched||a.parents.length&&byParent.get(a.parents[0])!==a)continue;
  const {body,log}=parsed(a.raw);
  const short=body.match(/^\[(\d{2})[./-](\d{2})[./-](\d{2})\]/);
  const dateHeader=short&&a.raw.slice(0,900).match(/\b\d{2}(\d{2})[./-](\d{2})[./-](\d{2})\b/);
  const named=short&&dateHeader&&short.slice(1).join('')===dateHeader.slice(1).join('')&&/유저정보|유저 정보|^제목/m.test(a.raw)&&body.length>60;
  const inferred=diaryEvidence9(a.raw);
  if(!log&&!named&&!inferred)continue;
  const selected=log||named?body:inferred;
  stats.fallback++;
  results.push({uid:crypto.randomUUID(),type:'diary',folder:'일기장',mid:a.mid,gid:a.gid,turnId:a.turnId,text:selected,full:a.raw,...dated(selected+'\n'+a.raw)})
 }
 return results
}

function merge(items){
 const rows=read(),excluded=excludedKeys8();let count=0,updated=0;
 for(const r of items){
  if(excluded7(rows,r,excluded))continue;
  const old=rows.find(a=>a.type==='diary'&&((a.mid&&r.mid&&a.mid===r.mid)||(!a.mid&&(a.gid&&[r.mid,r.gid,r.turnId].includes(a.gid)||compact(a.text)===compact(r.text)||compact(a.full||a.text)===compact(r.full)))));
  if(old){
   if(!old.mid){old.mid=r.mid;old.gid=old.gid||r.gid;old.turnId=r.turnId;old.full=old.full||r.full;updated++}
  }else{rows.push(r);count++}
 }
 if(count||updated)write(rows);
 return count
}
async function historyRead(force=false){
 if(run||!valid())return;
 if(!/^[a-f0-9]{24}$/i.test(id))return note('방 주소를 확인할 수 없어요. 화면 수집을 이용해 주세요.');
 const checkpoint='latest6:'+id,prev=GM_getValue(checkpoint,null);
 const task=run={ac:new AbortController()},roomId=id,map=rules(),cursorSet=new Set(),msgs=[];
 const stats={users:0,commands:0,pairs:0};
 const anchor=prev?.parser===9&&prev.rules===JSON.stringify(map)&&!force?prev.mid:null;
 let cursor='',pages=0,err='',complete=false,added=0;
 const active=()=>run===task&&valid()&&roomId===id;
 status='기록을 읽고 있어요';busy(true);note(status);
 try{
  do{
   if(!active())return;
   const url=new URL('https://crack-api.wrtn.ai/crack-gen/v3/chats/'+roomId+'/messages');
   url.searchParams.set('limit','60');
   if(cursor)url.searchParams.set('cursor',cursor);
   const session=document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/)?.[1];
   if(!session){err='로그인 상태를 확인할 수 없어요';break}
   const timer=setTimeout(()=>task.ac.abort(),18000);
   let page;
   try{
    const res=await fetch(url.href,{method:'GET',redirect:'error',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:task.ac.signal,headers:{Accept:'application/json',platform:'web',Authorization:'Bearer '+decodeURIComponent(session)}});
    if(!res.ok){err=res.status===429?'요청이 많아 멈췄어요. 잠시 후 시도하세요':'크랙 응답 '+res.status;break}
    const data=await res.json();page=data?.data??data
   }finally{clearTimeout(timer)}
   if(!active())return;
   if(!Array.isArray(page?.messages)){err='대화 형식을 확인할 수 없어요';break}
   const batch=page.messages;
   if(batch.length>1&&Date.parse(batch[0].createdAt)<Date.parse(batch.at(-1).createdAt))batch.reverse();
   msgs.push(...batch);pages++;
   status='기록 '+msgs.length+'건 읽음 · 창을 닫아도 계속돼요';note(status);
   if(anchor&&batch.some(m=>(m._id||m.id||m.messageId)===anchor)){complete=true;break}
   cursor=page.hasNext===false?'':String(page.nextCursor??'');
   if(!cursor){if(page.hasNext)err='다음 기록 위치를 확인하지 못했어요';else complete=true;break}
   if(!batch.length||cursorSet.has(cursor)||pages>=150){err='추가 조회를 멈췄어요';break}
   cursorSet.add(cursor);
   await new Promise(r=>setTimeout(r,650));
  }while(active())
 }catch{err=task.ac.signal.aborted?'응답 시간이 초과됐어요':'기록 연결에 실패했어요'}
 if(!active())return;
 try{
  const items=entries(msgs,map,stats);
  added=merge(items);
  const first=msgs.find(m=>role9(m)==='user');
  if(complete&&first&&stats.users&&stats.commands===stats.pairs&&(items.length||anchor))GM_setValue(checkpoint,{mid:first._id||first.id||first.messageId,rules:JSON.stringify(map),parser:9});
  
  status=(complete?'수집 완료':err+' · 화면 수집 가능')+' · 신규 '+added+'건';
  if(complete&&!items.length&&!map['일기장']?.length)status='일기장 규칙 꺼짐 · 설정에서 기본 단축키를 복구해 주세요.';
  else if(complete&&!items.length&&!anchor&&stats.commands===0)status='등록된 단축키를 찾지 못했어요. 설정에서 단축키를 확인하세요.';
  else if(complete&&!items.length&&stats.commands&&!stats.pairs)status='단축키에 연결된 답변을 찾지 못했어요'
 }catch{status='처리 또는 저장 실패 · 기존 기록을 확인해 주세요'}
 info=['기록 수집',err,'조회 묶음 '+pages,'메시지 '+msgs.length,'사용자 입력 '+stats.users,'단축키 '+stats.commands,'연결 '+stats.pairs,'본문 인식 '+(stats.fallback||0),'별도 단축키 정보 '+(stats.shortcut||0),'읽을 수 없는 메시지 '+(stats.unreadable||0),'미연결 '+(stats.commands-stats.pairs),'신규 '+added].filter(Boolean).join('\n');
 stop();draw(status)
}
$('history').onclick=()=>historyRead();$('allPages').onclick=()=>{$('prefs').hidden=true;return historyRead(true)};

const counts=new Map();
function badges(){
 for(const link of document.querySelectorAll('a[href*="/episodes/"]')){
  const rid=link.pathname?.match(/\/episodes\/([\w-]+)/)?.[1];
  if(!rid||link.origin!==location.origin||link.closest(group))continue;
  if(!counts.has(rid)){
   const a=GM_getValue('shelf:'+rid,[]);
   counts.set(rid,[a.filter(x=>x.type==='mark').length,a.filter(x=>x.type==='diary').length])
  }
  const [m,d]=counts.get(rid);
  let el=link.querySelector('[data-cs-badge]');
  if(!m&&!d){el?.remove();continue}
  if(!el){el=document.createElement('span');el.dataset.csBadge='';el.style.cssText='display:inline-flex;flex:none;color:#8178c3;gap:2px;align-self:center';link.append(el)}
  if(el.title===m+' 책갈피 · '+d+' 기록')continue;
  el.title=m+' 책갈피 · '+d+' 기록';el.replaceChildren();
  for(const sel of [m&&'mark',d&&'open'].filter(Boolean)){
   const icon=$(sel).firstChild.cloneNode(true);icon.style.cssText='width:14px;height:14px;stroke:currentColor;stroke-width:1.7;fill:none';el.append(icon)
  }
 }
}
badges();setInterval(badges,2400)

sync();setInterval(sync,500);setInterval(updatePins8,600);
})();
