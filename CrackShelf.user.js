// ==UserScript==
// @name         크랙 서재 · 일기장과 책갈피
// @namespace    local.crack.shelf
// @version      0.18.0-beta.4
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
root.innerHTML="<style>\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 20% 20%,var(--glow),transparent 56%),var(--bg);color:var(--ink);font:15px system-ui,sans-serif;min-height:100vh;padding:6vh 3vw;letter-spacing:-.025em}main,footer{max-width:970px;margin:auto}main{border-radius:26px;background:var(--paper);overflow:hidden;box-shadow:0 20px 70px #30305019,0 3px 12px #30305009}header,nav,footer,.line{display:flex;align-items:center;gap:12px}header{padding:21px 26px;border-bottom:1px solid var(--bg)}strong{font-size:19px}svg{height:20px;width:20px;stroke:currentColor;stroke-width:1.65;fill:none;stroke-linejoin:round;stroke-linecap:round;vertical-align:middle}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;padding:9px 12px;border-radius:12px}button:hover{background:var(--bg)}button[aria-pressed=true]{background:var(--paper);color:var(--accent);box-shadow:0 3px 14px #2727450d;font-weight:650}small,footer,time{color:var(--muted);font-size:13px}header small{margin-left:auto}#palette{display:flex;gap:11px}#palette button{width:22px;height:22px;border-radius:50%;padding:0;outline-offset:3px}#palette [aria-pressed=true]{outline:1.5px solid var(--accent)}section{display:grid;grid-template-columns:29% 1fr;min-height:540px}aside{background:color-mix(in srgb,var(--bg) 65%,var(--paper));padding:24px 16px}nav{gap:0;margin-bottom:24px}nav button{flex:1;font-size:14px}#list button{display:block;text-align:left;width:100%;margin:6px 0;padding:15px;line-height:1.8}time{display:block;font-weight:400;font-variant-numeric:tabular-nums}article{padding:38px 8%;min-width:0;display:flex;flex-direction:column}.line{justify-content:space-between}.banner{position:relative;overflow:hidden;padding:25px;border-radius:19px;background:linear-gradient(110deg,var(--bg),var(--glow));isolation:isolate}h1{font-size:clamp(20px,3vw,26px);margin:8px 0 0}.banner small{letter-spacing:.15em;font-size:11px;color:var(--ink)}#copy{white-space:pre-wrap;line-height:2;word-break:keep-all;overflow-wrap:anywhere;margin:27px 3px 36px}article .line:last-child{margin-top:auto;border-top:1px solid var(--bg);padding-top:14px}footer{padding:20px;justify-content:center;flex-wrap:wrap}#mark{color:var(--accent)}button:disabled{opacity:.3;cursor:default}#brand{color:var(--accent)}@media(max-width:680px){section{display:block}body{padding:12px}header{flex-wrap:wrap;padding:16px;gap:8px}aside{padding:10px}nav{margin:0}#list{display:flex;overflow:auto}#list button{flex:none;width:auto;font-size:13px;padding:10px}article{padding:18px}header small{font-size:11px}}\nbody{padding:0;overflow:hidden}\nmain{position:fixed;display:flex;flex-direction:column;max-width:none;container-type:inline-size;border-radius:21px}\nheader{padding:14px 20px;cursor:move;touch-action:none;user-select:none;flex-wrap:wrap;gap:10px}\nheader button{padding:6px}#palette{margin:0 9px}#palette button{height:19px;width:19px}\nsection{min-height:0;flex:1;grid-template-columns:clamp(205px,28%,280px) 1fr;grid-template-rows:minmax(0,1fr)}\naside,article{overflow:auto;min-height:0}\narticle{padding:16px 6% 12px}article>*{flex-shrink:0}\n.banner{padding:9px 17px 10px;border-radius:12px;background:linear-gradient(104deg,var(--bg),var(--glow))}\n.banner small{display:block;font:500 11px/15px system-ui;letter-spacing:.09em}\nh1{font:700 18px/24px system-ui;margin:2px 0 0;letter-spacing:-.04em}\n#copy{margin:22px 2px 28px;line-height:1.9}\nmain.fold section{grid-template-columns:1fr}main.fold aside{display:none}\nfooter{position:fixed;bottom:0;width:100%;max-width:none;padding:8px;font-size:12px;pointer-events:none;z-index:-1}\n.corner{position:absolute;width:20px;height:20px;touch-action:none;z-index:2}\n#se{right:2px;bottom:2px;background:repeating-linear-gradient(135deg,transparent 0 3px,var(--muted) 3px 4px);clip-path:polygon(100% 20%,20% 100%,100% 100%);opacity:.65}\n.max .corner{display:none}#zoom{margin-left:4px}\n@container (max-width:650px){section{display:flex;flex-direction:column}aside{flex:none;padding:6px 12px}nav{margin:0}#list{display:flex;overflow:auto}#list button{white-space:nowrap;padding:6px 10px;margin:3px 0;width:auto}article{flex:1;padding:10px 18px}header{padding:9px 12px;gap:5px}header strong{font-size:16px}#theme,#brand{display:none}#palette{margin-left:auto;gap:9px}#palette button{width:16px;height:16px}}\n@container(max-width:420px){header strong{font-size:14px}#palette{margin-right:0}button{padding:6px}#zoom{margin:0}}\n\n:host{all:initial;position:fixed;right:18px;top:37%;z-index:2147483000;color:var(--ink);font:15px system-ui,sans-serif;letter-spacing:-.025em}\n[hidden]{display:none!important}main{border:1px solid var(--bg);margin:0}header{padding:9px 18px}button:focus-visible{outline:2px solid var(--accent)}\n.tools{display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:7px 15px;font-size:13px;border-top:1px solid var(--bg)}\n.tools button,#whole{background:var(--bg);padding:7px 10px;color:var(--accent);font-size:13px}\n#whole{margin-top:12px;align-self:start}\n#q,select{font:inherit;background:var(--bg);border:0;border-radius:10px;color:inherit;padding:8px;min-width:0}\n#q{flex:1;min-width:100px}select{width:100%;margin-bottom:8px}#note{padding:0 18px 6px;overflow-wrap:anywhere}\n#open,#pin{background:var(--paper);color:var(--accent);border:1px solid var(--glow);box-shadow:0 4px 16px #34326225}\n#open{background:linear-gradient(110deg,var(--paper),var(--glow));font-weight:700;padding:10px 18px;border-radius:24px}\n#pin{position:fixed;padding:6px}#pin:hover{background:var(--bg)}\n#list button,h1{overflow-wrap:anywhere}#list button{line-height:1.55}#list time{margin-bottom:4px}#copy{overflow-wrap:anywhere;tab-size:4}\narticle,aside{overscroll-behavior:contain}article .line:last-child{flex-wrap:wrap}nav{margin-bottom:10px}\n@container(max-width:650px){aside{max-height:30%;overflow:auto}nav{margin:0}#list button{max-width:200px;overflow:hidden;text-overflow:ellipsis}select{margin:3px 0;padding:4px}.tools{padding:4px 8px;gap:3px}.tools button{padding:5px}header{padding:6px}#theme,#brand{display:none}header strong{font-size:13px}#palette{gap:7px}#palette button{height:14px;width:14px}}\n#open{border-radius:50%;width:37px;height:37px;padding:0;background:var(--paper);opacity:.88}#open:hover{opacity:1}\n#open.working:after{content:\"\";position:absolute;inset:-2px;border:2px solid var(--glow);border-top-color:var(--accent);border-radius:50%;animation:spin 1s linear infinite}\n@keyframes spin{to{transform:rotate(360deg)}}\n#history,#cancel{background:var(--accent);color:var(--paper)}\n#list button{overflow-wrap:anywhere;white-space:normal}#list time{font-weight:650;color:var(--accent)}\n#copy{white-space:pre-wrap}#note{font-size:12px}\n#open{display:grid;place-items:center;line-height:0;width:38px;height:38px}#open svg{display:block;width:20px;height:20px;margin:0}\nheader strong{margin-right:auto}article{padding:14px clamp(10px,3%,32px);align-items:center}\narticle>*{width:100%;max-width:860px;min-width:0}#copy{margin:12px auto;padding:clamp(12px,3%,24px);background:color-mix(in srgb,var(--bg) 43%,var(--paper));border-radius:13px;overflow-wrap:anywhere;word-break:normal;line-height:1.85}#whole{align-self:center}\n#more,#apply6{color:var(--paper);background:var(--accent)}\n#prefs{position:absolute;inset:0 0 0 auto;width:min(100%,475px);overflow:auto;background:var(--paper);padding:20px;box-shadow:-10px 0 38px #2e314024;z-index:4;font-size:14px;overscroll-behavior:contain}\n#prefs h3{font-size:15px;margin:20px 0 6px}#prefs p{color:var(--muted);line-height:1.6}\n#prefs button{font-size:13px;padding:7px 10px}#prefs #palette button{padding:0}\n#ruleList .line{gap:4px;padding:8px 0;border-bottom:1px solid var(--bg)}#ruleList span{flex:1;overflow-wrap:anywhere}\n#form{background:var(--bg);padding:14px;border-radius:14px;margin:14px 0}\n#form input{display:block;width:100%;color:inherit;background:var(--paper);font:inherit;border:none;border-radius:8px;padding:9px;margin:5px 0 10px}\n#form small{display:block;margin:8px 0}#feedback{font-size:13px;color:var(--accent);margin-top:8px;overflow-wrap:anywhere}\n#debug{white-space:pre-line;line-height:1.7;padding:12px}summary{cursor:pointer}\n#prefs #theme{display:block;margin:0}#prefs #palette{margin:6px}\n#more{margin-left:auto;background:var(--bg);color:var(--accent);font-weight:700}#prefs details{margin:16px 0;padding:12px;border-radius:12px;background:var(--bg)}#prefs summary{font-weight:600}#prefs #methods button,#trashList button{background:var(--paper);color:var(--accent)}\n#trashList span{flex:1;overflow-wrap:anywhere}#trashList .line{padding:10px 0;font-size:13px}aside .tools{padding:4px 0;gap:1px}aside .tools button{padding:5px 6px}#selection{display:flex;flex-wrap:wrap}#list input{margin:0 6px 0 0;pointer-events:none;accent-color:var(--accent)}\n#copy.cards,#copy.book{white-space:normal}#copy.cards{display:grid;grid-template-columns:minmax(0,1fr);gap:13px;padding:12px}\n#copy p,#copy h4,#copy pre{margin:0;white-space:pre-wrap;min-width:0}\n#copy.cards p,#copy.cards h4,#copy pre{background:var(--paper);padding:12px 16px;border-radius:12px;border:1px solid var(--glow)}\n#copy.book p,#copy.book h4{margin-bottom:1em}#copy em{color:var(--muted);font-style:normal}#copy strong{font-size:1em}\n#copy code,#copy pre{font-family:Consolas,'Liberation Mono',monospace;letter-spacing:normal;font-variant-ligatures:none;tab-size:4}\n#copy code{padding:1px 4px;background:var(--bg);border-radius:5px;white-space:pre-wrap}\n#copy pre{white-space:pre;overflow:auto;line-height:1.55;font-size:.94em}#copy pre.soft{white-space:pre-wrap;overflow-wrap:anywhere}#copy.raw{font-family:monospace;letter-spacing:normal;white-space:pre-wrap}\n/* Reading preferences and touch-size layouts */\narticle.book-reader>*{max-width:740px}\n#copy{--reading-font:system-ui,sans-serif;--reading-leading:1.85;--reading-gap:1.1em;--reading-padding:20px;font-family:var(--reading-font);line-height:var(--reading-leading);letter-spacing:0;word-break:keep-all;overflow-wrap:anywhere}\n#copy.book{background:color-mix(in srgb,var(--paper) 94%,var(--bg));padding:var(--reading-padding);border-radius:10px;border:1px solid color-mix(in srgb,var(--glow) 45%,var(--paper));box-shadow:0 2px 9px #15172c06}\n#copy.book p,#copy.book h4{margin:0 0 var(--reading-gap);white-space:pre-wrap;overflow-wrap:anywhere;word-break:keep-all}\n#copy.book p:last-child,#copy.book h4:last-child{margin-bottom:0}\n#copy.book h4{font-weight:650;font-size:1em;letter-spacing:.015em;color:var(--accent)}\n#copy.book pre{background:color-mix(in srgb,var(--paper) 70%,var(--bg));margin:0 0 var(--reading-gap);padding:10px 12px;border:0;border-left:2px solid var(--glow);border-radius:6px;max-width:100%;font-size:.84em;white-space:pre;overflow:auto}\n#copy.book .reading-divider{border:0;border-top:1px solid var(--glow);margin:1.2em 0}\n#copy .translation{display:block;margin-top:.22em;font-size:.93em;color:var(--muted);line-height:inherit}\n#copy.book .log-heading{margin:1.3em 0 .7em;color:var(--accent);font-weight:650}\n#copy.raw{font-family:Consolas,'Liberation Mono',monospace;white-space:pre-wrap;word-break:normal}\n#copy.cards{padding:calc(var(--reading-padding) * .6);gap:calc(var(--reading-gap) * .65)}\n#copy.cards pre{word-break:normal}\n#readingSettings label{display:block;font-size:13px;color:var(--muted);margin:10px 0 3px}\n#readingSettings select{font-size:14px;padding:9px;margin:0}\n#readingSettings .tools{padding:8px 0 0;border:0}\n#trashList .line{flex-wrap:wrap;gap:6px}\n#trashList .line span{flex:1 0 100%}\n#trashList .danger,#emptyTrash{color:#a74545;background:color-mix(in srgb,#d48c8c 16%,var(--paper))}\n#emptyTrash:disabled{opacity:.45}\n#trashTools{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}\n#clearExcluded{background:var(--paper);color:var(--accent)}\n#focus,#foldLabel{display:none}\n#list .entry-preview{display:block;font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis}\n#list .mobile-date{display:none}\n#sizeLabel{display:none}\n#touchPins{position:fixed;inset:0;pointer-events:none}\n.touch-pin{position:fixed;display:grid;place-items:center;width:40px;height:40px;padding:0;border:1px solid var(--glow);border-radius:12px;background:var(--paper);color:var(--accent);box-shadow:0 2px 8px #2a28471a;pointer-events:auto;touch-action:manipulation;opacity:.93}\n.touch-pin svg{display:block;width:19px;height:19px;margin:0}\nmain.mobile{border-radius:20px 20px 14px 14px;box-shadow:0 -8px 40px #20203724,0 3px 12px #20203716}\nmain.mobile .corner,main.mobile #reset,main.mobile #brand{display:none}\nmain.mobile header{cursor:default;touch-action:auto;padding:6px 9px;gap:5px;flex-wrap:nowrap;min-height:48px}\nmain.mobile header strong{font-size:16px;white-space:nowrap}\nmain.mobile header button{min-width:40px;min-height:40px;padding:6px}\nmain.mobile #fold{display:flex;align-items:center;gap:4px;font-size:12px;color:var(--accent);white-space:nowrap}\nmain.mobile #foldLabel{display:inline}\nmain.mobile #zoom{display:flex;align-items:center;justify-content:center;gap:4px;font-size:12px;white-space:nowrap;background:var(--bg);margin:0;padding:6px 8px}\nmain.mobile #sizeLabel{display:inline}\nmain.mobile>.tools{padding:5px 9px;gap:5px}\nmain.mobile>.tools button{min-height:36px;font-size:12px;padding:6px 9px}\nmain.mobile #q{font-size:16px;min-width:72px;flex-basis:85px;padding:7px 8px}\nmain.mobile #note{padding:2px 12px 5px;font-size:11px;line-height:1.35;max-height:3em;overflow:hidden}\nmain.mobile section{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden}\nmain.mobile aside{flex:none;display:flex;flex-direction:column;max-height:40%;padding:4px 9px 6px;gap:3px;overflow:auto}\nmain.mobile nav{margin:0;gap:3px}\nmain.mobile nav button{min-height:34px;padding:5px}\nmain.mobile aside .tools{padding:0;min-height:25px;flex-wrap:wrap;border:0}\nmain.mobile aside .tools button{font-size:12px;padding:4px 8px}\nmain.mobile #list{display:flex;overflow-x:auto;overflow-y:hidden;flex-shrink:0;gap:6px;padding:3px 0 5px;scrollbar-width:thin;overscroll-behavior-inline:contain}\nmain.mobile #list button{display:flex;flex-direction:column;justify-content:center;min-width:84px;max-width:144px;min-height:54px;padding:6px 10px;margin:0;line-height:1.25;border:1px solid transparent;flex:none;gap:2px;text-align:left}\nmain.mobile #list button[aria-pressed=true]{border-color:var(--glow);box-shadow:none}\nmain.mobile #list button.dated time,main.mobile #list button.dated .entry-preview{display:none}\nmain.mobile #list .mobile-date{display:flex;flex-direction:column;gap:2px}\nmain.mobile #list .mobile-date strong{font-size:17px;line-height:1.25;color:var(--accent);font-variant-numeric:tabular-nums}\nmain.mobile #list .mobile-date small{font-size:10px}\nmain.mobile #list button:not(.dated) time{font-size:12px;margin:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\nmain.mobile #list button:not(.dated) .entry-preview{font-size:11px;max-width:100%;white-space:nowrap}\nmain.mobile #list input{align-self:start}\nmain.mobile article{flex:1;overflow:auto;min-height:0;padding:7px 10px 12px;align-items:stretch}\nmain.mobile article>*{max-width:none}\nmain.mobile article>.line:first-child{gap:3px;flex-wrap:nowrap}\nmain.mobile article>.line:first-child>div{display:flex;align-items:center;gap:2px}\nmain.mobile article>.line:first-child button{min-height:36px;padding:5px 7px}\nmain.mobile .banner{padding:10px 12px;border-radius:10px}\nmain.mobile .banner h1{font-size:17px;line-height:1.4}\nmain.mobile .banner small{font-size:10px}\nmain.mobile #copy{margin:9px 0 17px;padding:var(--mobile-reading-padding,var(--reading-padding));border-radius:8px;max-width:100%;overflow-wrap:anywhere}\nmain.mobile #copy.cards{padding:4px;background:transparent}\nmain.mobile #copy.cards p,main.mobile #copy.cards h4{padding:10px 12px}\nmain.mobile #copy.cards pre{padding:9px;font-size:.85em}\nmain.mobile #copy.book pre{padding:8px 9px;font-size:.8em}\nmain.mobile #whole{font-size:12px;margin-top:7px}\nmain.mobile #focus{display:inline-block;color:var(--accent);font-size:12px}\nmain.mobile #prefs{padding:14px;max-width:100%}\nmain.mobile #prefs button{min-height:36px}\nmain.mobile #form input,main.mobile #prefs select{font-size:16px}\nmain.mobile.fold aside{display:none}\n\nmain.mobile.fold article{padding-top:5px}\nmain.mobile.fold #focus{display:none}\nmain.mobile.max{border-radius:13px}\n@media(pointer:coarse){#open{width:44px;height:44px}}\nmain.mobile.fold.collecting>.tools:first-of-type{display:flex}\nmain.mobile.fold.collecting #note{display:block}\n#open{position:relative;z-index:3}\n#touchPins{z-index:1}\nmain{z-index:4}\nmain.mobile #list button:not(.dated) .entry-preview:empty{display:none}\n@media(max-width:360px){main.mobile header strong{font-size:14px}main.mobile #fold{font-size:11px;gap:2px}main.mobile #zoom{font-size:11px;gap:3px}main.mobile #fold svg,main.mobile #zoom svg{width:17px;height:17px}}\n/* Thumb-accessible reading controls and vertical sheet dragging. */\n#dragGrip{display:none}\n#bottomFold,.short-label{display:none}\n#bottomTools{flex-shrink:0}\n#readerToggle[aria-expanded=true],#bottomFold[aria-expanded=false]{background:var(--accent);color:var(--paper)}\n#readerPanel{flex-shrink:0;max-height:40%;overflow:auto;overscroll-behavior:contain;background:var(--paper);border-top:1px solid var(--glow);padding:8px 14px;min-height:0}\n#readerPanel .read-head{display:flex;align-items:center;gap:8px;margin-bottom:6px;justify-content:space-between}\n#readerPanel .read-head strong{font-size:14px;white-space:nowrap}\n#readerPanel .read-head button,#readerPanel #resetReading{padding:6px 9px;background:var(--bg);color:var(--accent);font-size:12px;border-radius:8px}\n#readerPanel .read-size{display:flex;align-items:center;gap:4px;margin-left:auto}\n#quickFontSize{font-size:11px;font-variant-numeric:tabular-nums;min-width:29px;text-align:center}\n#readingSettings{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px 10px;align-items:end}\n#readingSettings .read-field{min-width:0}\n#readingSettings label{margin:0 0 3px;font-size:11px}\n#readingSettings select{width:100%;padding:5px 6px;min-height:30px;font-size:13px}\n#readingSettings .read-extra{display:flex;align-items:center;justify-content:space-between;gap:5px}\n#readingSettings .read-extra label{display:flex;align-items:center;gap:3px;margin:0}\n#copy.cards p,#copy.cards h4{padding:calc(var(--reading-padding) * .58) calc(var(--reading-padding) * .8)}\n#copy pre{line-height:var(--reading-leading)}\nmain.mobile:not(.max) header{touch-action:none;cursor:grab}\nmain.mobile:not(.max) #dragGrip{display:inline-block;font-size:17px;margin-right:5px;color:var(--muted);vertical-align:middle;letter-spacing:0}\nmain.mobile #dragTitle{min-width:0;flex:1}\nmain.mobile #fold,main.mobile #focus{display:none}\nmain.mobile #readerPanel{max-height:42%;padding:7px 9px}\nmain.mobile #readingSettings{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 8px}\nmain.mobile #readingSettings select{font-size:16px;min-height:34px;padding:4px 5px}\nmain.mobile #readingSettings .read-extra{flex-wrap:wrap}\nmain.mobile #bottomTools{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px;padding:5px 7px}\nmain.mobile #bottomTools button{min-height:40px;padding:6px 7px;font-size:12px;white-space:nowrap}\nmain.mobile #bottomFold{display:flex;align-items:center;gap:3px}\nmain.mobile #bottomFold svg{width:15px;height:15px;margin:0}\nmain.mobile #bottomTools #more{margin-left:0}\nmain.mobile #bottomTools .wide-label{display:none}\nmain.mobile #bottomTools .short-label{display:inline}\nmain.mobile #bottomTools #actions{flex-basis:100%;display:flex;justify-content:flex-end;gap:4px}\nmain.mobile #copy.cards{padding:calc(var(--mobile-reading-padding) * .4)}\nmain.mobile #copy.cards p,main.mobile #copy.cards h4{padding:calc(var(--mobile-reading-padding) * .6 + 4px) calc(var(--mobile-reading-padding) + 2px)}\nmain.mobile #copy.book pre{padding:calc(var(--mobile-reading-padding) * .5 + 3px)}\nmain.mobile #prefs #palette button{min-height:22px;width:22px;height:22px}\n@media(max-width:350px){main.mobile #bottomTools button{font-size:11px;padding:5px 6px}main.mobile #bottomFold svg{display:none}}\n\nmain:not(.mobile) #resetMobilePos{display:none}\n#shelfRelease{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 10px;margin-top:20px;padding-top:14px;border-top:1px solid var(--glow)}\n#shelfRelease small{font-size:12px;white-space:nowrap}\n#shelfRelease a{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:8px 12px;border-radius:12px;background:var(--bg);color:var(--accent);text-decoration:none;white-space:nowrap;font-size:13px;font-weight:600}\n#shelfRelease a:hover{background:var(--glow)}\n#shelfRelease a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n\nmain.mobile #bottomFold{flex:none;align-self:stretch;justify-content:center;border-radius:0;min-height:34px;border-block:1px solid var(--glow);font-size:12px}\nmain.mobile:not(.max) header{min-height:56px;padding-block:0}\nmain.mobile:not(.max) #dragTitle{display:flex;align-items:center;min-height:52px;align-self:stretch;user-select:none}\nmain.mobile:not(.max) #dragGrip{font-size:22px}\narticle,main.mobile article>*{min-width:0;max-width:100%;overflow-wrap:anywhere}\n#copy.book,#copy.cards{min-width:0;max-width:100%}\n#copy.book pre,#copy.book code,#copy.cards pre.soft{white-space:pre-wrap;overflow-wrap:anywhere;word-break:normal;max-width:100%;font:inherit;letter-spacing:inherit}\n#copy.cards p,#copy.cards pre.soft{line-height:max(1.55em,var(--reading-leading) * 1em);color:inherit}\n#copy.cards pre.soft{border-left:3px solid var(--glow)}\nmain.mobile #copy.cards pre.soft{font-size:1em;padding:12px 14px}\n#copy.cards em{color:inherit;font-style:italic}\n\n#shelfRelease [hidden],#quote93[hidden]{display:none!important}\n#rules.available93::after{content:'';display:inline-block;background:var(--accent);width:7px;height:7px;border-radius:50%;margin-left:4px}\n#quote93{position:fixed;z-index:2147483647;pointer-events:auto;background:var(--accent);color:var(--paper);border-radius:20px;font-size:14px;padding:10px 16px;box-shadow:0 2px 10px #14133830;touch-action:manipulation}\n#bottomTools{display:flex;justify-content:space-between}\n#copy.cards{display:block;background:var(--bg)}\n#copy.cards .journal93{border:1px solid var(--glow);border-radius:14px;padding:var(--reading-padding);background:var(--paper);overflow-wrap:anywhere}\nmain.mobile #copy.cards .journal93{padding:calc(var(--mobile-reading-padding) + 5px)}\n#copy.cards .journal93 .journalHead{border-bottom:1px dashed var(--accent);padding-bottom:.7em;margin-bottom:1em;display:flex;flex-wrap:wrap;gap:.45em;align-items:center}\n.journalHead strong{color:var(--accent);flex-basis:100%}\n.journalHead span{border-radius:8px;padding:3px 9px;background:var(--bg);font-size:.89em;white-space:pre-wrap}\n#copy.cards .journal93 :is(p,h4,pre){border:0;border-radius:0;background:none;padding:0;margin:0 0 var(--reading-gap);font:inherit;white-space:pre-wrap;overflow-wrap:anywhere}\n#copy.cards .journal93 h4{font-weight:650;color:var(--accent)}\n#copy.cards .journal93 .special93{background:var(--bg);border-radius:8px;padding:.7em}\n#copy.cards .journal93 hr{border:none;border-top:1px dashed var(--glow)}\n\nmain #fold,main.mobile #fold,[hidden]{display:none!important}\n#nav10,#manage10,#selection,#footer10,#meta10,#index10,#themes10>div{display:flex;align-items:center;gap:6px;flex:none}\n#nav10,#manage10,#selection,#footer10,#index10{padding:3px 12px;border-bottom:1px solid var(--bg)}\n#nav10 button,#themes10 button{flex:1}\n#nav10 button{border-radius:0;color:var(--muted);border-bottom:2px solid transparent}\n#nav10 button[aria-pressed=true]{border-color:var(--accent);color:var(--accent);font-weight:650}\n#nav10 button,#index10 button,#manage10 button,#footer10 button,#selection button,#meta10 button{min-height:36px;padding:6px 9px;font-size:13px;white-space:nowrap}\n#manage10,#footer10,#selection{justify-content:space-between}\n#footer10,#selection{border-bottom:0;border-top:1px solid var(--bg);padding:5px 12px}\n#count10{margin-right:auto;color:var(--muted);font-size:13px}\n#go,#batch,#all10,#toDiary,#selectAll{color:var(--accent)}\n#bulk{background:#a63847;color:white;padding-inline:18px!important}\n#index10{flex-wrap:wrap;gap:2px;background:color-mix(in srgb,var(--bg) 44%,var(--paper))}\n#dates10{flex:1;display:flex;min-width:0;gap:3px;overflow:auto;scrollbar-width:thin}\n#dates10 button{flex:none;font-variant-numeric:tabular-nums}\n#dates10 [aria-pressed=true],#themes10 [aria-pressed=true]{background:var(--accent);color:var(--paper)}\n#dates10 button small{font-size:10px;margin-right:4px;color:inherit}\n#index10 #folder{max-width:110px;font-size:12px;margin:0}\nmain.fold #dates10{display:none}\nmain #index10 #bottomFold{display:flex;flex:0 0 100%;justify-content:center;min-height:30px;border:0;background:none;color:var(--accent);font-size:12px;padding:3px}\nmain.fold #index10 #bottomFold{flex:1;order:-1}\nmain #results10,main.mobile #results10{display:block;overflow:auto;flex:1;max-height:none;min-height:0;padding:0 18px;white-space:normal;overscroll-behavior:contain}\n#results10 .entry10{padding:15px 0;border-bottom:1px solid var(--glow);max-width:760px;margin:auto;overflow-wrap:anywhere;line-height:1.65}\nmain #results10 .entry10 button{display:block;width:100%;padding:0;margin:0;background:transparent;color:inherit;border-radius:0;text-align:left;white-space:normal;font-size:14px;line-height:1.65}\n#results10 .entry10 b{font-size:13px;color:var(--accent);font-weight:600}\n#results10 .entry10 p{margin:6px 0 0;white-space:pre-wrap;font-size:14px}\n#results10 .entry10 input{width:17px;height:17px;vertical-align:middle;accent-color:var(--accent);margin-right:10px}\nmain #results10 .entry10 .jump10{margin-left:auto;width:auto;color:var(--accent);min-height:35px;font-size:13px}\n#reader10,main.mobile #reader10{display:block;flex:1;overflow:auto;min-height:0;overscroll-behavior:contain;padding:0}\n#reader10 #page10{width:100%;max-width:720px;margin:auto;padding:12px clamp(16px,5%,38px) 28px;min-height:100%;--tone:var(--accent);--rule:color-mix(in srgb,var(--tone) 26%,transparent)}\n#reader10 #meta10{padding:0 0 6px;border-bottom:1px solid var(--rule);margin-bottom:18px}\n#meta10 #date{color:var(--muted);font:12px/1.6 system-ui;letter-spacing:.02em;flex:1;min-width:0;overflow-wrap:anywhere}\n#readerToggle{font-family:Georgia,serif;font-size:18px!important}\n#leaf{font:400 15px/1.8 var(--body10);color:var(--ink);overflow-wrap:anywhere;letter-spacing:normal;white-space:normal;user-select:text}\n#leaf.raw{white-space:pre-wrap}\n#leaf p,#leaf blockquote,#leaf h4,#leaf pre,#leaf figure{margin:0 0 .94em}\n#leaf p,#leaf blockquote{white-space:pre-wrap}\n#leaf .english10{font-size:.94em;color:color-mix(in srgb,var(--ink) 78%,var(--paper));margin-bottom:4px}\n#leaf h4{font:500 1.18em/1.45 Georgia,var(--body10);margin:1.35em 0 .65em;letter-spacing:-.015em}\n#leaf h4:first-child{margin-top:0}\n#leaf strong{font:600 1em var(--body10)}\n#leaf .label10{color:var(--tone);font:600 .83em/1.6 system-ui;letter-spacing:.04em;border-bottom:1px solid var(--rule);padding:7px 0;margin:1.45em 0 .75em}\n#leaf .sub10{display:block;font:400 .91rem/1.65 var(--body10);letter-spacing:normal;color:var(--ink);margin-top:4px}\n#leaf .label10 .sub10,#leaf h4 .sub10{font-size:.84em}\n#leaf .label10 .sub10{font-size:1.1em}\n#leaf blockquote,#leaf .ps10{padding:10px 14px;border-left:2px solid var(--tone);background:color-mix(in srgb,var(--tone) 6%,transparent)}\n#leaf .ps10{margin-top:18px}\n#leaf .tasks10{margin:14px 0 24px}\n#leaf .task10{display:flex;gap:11px;align-items:baseline;border-bottom:1px solid var(--rule);padding:9px 0}\n#leaf .task10 i{font:14px/15px system-ui;flex:none;text-align:center;width:17px;height:17px;border:1px solid currentColor;color:var(--tone);border-radius:3px}\n#leaf .task10 .failed10{color:#be6069}\n#leaf figure{text-align:center;margin:20px 0}\n#leaf figure svg{width:auto;max-width:100%;height:65px;color:var(--tone)}\n#leaf figcaption{font:12px/1.6 system-ui;color:var(--muted)}\n#leaf pre{font:13px/1.3 Consolas,\"Courier New\",monospace;white-space:pre;overflow:auto;max-width:100%;text-align:left;display:inline-block;vertical-align:middle}\n#leaf .attachment10{font:13px/1.65 system-ui;white-space:pre-wrap}\n#leaf hr{border:0;border-top:1px solid var(--rule);margin:16px 0}\n#page10.dot10{--tone:var(--accent);background:radial-gradient(var(--rule) .65px,transparent .9px) 0 0/15px 15px}\n#page10.dot10 :is(.tasks10,blockquote,.ps10){position:relative;background:var(--paper);border:1px solid var(--rule);box-shadow:3px 3px var(--rule);padding:14px;margin:24px 3px 20px 0}\n.dot10 .tasks10:before{content:\"\";position:absolute;width:70px;height:15px;left:38%;top:-8px;background:var(--rule);transform:rotate(-4deg)}\n#page10.dot10 h4{font-family:system-ui}\n#page10.ink10{--tone:color-mix(in srgb,#a48155 68%,var(--ink));background:color-mix(in srgb,#d4b271 10%,var(--paper))}\n#page10.ink10 #meta10{border-bottom:3px double var(--rule)}\n#page10.ink10 .label10{font:italic 1.09em Georgia,var(--body10)}\n#page10.ink10 .task10{border-bottom-style:dotted}\n#themes10{grid-column:1/-1}\n#themes10 button{padding:9px 4px;font-size:13px}\n#themes10 button:before{content:\"\";display:block;margin:0 auto 6px;width:38px;height:32px;border-radius:3px;border:1px solid #ccc;background:#fafafa}\n#themes10 #dot10:before{background:radial-gradient(#999 1px,transparent 1px) 0 0/7px 7px #fcf9ff}\n#themes10 #ink10:before{background:repeating-linear-gradient(#fff5df 0 7px,#d7c6ac 7px 8px)}\nmain #readerPanel{position:absolute;bottom:0;left:0;right:0;z-index:15;background:var(--paper);max-height:88%;overflow:auto;box-shadow:0 -8px 32px #16162b20}\nmain #note:empty{display:none}\n@container(max-height:520px){#nav10 button,#index10 button,#footer10 button{min-height:29px;padding-block:2px}}\n\n#page10 #whole{display:block;margin:16px auto 0}\n#reader10 #page10.dot10{--rule:color-mix(in srgb,var(--accent) 20%,transparent)}\n#reader10 #page10.ink10{--tone:color-mix(in srgb,#a48155 60%,var(--ink))}\nmain.mobile #readerPanel{max-height:90%}\nmain.mobile.short10 header{padding-block:0;min-height:38px}\nmain.mobile.short10 #dragTitle{min-height:36px}\nmain.short10 #nav10,main.short10 #index10,main.short10 #footer10{padding-block:0}\nmain.short10 #index10 #bottomFold{flex:0 0 auto;font-size:11px}\nmain.short10 #nav10 button,main.short10 #footer10 button,main.short10 #index10 button{min-height:28px;padding:3px 5px}\nmain.short10 #index10 #folder{max-width:72px}\nmain.short10 #reader10 #page10{padding-top:1px}\nmain.short10 #reader10 #meta10{margin-bottom:7px}\nmain.short10 #note:not(:empty){max-height:16px;overflow:auto}\nmain.short10:not(.collecting) #note:empty{display:none}\n#reader10 #page10 #leaf .task10 div{min-width:0}\n#leaf .task10 div,#leaf .sub10{overflow-wrap:anywhere}\n#results10 .entry10 button{max-width:100%}\n\n#reader10:has(>#page10.ink10){background:#f3eee5}\n#reader10[data-night=\"1\"]:has(>#page10.ink10){background:#211d19}\n#reader10 #page10.ink10{--paper:#fcf7ec;--bg:#efe5d3;--ink:#362c23;--muted:#74614e;--accent:#805126;--tone:var(--accent);--rule:color-mix(in srgb,var(--tone) 28%,transparent);background:var(--paper);color:var(--ink)}\n#reader10[data-night=\"1\"] #page10.ink10{--paper:#2c241f;--bg:#40342b;--ink:#f3e6d1;--muted:#ccbba6;--accent:#e4b77f}\n#leaf .en101{display:block;font-size:.94em;line-height:1.58;color:color-mix(in srgb,var(--ink) 82%,var(--paper));margin-bottom:.22em}\n#leaf p{margin-bottom:.78em}\n#leaf figure{margin:1em 0;max-width:100%}\n#leaf figure pre{margin:0;line-height:1.18;letter-spacing:0;white-space:pre;overflow-wrap:normal;word-break:normal;font-variant-ligatures:none;tab-size:4}\n#leaf .attachment10{overflow-wrap:anywhere}\n\n#desk11{display:contents}main #markPane11{display:none}.excerpt11{display:none}\n#reader10[data-night=\"1\"]:has(>#page10.ink10){background:#201f27}\n#reader10[data-night=\"1\"] #page10.ink10{--paper:#25242b;--bg:#37343e;--ink:#ede7de;--muted:#c4bcc0;--accent:#d5bc99}\n#leaf .frame11{padding:12px 16px;margin:1em 0;border:1px solid var(--rule);border-radius:7px;white-space:normal}\n#leaf .frame11 p{margin:5px 0}#leaf .frame11 b{color:var(--tone)}\n#leaf .meta11{font-size:.89em;display:flex;gap:10px;margin:4px 0;line-height:1.55}\n.meta11 b{min-width:4em;color:var(--tone)}\n#leaf figure figcaption{white-space:pre-line;font-size:.94em;color:var(--ink)}\n@container (min-width:780px){\nmain:not(.fold) #desk11:has(#index10:not([hidden])),main #desk11.marks11:has(.entry10){display:grid;grid-template-columns:clamp(230px,29%,320px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);flex:1;min-height:0}\nmain:not(.fold) #desk11 #index10:not([hidden]){display:flex;flex-direction:column;flex-wrap:nowrap;align-items:stretch;min-height:0;padding:10px;border-right:1px solid var(--glow)}\nmain:not(.fold) #desk11 #dates10{flex-direction:column;min-height:0;overflow:auto}\nmain:not(.fold) #desk11 #dates10 button{text-align:left;border-radius:9px;padding:10px 12px;font-size:14px;width:100%;white-space:normal}\nmain:not(.fold) #desk11 #dates10 button small{font-size:12px}\nmain:not(.fold) #desk11 #dates10 button[aria-pressed=true],#desk11 .entry10.active11{color:var(--accent);background:var(--glow)}\nmain:not(.fold) #dates10 .excerpt11{display:block;line-height:1.5;font-size:13px;color:var(--ink);font-weight:400;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\nmain:not(.fold) #desk11 #bottomFold{flex:0 0 auto}\nmain #desk11.marks11:has(.entry10){grid-template-rows:auto minmax(0,1fr)}\n.marks11 #manage10{grid-column:1/-1}\nmain #desk11.marks11 #results10{padding:0 8px;border-right:1px solid var(--glow)}\n.marks11 .entry10{padding:10px!important;border-radius:8px}\n.marks11 .entry10 .line{display:none!important}\n.marks11 .entry10 p{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\nmain #desk11.marks11:has(.entry10) #markPane11{display:block;overflow:auto;min-height:0;padding:24px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.85}\n#markPane11 button{margin:0 0 15px;display:block}\n}\n#reader10 #page10 #meta10{position:sticky;top:0;z-index:4;background:var(--paper);padding:5px 0;isolation:isolate}\n#reader10 #page10{padding-top:0}\n#page10 #leaf:not(.raw) p,#page10 #leaf .ko101,#page10 #leaf figcaption{word-break:keep-all;overflow-wrap:anywhere;line-height:1.65}\n#page10 #leaf .en101{display:block;font-size:.9em;line-height:1.55;margin:0 0 .24em;color:color-mix(in srgb,var(--ink) 78%,var(--paper));word-break:normal}\n#page10 #leaf .ko101{display:block}\n#leaf .art13{--pink:var(--paper);--blue:var(--paper);--gold:var(--paper);position:relative}\n#page10 #leaf .art13 svg{display:block;width:100%;max-width:260px;height:auto;margin:0 auto 6px;fill:none;stroke:var(--ink);stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round}\n#leaf .art13 .hatch{opacity:0}\n#page10.dot10 #leaf .art13{--pink:#fa9a89;--gold:#ffd264;--blue:#a2d5cc;margin:24px 5px;padding:12px 6px;background:var(--paper);box-shadow:0 3px 8px #55331c26;transform:rotate(-1deg)}\n#page10.dot10 .art13:before{content:'';position:absolute;top:-8px;left:38%;width:24%;height:17px;background:repeating-linear-gradient(45deg,#f7cf93ba 0 5px,#ffe3abba 5px 10px);transform:rotate(4deg)}\n#page10.ink10 #leaf .art13{--pink:var(--bg);--gold:var(--rule);--blue:var(--bg)}\n#page10.ink10 #leaf .art13 svg{stroke-width:1.45;stroke:var(--tone)}\n#page10.ink10 #leaf .art13 .hatch{opacity:.65}\n#page10.ink10 #leaf:not(.raw){background-image:repeating-linear-gradient(transparent 0 27px,color-mix(in srgb,var(--tone) 7%,transparent) 27px 28px)}\n#leaf figure pre{display:inline-block;text-align:left;max-width:100%;overflow:auto}\nmain #prefs{z-index:30}main #reader10{isolation:isolate;scroll-padding-top:54px;container-type:inline-size}\n#reader10 #page10 #leaf.journal14{line-height:1.68;word-break:keep-all;overflow-wrap:anywhere}\n#page10 #leaf.journal14 .body14{margin:.93em 0;line-height:1.68}\n#page10 #leaf.journal14 .ko101{line-height:inherit}\n#page10 #leaf.journal14 .en101{font-size:.875em;line-height:1.52;margin:.3em 0 0;word-break:normal;color:color-mix(in srgb,var(--ink) 77%,var(--paper))}\n#page10 #leaf.journal14 .heading14{font:600 1em/1.48 var(--body10);color:var(--tone);text-wrap:balance;margin:1.1em 0 .6em}\n#leaf .heading14 span{display:inline-block;max-width:100%;white-space:pre-wrap;vertical-align:top}\n#leaf .heading14 span:nth-child(even){display:inline}\n#leaf.journal14 .meta11{font-size:.86em;line-height:1.55}\n#leaf.journal14 .meta11 b{min-width:3em;color:var(--tone)}\n#page10 #leaf.journal14 .task10 .body14,#page10 #leaf.journal14 .cell14 .body14{margin:0}\n#leaf .grid14{margin:1em 0;border:1px solid var(--rule);border-radius:10px;overflow:hidden}\n#leaf .band14{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid var(--rule)}\n#leaf .band14:first-child{border:0;color:var(--tone);font-weight:600}\n#leaf .cell14{padding:.7em;font-size:.94em}\n#leaf .cell14:nth-child(2){background:color-mix(in srgb,var(--tone) 7%,transparent)}\n#leaf .cell14 b{display:none}\n#leaf .cell14{min-width:0;overflow-wrap:anywhere;padding:.62em}#leaf .score16{margin:.8em 0;padding:.85em;border:1px solid var(--rule);border-radius:10px}#leaf .score16 strong{display:block;color:var(--tone);margin-bottom:.45em}#leaf .score16 .body14{margin:.3em 0}\n#page10.ink10 #leaf.journal14{background-image:none}\n#page10.ink10 #leaf.journal14 .body14:not(.quote),#page10.ink10 #leaf.journal14 .ko101,#page10.ink10 #leaf.journal14 .en101{background:repeating-linear-gradient(transparent 0 calc(1lh - 1px),color-mix(in srgb,var(--tone) 10%,transparent) calc(1lh - 1px) 1lh)}\n#page10.ink10 #leaf.journal14 .body14:has(.ko101){background:none}\n#leaf.journal14 figure{margin:1em 0;max-width:100%}\n#leaf.journal14 figure pre{font-size:clamp(10px,var(--fit14,13px),14px);white-space:pre;overflow:auto;max-width:100%}\n#leaf.journal14 figure summary{cursor:pointer;font-size:12px;color:var(--muted)}\n#leaf.journal14 figure figcaption{font-size:.86em;line-height:1.52}\nmain.mobile header,main.mobile #nav10,main.mobile #index10,main.mobile>.tools{padding-block:3px}\nmain.mobile #index10 #bottomFold{min-height:26px;padding-block:2px}\nmain.mobile #reader10 #meta10{padding-block:1px;margin-bottom:8px}\nmain.mobile #dates10{scrollbar-width:none}\nmain.mobile #dates10::-webkit-scrollbar{display:none}\n#page10 #leaf.journal14 .en101{margin:0;white-space:pre-line;font-size:.875em;line-height:1.56}\n#page10 #leaf.journal14 .ko101{white-space:pre-line;margin-top:.28em}\n#page10 #leaf.journal14 .heading14{font-size:1em;text-wrap:balance;word-break:normal}\n#page10 #leaf.journal14 .meta11{align-items:baseline;gap:.5em}\n#page10 #leaf.journal14 .meta11>b{flex:none;white-space:nowrap}\n#page10 #leaf.journal14 .value15{min-width:0}\n#page10 #leaf.journal14 .status{margin:0;font-size:1.12em}\n#page10 #leaf.journal14 .score{margin:.3em 0;font-size:.94em}\n#leaf .vs15{text-align:center;color:var(--tone);font-weight:bold;font-size:.82em}\n#page10 #leaf.journal14 .twin15,#page10 #leaf.journal14 .twin15+figure{display:inline-block;width:48%;vertical-align:top;margin-inline:1%}\n#page10 #leaf.journal14 .twin15 svg,#page10 #leaf.journal14 .twin15+figure svg{width:145%;max-width:none;margin-left:-22.5%}\n#page10 #leaf.journal14 .twin15,#page10 #leaf.journal14 .twin15+figure{overflow:clip}\n#leaf.journal14 :is(.safe17,.body14,.heading14,.task10,.task10>div,.cell14,.value15,figure,pre,details){min-width:0;max-width:100%;overflow-wrap:anywhere;text-wrap:wrap}\n#leaf.journal14 pre{white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-all;overflow:visible!important;font:12px/1.25 Consolas,monospace;tab-size:4}\n#leaf.journal14 figure svg{height:auto;max-width:100%}\n#leaf.journal14 .safe17 figure{margin:1em auto;text-align:center}\n#leaf.journal14 .safe17 svg{width:250px;max-width:100%;height:auto}\n#leaf.journal14 .safe17 pre{width:fit-content;margin:auto;text-align:left}\n#leaf .safe17 summary{cursor:pointer;font-size:12px;opacity:.75}\n#leaf .safe17 :is(small,b){display:block}#leaf .safe17 small{opacity:.77}#leaf .safe17 section b,#leaf .safe17 blockquote b{font-weight:400}\n#leaf .safe17 blockquote{margin:1em 0;border-left:3px solid var(--tone);padding:.5em .8em;background:#8881}\n#leaf .nodes{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);font-size:.84em;gap:5px}#leaf .nodes div{padding:5px;background:#8881;border-radius:6px;overflow-wrap:anywhere}#leaf .nodes div:first-child{grid-column:1/4}#leaf .nodes div:nth-child(3){grid-column:1}#leaf .nodes div:nth-child(n+6){grid-column:3}\n#leaf .rating17{display:flex;flex-wrap:wrap;align-items:center;gap:0 .5em;margin:1em 0 .4em;color:var(--tone);overflow-wrap:anywhere}#leaf .rating17 span{white-space:nowrap}#leaf .rating17 small{width:100%}\n#missed17{overflow-wrap:anywhere}#missed17 p{white-space:pre-wrap;max-height:32vh;overflow:auto}\n\n#leaf.doc20 .unit20{min-width:0;max-width:100%;overflow-wrap:anywhere;word-break:normal;margin:0 0 .65em;white-space:normal}\n#leaf.doc20 .gap20{margin:0;height:.36em}\n#leaf.doc20 :is(.original20,.body14,.ko101,.en101,figcaption){white-space:pre-wrap;overflow-wrap:anywhere}\n#leaf.doc20 .body14{margin:.18em 0}\n#leaf.doc20 .heading14{margin:.85em 0 .35em}\n#leaf.doc20 .heading14 .en101{font-weight:700;color:var(--tone)}\n#leaf.doc20 .memo20{border-inline-start:3px solid var(--tone);padding:.7em .9em;margin:.75em 0;background:#8881}\n#leaf.doc20 .band14{display:grid;grid-template-columns:repeat(var(--count20),minmax(0,1fr))}\n#leaf.doc20 .band14.multi20{grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr))}\n#leaf.doc20 .unit20 :is(.cell14,.meta11,.rating17,.value15,.safe17,figure,.task10,.body14){min-width:0;max-width:100%;overflow-wrap:anywhere}\n#leaf.doc20 .unit20 figure{margin:8px auto;text-align:center}\n#leaf.doc20 .unit20 figure svg{width:min(260px,100%);height:auto;max-height:none}\n#leaf.doc20 .unit20 pre{white-space:pre-wrap!important;width:100%;text-align:left;margin:.5em auto;line-height:1.22;overflow-wrap:anywhere;font-family:Consolas,monospace}\n#leaf.doc20 .unit20 figcaption{margin:.5em auto;line-height:1.6}\n#leaf.doc20 .unit20 .rating17{line-height:1.5}\n#leaf.doc20 .head20{padding:.5em 0;border-bottom:1px solid var(--rule)}\n#leaf.doc20 .head20 figure svg{width:min(140px,60%)}\n#leaf.doc20 .task10{margin:0}\n#leaf.doc20 .task10 .body14{margin:0}\n#leaf.doc20 .unit20 details{font-size:.88em}\n.zoomDialog20{max-width:94vw;max-height:88dvh;background:var(--paper);color:inherit;border:0;border-radius:12px;overflow:auto}\n.zoomDialog20 pre{white-space:pre;font:16px/1.25 monospace}\n.zoomDialog20::backdrop{background:#0007}\n\n#leaf.doc20 .twins20{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5em}\n#leaf.doc20 .twins20 figure{width:100%}\n#leaf.doc20 .unit20 .drawing20{tab-size:4}\n#leaf.doc20 .unit20 .heading14 .en101{font-size:.96em}\n#leaf.doc20 .rating17 small{font-size:.85em;font-weight:400}\n#leaf.doc20 .unit20.gap20{height:0;margin:0;padding:0}\n#leaf.doc20 .unit20 .body14 :is(.en101,.ko101),#leaf.doc20 .person21 :is(.en101,.ko101){margin:.22em 0}\n#leaf.doc20 .unit20 .rating17{margin:0 0 .35em}\n#leaf.doc20 .unit20 .rating17 span{white-space:nowrap}\n#leaf.doc20 .unit20[data-kind=rating],#leaf.doc20 .unit20[data-kind=people]{margin-bottom:1.25em}\n#leaf.doc20 .person21+.person21{margin-top:1.2em;padding-top:.95em;border-top:1px solid var(--rule)}\n#leaf.doc20 .person21 strong{color:var(--tone)}\n#leaf.doc20 .unit20 .meta11{margin:.24em 0}\n#leaf.doc20 .unit20 .cast21{display:flex;justify-content:center;align-items:center;position:relative;flex-wrap:wrap}\n#leaf.doc20 .cast21[data-link]::after{content:attr(data-link);position:absolute;top:.2em;color:var(--tone)}\n#leaf.doc20 .unit20 .cast21 figure{flex:1 1 28%;max-width:50%;margin:0}\n#leaf.doc20 .unit20 figcaption{text-align:center;max-width:100%}\n#leaf.doc20 .unit20 details{max-width:100%;text-align:center}\n#leaf.doc20 .unit20 details pre,#leaf.doc20 .unit20 pre.drawing20{white-space:pre!important;overflow:auto;max-width:100%;tab-size:4;font-family:Consolas,monospace;text-align:left}\n#leaf.doc20 .unit20 summary{padding:.45em;cursor:pointer}\n#leaf.doc20 .safe17 .zoom20{display:block;margin:.35em auto}\n#leaf.doc20 .space22{margin:.55em auto;max-width:100%}#leaf.doc20 .canvas22{overflow:auto;max-width:100%}#leaf.doc20 .canvas22 text{stroke:none;fill:var(--ink);font:17px monospace}#leaf.doc20 .frame22{border:1px solid currentColor;border-radius:.4em;padding:.6em;overflow-wrap:anywhere}#leaf.doc20 .unit20.gap20{display:none}#leaf.doc20 .unit20:is([data-kind=bullet],[data-kind=task],[data-kind=rating]){margin-block:.65em}#leaf.doc20 .rating17+div{margin-top:.24em}#leaf.doc20 .rating17 span{white-space:nowrap}#leaf.doc20 .space22 figcaption{margin:.45em auto;overflow-wrap:anywhere}#leaf.doc20 .mix23{margin:.6em auto;max-width:100%;text-align:center}#leaf .mix23 .band23{display:flex;align-items:center;justify-content:center;gap:clamp(3px,1vw,9px);max-width:100%}#leaf .mix23 .slot23{min-width:0;flex:1 1 0;overflow-wrap:anywhere}#leaf .mix23 .slot23 figure{margin:0 auto;padding:0;max-width:100%;width:100%;background:none;box-shadow:none;transform:none}#leaf .mix23 .slot23 figure:before{display:none}#leaf .mix23 .slot23 svg{display:block;width:100%;max-width:218px;min-width:0;height:auto;margin:auto}#leaf .mix23 .panel23{padding:.5em;border:1px solid var(--tone,currentColor);border-radius:8px;width:85%;margin:auto}#leaf .mix23 .caption23{font-size:.9em;margin:.35em 0}#leaf .mix23 .op23{font:bold 16px system-ui;color:var(--tone)}#leaf .mix23 .raw23{font:13px/1.3 monospace;white-space:pre;overflow:auto}#leaf .mix23 .emoji23{font:17px/1.4 system-ui}#leaf .mix23 .label23{font:12px/1.35 system-ui}#leaf .mix23 .slot23[data-asset]{flex-grow:1.34}#leaf .mix23 .long23{gap:3px}#leaf .mix23 .long23 .op23{font-size:12px}#leaf .mix23 .long23 .emoji23{font-size:14px}#leaf .mix23 .long23 .slot23[data-asset]{flex-grow:1.8}#leaf .mix23 .raw23{font-family:Consolas,monospace}#leaf .mix23 .slot23[data-asset] svg[viewBox='0 0 280 146']{overflow:visible}#leaf .mix23 .slot23[data-asset] svg text{stroke:none;fill:currentColor}#leaf .mix23 .slot23{position:relative}#leaf .mix23 .fx23{position:absolute;top:38%;right:3%;font-size:16px}#leaf .mix23 .long23 .fx23{top:0;right:0;font-size:12px}#leaf .mix23 .band23:has(.op23) .slot23 svg{stroke-width:2.6}#leaf .mix23 .long23 .slot23 svg{max-width:95%}#leaf .mix23 .band23:has(.slot23:nth-child(5)) .slot23[data-asset]{flex-grow:1.65}#leaf .mix23 .band23.long23 .slot23[data-asset]{flex-grow:2.45}#leaf .mix23 .long23 .slot23:not([data-asset]){flex:0 1 auto;min-width:1.6em}#leaf .mix23 .band23.long23 .slot23 svg{max-width:150px}#leaf .cap25{padding:0 .45em;line-height:1.48;text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere;text-align:center;font-size:.89em}#leaf .cap25>div+div{margin-top:.22em}#leaf .cap25>div{white-space:normal}#leaf .detail25{font:14px/1.35 Consolas,monospace;white-space:pre-wrap;text-align:center}#leaf .docShape25 svg{max-width:100%;width:260px;height:auto}#leaf.doc20 .hint26{margin:.6em auto;text-align:center}#leaf .pack26{display:flex;align-items:center;justify-content:center;gap:4px}#leaf .motif26{flex:1 1 0;min-width:0;max-width:157px;position:relative;container-type:inline-size}#leaf .motif26 svg{display:block;width:100%;max-width:100%;height:auto}#leaf .motif26 span{position:absolute;line-height:1;font-size:clamp(12px,16cqw,24px)}#leaf .held26{left:50%;top:78%;transform:translate(-50%,-50%)}#leaf .left26{left:1%;top:4%}#leaf .right26{right:1%;top:4%}#leaf .sign26{color:var(--tone);font:600 16px system-ui}</style>\n<main hidden><header><button id=\"fold\" title=\"목록 접기 또는 펼치기\" aria-label=\"목록 접기 또는 펼치기\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 4H21V20H3ZM9 4V20\"/></svg><span id=\"foldLabel\">목록 접기</span></button><svg id=brand viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21\"/></svg><strong id=\"dragTitle\"><span id=\"dragGrip\" aria-hidden=\"true\">⠿</span>나의 서재</strong><button id=\"zoom\" title=\"최대화 또는 복원\" aria-label=\"최대화 또는 복원\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 10V4H10M14 4H20V10M20 14V20H14M10 20H4V14\"/></svg><span id=\"sizeLabel\">기본</span></button><button id=\"reset\" title=\"기본 크기와 위치\" aria-label=\"기본 크기와 위치\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 4V10H10M4 10A8 8 0 1 1 5 17\"/></svg></button><button id=\"close\" title=\"닫기\">✕</button></header><div class=\"tools\"><input id=\"q\" placeholder=\"이 방에서 검색\"><button id=\"history\">수집하기</button><button hidden id=\"cancel\">중지</button><button id=\"rules\" title=\"서재 설정\" aria-label=\"서재 설정\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 7h4m4 0h10M3 17h10m4 0h4\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/><circle cx=\"15\" cy=\"17\" r=\"2\"/></svg> 설정</button></div>\n\n<div hidden id=\"prefs\">\n<div class=\"line\"><strong>서재 설정</strong><button id=\"back\">닫기</button></div>\n<h3>서재 색상</h3><small>모든 채팅방에 적용돼요.</small><div class=\"line\"><div id=palette></div><small id=theme></small></div>\n<h3>보기</h3><div class=\"tools\"><button id=\"openReaderPrefs\">읽기 설정</button><button id=\"resetMobilePos\">창 위치 초기화</button></div><details><summary id=\"trashCount\">이 방의 휴지통</summary><p>휴지통에 있는 일기는 다시 수집하지 않아요. 복원하면 서재로 돌아와요.</p><p>영구 삭제한 일기는 다음 수집 때 다시 가져올 수 있어요. 크랙 원문은 그대로 남아요.</p><div id=\"trashTools\"><button id=\"emptyTrash\">휴지통 비우기</button></div><div id=\"trashList\"></div></details>\n<details id=\"advanced\"><summary>고급 기능</summary><p>평소에는 서재의 수집하기를 사용하세요. 누락된 글이 있을 때 아래 방법을 쓸 수 있어요.</p><div class=\"tools\" id=\"methods\"><button id=\"allPages\">전체 재검사</button><button id=\"scan\">현재 화면만</button><button id=\"auto\">스크롤 수집</button><label><input type=\"checkbox\" id=\"fast\">빠르게</label></div><small>빠르게는 스크롤 수집에만 적용됩니다.</small><div><button id=\"review17\">누락 후보 확인</button><div id=\"missed17\"></div></div><div><button id=\"probe11\">원문 이동 진단</button><button id=\"abort11\" hidden>진단 중지</button><small id=\"report11\" role=\"status\" style=\"display:block;white-space:pre-line;line-height:1.7\"></small><small>이 방의 기록을 최대 3회 읽어 위치 재사용을 확인해요. 비교용 ID와 위치는 탭을 새로고침하거나 방을 바꾸면 사라져요.</small></div><details><summary>최근 기록 수집 진단</summary><div id=\"debug\"></div></details></details>\n<details id=\"rules10\"><summary>수집 규칙</summary>\n<p>모든 방에 적용돼요. 예를 들어 <b>/일기 오늘의 일기</b>를 입력하면 바로 다음 답변이 일기장에 수집돼요. 일기장 규칙이 켜져 있으면 일부 일기 양식도 자동 인식해요.</p>\n<div id=\"ruleList\"></div>\n<div id=\"form\">\n<label>수집함 이름<input id=\"name6\" placeholder=\"예) 외전\"></label>\n<label>단축키<input id=\"keys6\" placeholder=\"/외전, /IF\"></label>\n<small>여러 개는 쉼표로 구분하세요. 규칙을 삭제해도 저장한 글은 남아요.</small>\n<div><button id=\"apply6\">저장</button> <button id=\"new6\">새 규칙</button> <button id=\"restore6\">기본 단축키 복구</button></div>\n<div id=\"feedback\" role=\"status\"></div></div>\n</details><div id=\"shelfRelease\"><small>크랙 서재 v<span id=\"shelfVersion\">0.16.0</span></small><small id=\"versionStatus\" role=\"status\">업데이트 확인 중…</small><button id=\"retry93\" hidden>다시 확인</button><a hidden id=\"update93\" href=\"https://raw.githubusercontent.com/Wimillll/crackshelf/main/CrackShelf.user.js\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"업데이트하러 가기 (새 탭)\">업데이트하러 가기<span aria-hidden=\"true\">↗</span></a></div>\n</div>\n<small id=\"note\" role=\"status\"></small>\n<div id=\"nav10\"><button id=\"d\">일기장</button><button id=\"b\">책갈피</button></div>\n<div id=\"desk11\"><div id=\"index10\"><select id=\"folder\" aria-label=\"수집함\"></select><div id=\"dates10\"></div><button id=\"all10\">☰ 전체 목록</button><button id=\"bottomFold\"><span id=\"bottomFoldText\">목록 접기</span></button></div>\n<div id=\"manage10\" hidden><button id=\"toDiary\">‹ 본문</button><span id=\"count10\"></span><button id=\"batch\">편집</button></div>\n<div id=\"results10\" hidden></div>\n<div id=\"selection\" hidden><button id=\"selectAll\">전체 선택</button><button hidden id=\"rename11\">제목 변경</button><button class=\"danger\" id=\"bulk\"></button></div>\n<article id=\"reader10\"><div id=\"page10\"><div id=\"meta10\"><small id=\"date\"></small><button id=mark aria-label=\"책갈피 전환\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button><button id=\"readerToggle\" aria-label=\"읽기 설정\" title=\"읽기 설정\" aria-expanded=\"false\">Aa</button></div><div id=\"leaf\"></div><button id=\"whole\">답변 전체 보기</button></div></article><div id=\"readerPanel\" hidden><div class=\"read-head\"><strong>읽기 설정</strong><div class=\"read-size\"><button id=\"quickMinus\" aria-label=\"글자 줄이기\">가−</button><small id=\"quickFontSize\"></small><button id=\"quickPlus\" aria-label=\"글자 키우기\">가+</button></div><button id=\"closeReader\" aria-label=\"읽기 설정 닫기\">닫기</button></div><div id=\"readingSettings\"><div class=\"read-field\"><label for=\"reading\">본문 표시</label><select id=\"reading\" aria-label=\"본문 표시\"><option value=\"cards\">다이어리</option><option value=\"raw\">원본</option></select></div>\n<div class=\"read-field\"><label for=\"font8\">본문 글꼴</label><select id=\"font8\"><option value=\"sans\">고딕체</option><option value=\"serif\">명조체</option></select></div>\n<div id=\"themes10\"><small>내지 테마 · 모든 방에 적용</small><div><button id=\"plain10\">미니멀</button><button id=\"dot10\">스크랩북</button><button id=\"ink10\">클래식</button></div></div><div class=\"read-extra\"><button id=\"resetReading\">초기화</button></div>\n</div></div><article hidden id=\"markPane11\"></article></div><div id=\"footer10\"><button id=\"prev\">‹ 이전</button><button id=\"go\">원문 이동 ↗</button><button id=\"next\">다음 ›</button></div></main><button id=\"open\" aria-label=\"서재 열기\"><svg viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21\"/></svg></button><button id=\"pin\" hidden title=\"메시지 책갈피\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 3H19V21L12 16L5 21Z\"/></svg></button><div id=\"touchPins\" hidden></div>";

if(typeof GM_info!=='undefined' && GM_info?.script?.version)root.getElementById('shelfVersion').textContent=GM_info.script.version;
const $=id=>root.getElementById(id),themes=[
['라벤더','#efeffc','#fff','#292944','#636482','#6056bf','#d6deff','#aa9af6'],
['파우더 블루','#e6f1fa','#fff','#25374e','#546a82','#32669a','#c5def1','#88b6dd'],
['밀크티','#f6ece6','#fffcf8','#483832','#78615b','#85524c','#edcfc9','#abae98'],
['펄','#eff0f3','#fff','#252933','#606677','#505967','#dadee5','#acb3c1'],
['미드나이트','#222638','#171a28','#f4f1ff','#babed8','#c3b6ff','#39385d','#353654']];
function paint(i){$('reader10').setAttribute('data-night',i===4?'1':'0');let [name,...colors]=themes[i];$('theme').textContent=name;['bg','paper','ink','muted','accent','glow'].forEach((k,j)=>host.style.setProperty('--'+k,colors[j]));[...$('palette').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));try{GM_setValue('cs-demo-theme',i)}catch{}}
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
 $('bottomFoldText').textContent=mobileFocus?'⌄ 목록 펼치기':'⌃ 목록 접기';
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

  const v=viewport8(),composer=box.hidden?v.y+v.h-Math.min(110,v.h*.21):composerTop8(v);
  const r=mobilePlaced9(v,mobileRect8(v,sheetSize,composer),sheetSize);
  Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});
  box.classList.toggle('max',sheetSize==='full');focus8(mobileFocus);box.classList.toggle('short10',r.h<430);
  $('sizeLabel').textContent=({small:'작게',normal:'기본',full:'전체'})[sheetSize];
  $('zoom').title='창 크기 변경';$('zoom').setAttribute('aria-label','창 크기 변경 · 현재 '+$('sizeLabel').textContent);
  bar.style.cursor=sheetSize==='full'?'default':'move';return;
 }

 const W=innerWidth-12,H=innerHeight-12;
 let r=full?{x:6,y:6,w:W,h:H}:{...rect};
 r.w=Math.min(W,Math.max(340,r.w));r.h=Math.min(H,Math.max(490,r.h));
 r.x=Math.max(6,Math.min(r.x,W+6-r.w));r.y=Math.max(6,Math.min(r.y,H+6-r.h));
 if(!full)rect=r;
 Object.assign(box.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'});box.classList.remove('short10');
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
$('bottomFold').onclick=()=>{focus8(!mobileFocus);remember10();$('dates10').querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})};


$('resetMobilePos').onclick=()=>{mobilePosition9={};GM_setValue('mobilePosition9',mobilePosition9);$('prefs').hidden=true;fit()};
$('reset').onclick=()=>{full=false;rect=initial();focus8(false);fit();save()};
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
 const first=groups().find(e=>e.getClientRects().length)||[...document.querySelectorAll('.wrtn-markdown')].find(e=>e.getClientRects().length);
 if(!first)return null;
 for(let p=first.parentElement;p;p=p.parentElement){
 if(p.scrollHeight>p.clientHeight+2&&/scroll|auto|overlay/.test(getComputedStyle(p).overflowY))return p;
 }
 const d=document.scrollingElement;
 return d.scrollHeight>d.clientHeight?d:null;
}
const group='[data-message-group-id],[data-message-id]',user='[data-role=user],[data-message-role=user],[data-author-role=user],.rounded-lg.break-all',md='.wrtn-markdown,[data-role=assistant],[data-message-role=assistant]';
const key=()=> 'shelf:'+id, read=()=>GM_getValue(key(),[]), note=m=>$('note').textContent=m;
const rules=()=>GM_getValue('folders4',{'일기장':['/일기','/다이어리','/다꾸일기']});
function migrate10(){
 if(!GM_getValue('cmd10',false)){
  const map=rules();
  if(map['일기장']?.length&&!Object.values(map).some(list=>list.includes('/다꾸일기'))){map['일기장'].push('/다꾸일기');GM_setValue('folders4',map)}
  GM_setValue('cmd10',true)
 }
 if(GM_getValue('excluded8:'+id,null)){GM_deleteValue('latest6:'+id);GM_deleteValue('excluded8:'+id)}
}
let id,tab='diary',folder='일기장',current,clip,hover,run,whole=false,size=GM_getValue('font4',15);
const gid=e=>e?.dataset.messageGroupId||e?.dataset.messageId;
const text=e=>(e?.innerText||e?.textContent||'').trim();
const valid=()=>id&&id===room();
// Session-only structural counters. No text, identifiers or inference feedback in the profile.
let profile21=null;
function sample21(rows){
 const counts={n:0,dated:0,parallel:0,headings:0,lists:0,sketch:0};
 const recent=[];
 for(const r of rows){if(!r.confirmed21||r.type!=='diary'||(r.folder||'일기장')!=='일기장')continue;
  if(recent.length===24&&r.confirmed21<=recent[23].confirmed21)continue;
  let i=recent.findIndex(x=>x.confirmed21<r.confirmed21);
  recent.splice(i<0?recent.length:i,0,r);if(recent.length>24)recent.pop()
 }
 for(const r of recent){
  const s=String(r.text).slice(0,4096);
  counts.n++;counts.dated+=Number(/^\s*[*#_ ]*\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]/.test(s));counts.parallel+=Number(/[A-Za-z]{3}.*\n?\s*\([가-힣]/.test(s));
  counts.headings+=Number(/^(?:#+ |[A-Z ]{3,}:)/m.test(s));
  counts.lists+=Number(/^\s*(?:\[[ xV✓]\]|[-•])\s/m.test(s));
  counts.sketch+=Number(/^\s*(?:\x60|[\\/|_])+/m.test(s))
 }
 return counts
}
function write(rows){
 if(!valid())throw Error('room');
 GM_setValue(key(),rows);counts.delete(id);pinMarks8=null;profile21=null
}
function groups(){return [...document.querySelectorAll(group)].filter(e=>gid(e)&&!e.parentElement.closest(group))}
function dateName(r){
 const raw=r.full||r.text;
 const dt=dated(r.text+'\n'+raw);
 if(dt.label==='날짜 미상')return r.unknown14||r.label||'날짜 미상';
 return dt.label+(dt.historical?'':' '+new Date(dt.time).toLocaleDateString('ko-KR',{weekday:'long'}))+(r.ordinal15?' · '+r.ordinal15:'')
}
function preview(r){
 if(r.custom11)return r.custom11;
 let heading='',ko='',fallback='';
 for(const line of (r.text||'').split('\n')){
  let t=line.replace(/^[\s│║┆┃*#>\x60★☆■◆📅📝✈️-]+|[│║★☆\x60*]+$/gu,'').trim();
  if(!t||/^(?:DATE\b|날짜|일자|Weather\b|Mood\b|BGM\b|시간|상태창|유저정보|기분|날씨|TOP SECRET|CONFIDENTIAL|Location\b|P\.?S\.?\s)|^\[?\d{1,4}[./년-]\s*\d|<--|^[/\\( ]*[>\\/]|ATTACHMENT/i.test(t))continue;
  if(/DO NOT TOUCH|DOODLE CORNER|DO NOT READ|DO NOT OPEN|오늘의 낙서|손대면|건드리면|MIRACLE & RANT|SECRET FLIGHT LOG|WARNING\s*:|^(?:\[?\s*)?(?:PROP|STATUS)\s*:/i.test(t))continue;
  const named=t.match(/^(?:subject|title|제목|주제)\s*[:：]\s*(.+)/i);
  if(named)return split10(named[1]).at(-1).replace(/^\(|\)$/g,'').slice(0,80);
  if(/^\d+[.)]\s|^#{1,4} |^■|^\[.{4,72}\]$/.test(line.trim())&&!/DATE|BGM|MOOD|WEATHER|일기장|REPORT|CHECKLIST/i.test(t)){
   const label=t.replace(/^\[\s*|\s*\]$/g,'').replace(/^\d+[.)]\s*/,'').split(/\s+\/\s+(?=[가-힣])/).at(-1);
   if(/[가-힣a-z]{2}/i.test(label)&&!heading)heading=split10(label).at(-1).replace(/^\(|\)$/g,'')
  }
  t=split10(t).at(-1).replace(/^\(|\)$/g,'').trim();
  if(t.length>=7&&/[가-힣]{2}/.test(t)&&!ko&&!/의 일기장?$/.test(t))ko=t;
  if(!fallback&&/[a-z]{3}/i.test(t)&&t.length>10)fallback=t
 }
 const value=heading||ko||fallback||r.folder||'일기장';
 return Array.from(value).slice(0,64).join('')+(Array.from(value).length>64?'…':'')
}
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
const readDefaults8={font8:'sans'};
const readingValues8={
 font8:{sans:'system-ui,"Noto Sans KR",sans-serif',serif:'Georgia,"Noto Serif KR",Batang,serif'},

};
function readPref8(k){const v=GM_getValue(k,readDefaults8[k]);return Object.hasOwn(readingValues8[k],v)?v:readDefaults8[k]}
// Keep the current paragraph visible when live preferences change.
function keepReadingPosition9(change,replace=false){
 const top=Number(article.scrollTop)||0,range=Math.max(0,(article.scrollHeight||0)-(article.clientHeight||0));
 const bounds=article.getBoundingClientRect?.();
 const target=!replace&&bounds&&[...$('leaf').children].find(el=>el.getBoundingClientRect?.().bottom>bounds.top+2);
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
$('openReaderPrefs').onclick=()=>{$('prefs').hidden=true;if(tab==='mark'||listMode)change('diary');showReader9(true)};

const themes10=['plain10','dot10','ink10'];
let theme10=GM_getValue('theme10','plain10');
if(!themes10.includes(theme10))theme10='plain10';
function applyReading8(){
 const face=readPref8('font8');
 $('page10').className=theme10;
 $('leaf').style.setProperty('--body10',readingValues8.font8[face]);
 $('leaf').style.fontSize=size+'px';
 $('themes10').hidden=$('reading').value==='raw';
 for(const k of themes10)$(k).setAttribute('aria-pressed',String(theme10===k))
}
for(const k of themes10)$(k).onclick=()=>{theme10=k;GM_setValue('theme10',k);keepReadingPosition9(applyReading8)};
$('font8').value=readPref8('font8');
$('font8').onchange=()=>{GM_setValue('font8',$('font8').value);keepReadingPosition9(applyReading8)};
$('reading').value=GM_getValue('reading7','cards')==='raw'?'raw':'cards';
$('reading').onchange=()=>{GM_setValue('reading7',$('reading').value);applyReading8();refreshReading9()};
$('resetReading').onclick=()=>{
 size=15;GM_setValue('font4',size);$('quickFontSize').textContent=size+'px';
 $('font8').value='sans';GM_setValue('font8','sans');$('reading').value='cards';GM_setValue('reading7','cards');
 theme10='plain10';GM_setValue('theme10',theme10);applyReading8();refreshReading9()
};
function split10(t){
 const m=t.match(/^(.+?)\s*(\([^()]*[가-힣][\s\S]*\))$/);
 if(m&&/[a-z]{2}/i.test(m[1])&&!/[가-힣]/.test(m[1]))return [m[1].trimEnd(),m[2]];
 const mixed=t.match(/^(.+[.!?…"'”])\s+([“"'(…\.]*[가-힣][\s\S]*)$/);
 return mixed&&/[a-z]{2}/i.test(mixed[1])&&!/[가-힣]/.test(mixed[1])?mixed.slice(1):[t]
}
// Analyse the occupied columns independently of the available artwork.
// Coordinates refer to graphemes, never UTF-16 offsets. Do not collapse ambiguous links.
const segments22=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
function layout22(lines){
 if(lines.length>80||lines.join('').length>4800)return null;
 const cells=[],links=[],layers=[],rows=[];
 for(const [y,line] of lines.entries()){
  let x=0;const row=[];rows.push(row);
  for(const c of segments22?Array.from(segments22.segment(line),s=>s.segment):Array.from(line)){
   const w=c==='\t'?4-x%4:/[\p{Extended_Pictographic}가-힣ㄱ-ㅎぁ-ヿ一-龯Ａ-Ｚ]/u.test(c)?2:1;
   if(c.trim()){const cell={c,x,y,w};row.push(cell);cells.push(cell)}
   x+=w
  }
 }
 if(!cells.length)return null;
 const runs=[],edges=[];
 for(const [y,row] of rows.entries()){
  let prev;
  for(const p of row){
   if(!prev||prev.end<p.x){prev={x:p.x,y,end:p.x,t:''};runs.push(prev)}
   prev.t+=p.c;prev.end=p.x+p.w
  }
 }
 for(const r of runs){
  if(/^[-─_=~.·━]{8,}$/.test(r.t)&&rows[r.y].length===r.t.length)edges.push(r);
  const above=rows[r.y-1]||[],below=rows[r.y+1]||[];
  for(const p of rows[r.y].filter(p=>p.x>=r.x&&p.x<r.end&&/^[+→←▶=♡♥]$/.test(p.c))){
   if(p.c==='='&&(rows[r.y].some(q=>q.c==='='&&Math.abs(q.x-p.x)===1)))continue;
   const vertical=[above,below].some(a=>a.some(q=>q.x===p.x&&/[│|┃]/.test(q.c)));
   const left=rows[r.y].findLast(q=>q.x<p.x),right=rows[r.y].find(q=>q.x>p.x);
   if(left&&right)links.push({p,left,right,role:vertical?'junction':'between'})
  }
  if(/\p{Extended_Pictographic}/u.test(r.t)&&below.some(q=>q.x>=r.x&&q.x<r.end&&/[\\|/_~]/.test(q.c)))layers.push(r)
 }
 const base=edges.filter(r=>r.y===lines.length-1&&r.end-r.x>2*Math.max(1,...runs.filter(q=>q.y!==r.y).map(q=>q.end-q.x))&&
 !rows[r.y-1]?.some(q=>/[|│]/.test(q.c)&&q.x>=r.x&&q.x<r.end));
 return {cells,runs,links,layers,base}
}
function spatial22(el,b){
 const lines=b.drawing.split('\n'),a=layout22(lines);
 if(!a)return false;
 const frame=lines.map(l=>l.trim().match(/^([|│║]+)\s*(.*?)\s*([|│║]+)$/));
 const inset=frame.filter(Boolean);
 const figure=node7('figure');el.append(figure);figure.className='space22';
 if(inset.length>=2&&inset.every(m=>m[1]===inset[0][1]&&m[3]===inset[0][3]&&!/[|│║]/.test(m[2]))&&frame.some(m=>m&&/\p{L}/u.test(m[2]))&&frame.filter(Boolean).length===frame.lastIndexOf(inset.at(-1))-frame.indexOf(inset[0])+1){
  const box=node7('div');box.className='frame22';
  frame.forEach((m,i)=>{if(m){if(!box.parentNode)figure.append(box);box.append(node7('div',m[2]))}
   else if(lines[i].trim()&&!/^[-─_= ]+$/.test(lines[i]))figure.append(node7('div',lines[i]))})
 }else{
  const body=a.cells.filter(p=>!a.base.some(r=>r.y===p.y));
  if(!body.length){figure.remove();return false}
  const min=Math.min(...body.map(p=>p.x)),max=Math.max(...body.map(p=>p.x+p.w)),width=(max-min)*11+18;
  const ns='http://www.w3.org/2000/svg';
  function put(parent,tag,attrs){const n=document.createElementNS(ns,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);parent.append(n);return n}
  const wrap=node7('div');wrap.className='canvas22';figure.append(wrap);
  const h=lines.length*26+14;
  const svg=put(wrap,'svg',{viewBox:'0 0 '+width+' '+h,'aria-label':b.drawing,role:'img'});
  svg.style.cssText='display:block;margin:auto;width:'+Math.min(440,Math.max(140,width*1.35))+'px;max-width:100%;min-width:'+Math.ceil(width*.8)+'px;height:auto';
  figure.dataset.links=a.links.map(x=>x.role).join(' ');figure.dataset.layers=a.layers.length;
  let count=0;
  for(let i=0;i<body.length;i++){
   const p=body[i];count++;
   if(/[\p{L}\p{N}\[]/u.test(p.c)){
    let j=i;
    while(j+1<body.length&&body[j+1].y===p.y&&body[j+1].x-body[j].x-body[j].w<=1&&/[\p{L}\p{N}\p{P}]/u.test(body[j+1].c)&&!/[|─]/.test(body[j+1].c))j++;
    if(j>i){
     const part=body.slice(i,j+1),span=(body[j].x+body[j].w-p.x)*11;
     put(svg,'text',{x:9+(p.x-min)*11,y:26+p.y*26,textLength:span,lengthAdjust:'spacingAndGlyphs'}).textContent=part.map((q,k)=>(k&&q.x>part[k-1].x+part[k-1].w?' ':'')+q.c).join('');
     i=j;continue
    }
   }
   const x=9+(p.x-min)*11,y=20+p.y*26;
   const d=({'─':'M0 0H11','│':'M5 -13V13','━':'M0 0H11','┃':'M5 -13V13'})[p.c];
   if(d)put(svg,'path',{d,transform:'translate('+x+' '+y+')',stroke:'currentColor','stroke-width':2});
   else put(svg,'text',{x:x+p.w*5.5,y:y+6,'text-anchor':'middle','font-size':17,'font-family':'monospace',fill:'currentColor'}).textContent=p.c
  }
  for(const r of a.base)put(svg,'path',{d:'M6 '+(20+r.y*26)+'H'+(width-6),stroke:'currentColor','stroke-dasharray':/[.·-]/.test(r.t)?'4 3':'none'});
  if(svg.childElementCount!==count+a.base.length)throw Error('coverage')
 }
 if(b.desc)figure.append(node7('figcaption',b.desc));
 return true
}


// Region composition. Source ownership stays with cells, independent of asset availability.
function caption25(parent,parts){
 parent.classList.add('cap25');
 let prev,depth=0,quoted=false;
 for(const raw of parts){
  const str=raw.trim();if(!str)continue;
  const translation=/^[（(][가-힣ㄱ-ㅎ]/.test(str);
  const continued=prev&&!translation&&(depth>0||quoted||/^[,.;!?，。)]/.test(str));
  if(continued)prev.append(' '+str);
  else{prev=node7('div',str);parent.append(prev);depth=0;quoted=false}
  depth=Math.max(0,depth+(str.match(/[(（]/g)||[]).length-(str.match(/[)）]/g)||[]).length);
  if((str.match(/"/g)||[]).length%2)quoted=!quoted
 }
}

function compose23(el,b){
 const lines=b.drawing.split('\n');
 if(lines.length>48||b.drawing.length>2600)return false;
 const stage=node7('figure','');stage.className='mix23';
 const assets=[];
 const add=(p,k,v='')=>{const n=node7('div',v);n.className=k;p.append(n);return n};
 const rule=t=>/^\s*[+┌└╔╚][-─═]{3,}[+┐┘╗╝]\s*$/.test(t);
 const edge=t=>t.match(/^\s*[|│║](.*)[|│║]\s*$/);
 function build(parent,src,depth=0){
  if(depth>3)return false;
  let i=src.findIndex(rule),j=src.findIndex((l,y)=>y>i&&rule(l));
  if(i>=0&&j>i+1&&src.slice(i+1,j).every(edge)){
   const outside=src.slice(0,i).concat(src.slice(j+1));
   if(outside.some(l=>/\p{L}/u.test(l)))return false;
   if(i)add(parent,'raw23',src.slice(0,i).join('\n'));
   const panel=add(parent,'panel23');
   if(!build(panel,src.slice(i+1,j).map(l=>edge(l)[1]),depth+1))return false;
   if(j+1<src.length)add(parent,'raw23',src.slice(j+1).join('\n').trim());
   return true
  }
  const notes=[];
  const equation=src.some(l=>/\s(?:\+|=|VS|--+>)\s/.test(l));
  const main=src.map(l=>{
   const m=l.match(/\s+(?:<--+|←|<(?=\s*[(“"]))\s*(?=\S)|\s{2,}(?=\[(?=[^\]]{3,}\]))/u);
   if(!equation&&notes.length&&/^\s*\(\p{L}(?:\s|\p{L})/u.test(l)){notes.push(l.trim());return ''}
   if(equation||!m||!l.slice(0,m.index).trim())return l;
   const lead=l.slice(0,m.index);
   if(/[+=]/.test(lead)||/^\s*\[/.test(lead))return l;
   notes.push(l.slice(m.index+m[0].length).trim());return lead
  });
  const grid=layout22(main);if(!grid)return false;
  const {cells}=grid;
  const cuts=[];
  for(const run of grid.runs){
   if(!/^(?:[+＝=♡♥→]|VS|-{2,}>)$/i.test(run.t))continue;
   const row=cells.filter(c=>c.y===run.y);
   if(!row.some(c=>c.x<run.x)&&!row.some(c=>c.x>=run.end))continue;
   if(!cells.some(c=>c.x<run.x)||!cells.some(c=>c.x>=run.end))continue;
   if(cells.some(c=>c.y!==run.y&&c.x<run.end&&c.x+c.w>run.x))continue;
   cuts.push(run)
  }
  // Without an explicit separator, only split along an uninterrupted empty column band.
  if(!cuts.length&&main.length>=2){
   const sorted=cells.slice().sort((a,b)=>a.x-b.x);
   let end=sorted[0].x;
   for(const c of sorted){
    if(c.x-end>=3){
     const L=cells.filter(p=>p.x<end),R=cells.filter(p=>p.x>=c.x);
     if(new Set(L.map(p=>p.y)).size>=2&&new Set(R.map(p=>p.y)).size>=2)cuts.push({x:end,end:c.x,t:''})
    }
    end=Math.max(end,c.x+c.w)
   }
  }
  if(cuts.length>5)return false;
  cuts.sort((a,b)=>a.x-b.x);
  const groups=[];let left=0;
  for(const cut of [...cuts,{x:Infinity}]){
   const part=cells.filter(c=>c.x>=left&&c.x<cut.x);
   if(!part.length)return false;
   const start=Math.min(...part.map(c=>c.x)),out=[];
   for(const p of part){const l=out[p.y]??={s:'',end:start};l.s+=' '.repeat(Math.max(0,p.x-l.end))+p.c;l.end=p.x+p.w}
   groups.push(out.map(l=>l?.s||'').join('\n').replace(/^\n+|\n+$/g,'').split('\n'));left=cut.end
  }
  const band=add(parent,'band23');if(groups.length>3)band.classList.add('long23');
  groups.forEach((rows,k)=>{
   if(k&&cuts[k-1].t)add(band,'op23',cuts[k-1].t);
   const slot=add(band,'slot23'),raw=rows.join('\n');
   const split=rows.map((l,y)=>{const m=l.match(/\s{2,}(?=[(\p{L}])/u);return m&&y>0&&notes.length&&/\p{L}/u.test(l.slice(m.index))?m.index:-1});
   const short=rows.map((l,y)=>{if(split[y]<0)return l;notes.push(l.slice(split[y]).trim());return l.slice(0,split[y])});
   const extras=[];
   for(let y=0;y<short.length;y++){
    const m=short[y].match(/^(.*[)\\/|_-])\s+((?:\p{Extended_Pictographic}\uFE0F?)+)$/u);
    if(m){extras.push(m[2]);short[y]=m[1]}
   }
   const local=short.join('\n'),icons=local.match(/\p{Extended_Pictographic}/gu)||[];
   const candidate=node7('div','');
   if(short.length>=2&&short.length<=6&&icons.length<=1&&(!icons.length||/[>つっ]\s*\p{Extended_Pictographic}/u.test(local))&&!/\p{L}{3}/u.test(local.replace(/\/[a-z]+\\/ig,''))){
    const type=/--[o@]--.*--[o@]--/.test(local)?'plane':'';
    drawArt10(candidate,short.map(t=>t.trim()),'',type)
   }
   if(candidate.querySelector('svg path')){
    // Tighten padded asset viewports only in compound scenes.
    const pic=candidate.querySelector('svg');
    if(groups.length>1){
     const vb=pic.viewBox.baseVal;
     if(vb.width&&vb.height&&vb.width/vb.height<3){
      const pad=vb.width*.095;
      pic.setAttribute('viewBox',[vb.x+pad,vb.y,vb.width-2*pad,vb.height].join(' '));
      pic.style.overflow='visible';
     }
    }
    assets.push(raw);slot.dataset.asset='1';slot.append(...candidate.children);if(extras.length&&groups.length>3)add(slot,'emoji23 fx23',extras.join(' '));else if(extras.length){
      const fx=document.createElementNS(pic.namespaceURI,'text'),box=pic.viewBox.baseVal;
      fx.setAttribute('x',box.x+box.width*.77);fx.setAttribute('y',box.height*.57);fx.setAttribute('font-size',Math.min(box.height*.28,box.width*.21/Array.from(extras.join('')).length));fx.setAttribute('stroke','none');fx.textContent=extras.join('');pic.append(fx);slot.dataset.effect='1'
    }
   }else{
    const fixed=/[\\/|─│_]/.test(raw)&&rows.length>1;
    if(fixed)add(slot,'raw23',raw);
    else for(const l of rows)add(slot,/\p{Extended_Pictographic}/u.test(l)?'emoji23':'label23',l.trim())
   }
  });
  if(notes.length)caption25(add(parent,'caption23'),notes);
  return true
 }
 if(!build(stage,lines)||!assets.length)return false;
 if(assets.length===1&&stage.querySelectorAll('.slot23').length===1&&!stage.querySelector('.panel23,[data-effect]')&&!stage.querySelector('.caption23'))return false;
 if(b.desc)add(stage,'caption23',b.desc);
 if(stage.querySelectorAll('[data-asset] svg').length!==assets.length)return false;
 stage.dataset.assets=assets.length;el.append(stage);return true
}


function scene21(drawing,desc=''){
 const raw=drawing.split('\n'),border=raw.every(x=>!x.trim()||/^[|│║].*[|│║]$/.test(x.trim()));
 const captions=[],geometry=[];
 for(let l of raw){
  if(border)l=l.replace(/^\s*[|│║]|[|│║]\s*$/g,'');
  if(/^(?:\s*\p{Extended_Pictographic}\uFE0F?){3,}\s*$/u.test(l)){captions.push(l.trim());geometry.push(l);continue}
  const cut=l.search(/(?:<--+|←|>>>|\s<\s+(?=["“\p{L}])|\s+=\s+(?=\p{L})|\*?\((?:번역\s*[:：]|[가-힣](?=[가-힣\s]))|["“](?=\p{L}{2})|\[(?=\s*[\p{L}]{2})|(?:^|\s{2,}|(?<=[=~])\s)(?=[가-힣]|[a-zA-Z]{2,}[\s.!?]))/u);
  if(cut>=0){
   const note=l.slice(cut).trim().replace(/^(?:<--*|←|>>>|<\s+)\s*/,'').replace(/^\*(.*)\*$/,'$1').trim();
   if(note)captions.push(note);l=l.slice(0,cut)
  }
  geometry.push(l.trimEnd())
 }
 if(desc)captions.push(desc);
 const heads=geometry.flatMap((l,y)=>[...l.matchAll(/\(\s*\\[_ -]*\/\s*\)|\/\\_+\/\\|\|\\_+\/,?\|/g)].map(m=>({y,x:m.index,cat:m[0].startsWith('|')&&m[0].includes(',')})));
 const subjects=[];
 if(heads.length>6)return {geometry,captions,subjects,complex:true};
 for(const y of new Set(heads.map(h=>h.y))){
  const group=heads.filter(h=>h.y===y),bottom=heads.find(h=>h.y>y)?.y??geometry.length;
  group.forEach((h,i)=>{
   const left=i?Math.max(0,h.x-2):0,right=group[i+1]?Math.max(0,group[i+1].x-2):undefined;
   const lines=geometry.slice(y,bottom).map(l=>l.slice(left,right).replace(/[♡♥]/g,' ').trim()).filter(Boolean);
   subjects.push({lines,cat:h.cat})
  })
 }
 return {geometry,captions,subjects}
}
const art17=(()=>{function add(parent,tag,t,cls){let e=node7(tag,t);if(cls)e.className=cls;parent.append(e);return e}
const ko=t=>/[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(t), latin=t=>/[a-zа-яё]{2}/i.test(t);
const ink='#343d48',gold='#ebbb61',rose='#e39b84',cream='#fff9eb';
const p=(d,f='none',s=ink,w=2)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>',dot=(x,y,r,c=ink)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',txt=(x,y,t,size=14,c=ink)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+t.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</text>',g=(x,y,a,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+')">'+a+'</g>',spark=(x,y,r=1,c=gold)=>g(x,y,'<g transform="scale('+r+')">'+p('M0 -8Q1 -1 6 0Q1 1 0 8Q-1 1 -6 0Q-1 -1 0 -8Z',c,c,1)+'</g>'),svg=(a,v='0 0 280 170')=>'<svg viewBox="'+v+'" stroke-linejoin="round" stroke-linecap="round">'+a+'</svg>';
const face=dot(-9,0,2.3)+dot(9,0,2.3)+dot(-16,6,3,rose)+dot(16,6,3,rose);
function bear(){return p('M-20 -9C-35 -17 -18 -33 -11 -19Q0 -23 11 -19C19 -32 35 -17 20 -9C31 22 -29 23 -20 -9Z','#ddb68a')+face+dot(0,6,7,cream)+dot(0,4,2.5)+p('M0 6v2m-4 0q2 3 4 0q2 3 4 0','none',ink,1.3)}
function compose(src,desc,ctx){
 if(/기저귀/.test(ctx+desc))return p('M64 45Q137 51 207 41L211 78Q185 85 178 124Q143 137 100 126Q93 90 65 85Z','#e1eceb')+p('M71 59Q135 67 203 55L199 79Q178 88 172 120Q143 130 106 121Q96 87 73 83Z',cream)+p('M61 58l30 3-2 15-28-2ZM183 59l30-4 1 15-29 5Z','#acd2c9')+(/곰/.test(desc)?g(139,94,bear(),-4):'')+p('M215 105q-9 5-17 0l5-4m-5 4 3 6')+txt(213,101,src.split('<-')[1]?.split('\n')[0].trim()||'',13)+spark(48,85)+spark(193,32,.7)
 if(/잉크/.test(desc)){let a='';for(let i=0;i<44;i++){let t=i*2.4,r=Math.sqrt(i)*10;a+=dot(134+Math.cos(t)*r,89+Math.sin(t)*r*.39,9+i%13,'#1d3852b8')}return p('M28 62q82 10 211-8M41 67L202 60','none','#345672',1.4)+a+dot(51,101,4)+dot(61,115,2)+dot(189,44,3)+dot(224,80,5)+dot(238,75,2)+p('M84 78q17 -9 37 -8','none','#91aab9',2)}
 if(/공룡/.test(desc)&&/크앙/.test(src)){
 let color=/초록|녹색/.test(desc)?'#a8d1ac':'#b4cce5';
 return p('M111 48l13-17 6 24 21-8-4 24 22-3-6 22 24-4-8 21 23-2-2 17-74-15Z',gold)+p('M69 76C44 51 82 27 112 43Q134 46 143 70Q163 117 218 101Q213 126 164 128Q163 143 136 134L108 133Q78 142 83 121Q62 104 69 76Z',color)+p('M84 126Q74 84 104 86Q133 86 137 130Q108 136 84 126',cream,'none')+g(94,62,face)+p('M89 69Q94 73 100 69Q95 85 89 69Z',rose)+p('M79 87Q91 99 82 103L74 99M137 88Q119 104 119 93L124 86M92 131v-4m6 5v-4m47 6v-5m6 5v-5')+spark(57,109)+spark(187,62,.7)+g(35,49,txt(0,0,src.match(/크앙/)?.[0]||'',15),-12)}
 if(/포스트잇/.test(desc)&&/┌/.test(src)&&src.split('\n').length===6)return g(68,25,p('M0 0H144V104L124 125H0Z','#ffedac','#d4b66c',1)+p('M124 125v-22h20','#ecd28a','#d4b66c',1)+p('M41 -8h60V9H41Z','#eab8a595','none')+src.split('\n').filter(v=>v.includes('│')).map((l,i)=>txt(15,31+i*23,l.split('│')[1].trim(),13)).join(''),-3)
 if(/밤하늘/.test(desc))return p('M43 24H237V139H43Z','#2f405d')+p('M45 121l30-13 30 7 32-12 40 9 58-12v37H45Z','#51637c','none')+p('M43 139h194M97 25v113M195 24v114M32 144H248')+p('M164 43a20 20 0 1 0 17 29q-29 4-17-29',cream,'none')+spark(72,67,.85)+spark(120,91,.55)+spark(215,47,.8)+dot(132,47,2,cream)+dot(185,86,1.5,cream)+dot(58,91,1.4,cream)
 return ''
}

function vector(src,raw=false){
 let a='',width=0,rows=src.split('\n')
 const strokes={'◇':'M5 1L10 8 5 15 0 8Z','>':'M0 3L10 8 0 13','_':'M0 15H10','▔':'M0 1H10','│':'M5 0V16','|':'M5 0V16','─':'M0 8H10','┌':'M5 16V8H10','┐':'M0 8H5V16','└':'M5 0V8H10','┘':'M0 8H5V0','(':'M10 0Q1 8 10 16',')':'M0 0Q9 8 0 16','^':'M0 12L5 5 10 12','V':'M0 0L5 15 10 0','/':'M0 16L10 0','\\':'M0 0L10 16','~':'M0 8C3 0 7 16 10 8','-':'M0 8H10','<':'M10 3L0 8 10 13'}
 rows.forEach((l,i)=>{let x=0;for(let c of l.normalize("NFC").replace(/\uFE0F/g,"")){
 let w=c.codePointAt(0)>=0x3000?20:10,b=''
 if(!c.trim()){}else if(raw)b=txt(0,13,c,14)
 else if(c==='♡'||c==='♥')b=p('M5 14C-6 5 3 0 5 5C9 -1 16 5 5 14Z',c==='♥'?rose:'none',ink,1)
 else if(strokes[c])b=p(strokes[c],'none',ink,1.6)
 else if(c==='o'||c==='˚')b=p('M5 4a4 4 0 1 0 .01 0','none',ink,1.5)
 else if(c==='.')b=dot(5,10,1.5)
 else if(c==='*')b=spark(5,8,.8,ink)
 else if(c==='☾')b=p('M8 1A7 7 0 1 0 11 14Q1 9 8 1',ink,'none')
 else if('░▒▓█'.includes(c))b=p('M0 0H10V16H0Z',['#c4cbd0','#8d98a4','#556171',ink]['░▒▓█'.indexOf(c)],'none')
 else b=txt(0,13,c)
 if(b)a+=g(x,i*16,b);x+=w}width=Math.max(x,width)})
 return '<g font-family="Consolas,monospace" transform="translate(140 85) scale('+Math.min(244/width,132/(rows.length*16),1.55)+') translate('+(-width/2)+' '+(-8*rows.length)+')">'+a+'</g>'
}



function original(f,src){let d=add(f,'details');add(d,'summary','원본 보기');add(d,'pre',src)}
function specialBlock(o,b){
 if(b.memo){let box=add(o,'blockquote');for(let t of b.memo)add(box,'div',unwrap14(t),ko(t)?'ko101':'en101');return}
 if(b.pair){
 let [h,k,e,l,q,v]=b.pair,head=add(o,'h3','','paired');add(head,'small',h);add(head,'b',k);
 let a=add(o,'section');add(a,'small',e);add(a,'b',l);
 let z=add(o,'blockquote');add(z,'small',q);add(z,'b',v);return
 }
 if(b.map&&b.map.length===5&&/►.*◄/.test(b.map[2])){
   const f=add(o,'figure'),cols=b.map[0].trim().split(/\s*<─+|─+>\s*/);
   if(cols.length===3){add(f,'div',cols.join(' ↔ '));add(f,'div','↓');add(f,'strong',b.map[2].split(/[►◄]/)[1].trim());add(f,'div',b.map[4].trim());original(f,b.map.join('\n'));return}
   f.remove()
 }
 if(b.map){
 let f=add(o,'figure','','chart'),v=b.map.map(l=>l.trim()),s=v[3]?.split(/<[-─]+>/);
 if(v.length===7&&s?.length===2&&v[4]==='│'&&v[5].startsWith('▼')){
 let cells=[v[0],v[2],s[0],'↔',s[1],v[5],v[6]],grid=add(f,'div','','nodes');
 cells.forEach(t=>add(grid,'div',t));original(f,b.map.join('\n'))
 }else add(f,'pre',b.map.join('\n'));return
 }
}

const stickers20={
 '🍋':p('M-15 1Q-14-12 5-10L13-12 15-3Q16 10-5 11L-15 8Z','#ffda65')+p('M7-10Q6-21 18-15Z','#91bb89'),
 '🍓':p('M-13-6Q0-16 13-6Q11 8 0 15Q-10 10-13-6Z','#ef9091')+p('M-11-10L0-8 7-15 6-9 13-8 1-4Z','#8cbb91')+dot(-4,0,1.5,cream)+dot(4,2,1.5,cream),
 '💵':p('M-18-9H18V10H-18Z','#a5c9a9')+dot(0,0,7,cream)+txt(-4,5,'$',13),
 '🍬':p('M-16-8L0 0 -16 8ZM16-8L0 0 16 8Z',rose)+dot(0,0,9,gold)+p('M-4-4L3 5',cream,cream),
 '📱':p('M-9-15H9V15H-9Z','#a8bbd9')+p('M-3 11H3'),
 '💧':p('M0-15Q19 10 0 11Q-19 10 0-15Z','#96c9ed')
};
function paint21(el,b){
 const {drawing:src,desc='',ctx=''}=b;
 const hint=src+'\n'+desc,lines=src.split('\n');
 const {subjects,geometry}=b;
 if(b.complex)return;
 if(subjects.length&&subjects.length<=6&&!/\bVS\b/i.test(src)&&!subjects.some(x=>x.cat)&&subjects.every(x=>x.lines.length>=2&&x.lines.length<=5)){
  const panel=add(el,'div','',subjects.length>1?'cast21':'solo21');
  for(const subject of subjects){
   drawArt10(panel,subject.lines,'','bun');
   panel.lastChild.dataset.subject='1';const pic=panel.lastChild.querySelector('svg');const effects=subject.lines.flatMap(l=>Array.from(l.matchAll(/(?<![>つっ])(\p{Extended_Pictographic}\uFE0F?)/gu),m=>m[1])).filter(e=>!/[♡♥]/.test(e));if(pic&&effects.length){const label=document.createElementNS(pic.namespaceURI,'text');label.setAttribute('x','182');label.setAttribute('y','92');label.setAttribute('font-size','18');label.setAttribute('stroke','none');label.textContent=effects.join('');pic.append(label)}
  }
  if(subjects.length>1&&/[♡♥]/.test(src))panel.dataset.link='♡';
  return
 }








 const scene=subjects.length?'':b.scene||(/🌊.*🌊/.test(src)?'beach':/@--@|--o-+.*-+o--/.test(src)?'plane':/\/ribbon\\/i.test(src)?'tree':/초음파|ultrasound/i.test(hint)?'scan':/임신\s*테스트/.test(hint)?'test':/^\s*(?:\(\\[_ -]*\/\)|\/\\_+\/\\|\|\\_+\/[,|])/.test(src)&&!/\bVS\b/i.test(src)&&lines.length<6?'bun':'');
 if(scene&&!subjects.length&&!/\bVS\b/.test(src)){
  drawArt10(el,geometry,'',scene);return
 }













 let code=compose(src,desc||b.captions.join(" "),/곰/.test(desc)&&/기저귀/.test(ctx)?'기저귀':'');
 if(/담배꽁초|담뱃재/.test(desc))code=g(139,91,p('M-76-8H43V8H-76Z',cream)+p('M-76-8H-41V8H-76Z',rose)+p('M43-8L53-6 49 9 43 8Z','#95989a')+p('M47-14q-15-9 1-18t1-20')+dot(62,17,3)+dot(79,8,2),-12);
 if(/helmet|헬멧/i.test(hint)&&/[\/\\]/.test(src))code=p('M72 99C63 6 198 2 206 84L194 125H97Z','#b4c8d6')+p('M80 72Q143 60 198 75L184 97Q135 113 91 95Z','#52667a')+g(116,49,stickers20['🍓']&&src.includes('🍓')?stickers20['🍓']:'')+g(158,48,src.includes('🍋')?stickers20['🍋']:'')+txt(96,123,src.match(/\[[\w -]{1,16}\]/)?.[0]||'',12);
 const f=add(el,'figure');
 const grid=geometry.join('\n').replace(/\t/g,'    ').trimEnd();
 if(!code&&grid.length<=1200&&geometry.length<=22&&geometry.every(x=>x.length<=90)&&!/[a-z가-힣]{4}/i.test(grid)&&/[\\\/|_│┌~▔☾^░▒▓█*]/.test(grid))
  code=vector(grid);

 if(code){
  const pic=add(f,'div');pic.innerHTML=svg(code);pic.setAttribute('role','img');pic.setAttribute('aria-label',desc||src);
 }else add(f,'pre',src,'drawing20')
}
// Immutable vector fragments. No user text is ever parsed as markup.
const motifs26={
 cat:['고양이|냥이|\\b(?:cat|kitten|kitty)s?\\b','🐱🐈😺😸', 'M34 41L31 13Q32 9 37 12L55 25Q65 22 75 25L93 12Q98 9 98 15L95 43Q109 79 65 80Q20 79 34 41Z','#fff0d9','M39 29l-1-9 10 8M82 28l10-8-1 10M60 26v8m9-8v8M39 57l-16-4m16 9-16 4m68-9 16-4m-16 9 16 4'],
 dog:['강아지|댕댕이|개(?:가|를|의| 그림)|\\b(?:dog|puppy|pup|dogs|puppies)\\b','🐶🐕🦮', 'M33 44Q36 19 65 21Q94 19 97 44Q104 82 65 80Q26 82 33 44Z','#fff3dd','M67 22q-7 8-3 17', '<path fill="#ca946b" d="M41 26Q23 18 15 56Q16 73 31 64L46 32ZM89 26Q107 18 115 56Q114 73 99 64L84 32Z"/><path fill="#ff9998" d="M60 63v6q5 9 10 0v-6"/>'],
 bear:['곰돌|곰(?=[\\s이가을은의과도에]|$)|\\b(?:bear|teddy|bears)\\b','🐻🧸','M36 36C13 23 39 3 48 24Q65 17 82 24C91 3 117 23 94 36Q113 80 65 81Q17 80 36 36Z','#edc19a','M34 26q1-7 8-3m46 0q7-4 8 3','<ellipse cx="65" cy="59" rx="14" ry="11" fill="#fff1de" stroke="none"/>'],
 bird:['(?:아기|작은|노란|파랑|참|아기 )새(?=[\\s가를는의와]|$)|(?:^|\\s)새(?=[가를는의와]|$)|병아리|\\b(?:bird|chick|sparrow)s?\\b','🐦🐤🐥🐣','M38 44Q40 18 65 20Q90 18 92 49L107 57Q101 78 67 78Q28 79 38 44Z','#fff2ab','M62 20q-9-14 1-9l4 7q4-13 10-9M48 62q12 16 29 0M57 78v6m16-6v6','<path fill="#efa147" d="M58 54l7-4 7 4-7 6Z"/>'],
 dino:['공룡|\\b(?:dino|dinosaur|t-rex)s?\\b','🦕🦖','M29 49Q22 29 48 28Q68 11 85 28Q98 36 95 57Q108 67 116 54Q114 83 74 80H57Q34 76 37 62Q27 59 29 49Z','#c6e4bf','M51 75v6h9m17-6v6h9M38 48h1m6 0h1M37 57q10 5 18-1','<path fill="#7db596" d="M56 24l8-13 8 10 10-8 4 15 14-4-5 14 13 3-12 10Z"/>'],
 fish:['물고기|금붕어|\\b(?:fish|goldfish)\\b','🐟🐠','M88 42L108 29Q114 48 108 67L88 54Q63 86 26 48Q63 10 88 42Z','#ffd3a5','M50 30q12 18 0 36M70 43l10 6-10 6M29 48l7 2','<circle cx="42" cy="44" r="2.4" fill="currentColor"/>']
};
function stamp26(type,face,held){
 const [, ,shape,color,detail,overlay='']=motifs26[type];
 const profile=['dino','fish'].includes(type),beak=type==='bird';
 const eyes=/[ㅠㅜ]|T[_ .-]*T/.test(face)?'M49 47h8m-4 0v8m20-8h8m-4 0v8':/[\^ᵔ]/.test(face)?'M49 47q4-8 8 0m16 0q4-8 8 0':'M53 46v2m24-2v2';
 const muzzle='<path d="M62 55l3 2 3-2ZM65 57v3q-5 7-9 0m9 0q5 7 9 0"/>';
 const ahead=type==='dino'?overlay:'';
 return '<svg viewBox="0 0 130 104" aria-hidden="true"><g stroke="#383545" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+ahead+'<path fill="'+color+'" d="'+shape+'"/>'+(ahead?'':overlay)+'<path d="'+detail+'"/>'+(profile?(type==='dino'?'<path stroke-width="4" d="M72 38v2"/>':''):'<path stroke="#f6a6a2" stroke-width="5" d="M43 54h6m32 0h6"/><path stroke-width="3.3" d="'+eyes+'"/>'+(beak?'':muzzle))+(held?'<path fill="'+color+'" d="M52 75c-12-6-15 13-1 10l7-4Zm26 0c12-6 15 13 1 10l-7-4Z"/>':'')+'</g></svg>'
}
const aliases26=Object.entries(motifs26).map(([id,[pattern,icons]])=>({id,re:new RegExp(pattern,'iu'),icons:Array.from(icons)}));
function hints26(el,b){
 const src=b.drawing||'',desc=b.desc||'',lines=src.split('\n');
 if(!src||src.length>1600||lines.length>22||desc.length>320||!segments22)return false;
 const names=t=>aliases26.filter(x=>x.re.test(t)||x.icons.some(i=>t.includes(i)));
 const global=names(desc);
 const ambiguous=/(?:인형|잠옷|무늬|코스튬|닮은|아닌|아니라|\b(?:toy|costume|not|like|print|plush)\b)/i.test(desc);
 if(ambiguous)return false;
 const split=lines.map(l=>l.split(/\s+(?:(?:<--+|←)\s*)/));
 if(split.some(r=>r.length>2))return false;
 const geometry=split.map(x=>x[0]),grid=layout22(geometry);
 if(!grid)return false;
 const {cells,runs}=grid;
 const cuts=runs.filter(r=>/^(?:[+♡♥=→]|vs)$/i.test(r.t)&&cells.some(p=>p.x<r.x)&&cells.some(p=>p.x>=r.end)&&!cells.some(p=>p.y!==r.y&&p.x<r.end&&p.x+p.w>r.x)).sort((a,b)=>a.x-b.x);
 if(cuts.length>3)return false;
 const groups=[];let offset=0;
 for(const cut of [...cuts,{x:Infinity}]){
  const block=cells.filter(p=>p.x>=offset&&p.x<cut.x);offset=cut.end;
  if(!block.length)return false;
  const start=Math.min(...block.map(p=>p.x)),rows=[];
  for(const p of block){const row=rows[p.y]??={end:start,text:''};row.text+=' '.repeat(Math.max(0,p.x-row.end))+p.c;row.end=p.x+p.w}
  const raw=rows.map(x=>x?.text||'').join('\n').trimEnd(),subject=raw.replace(/[>つっ]\s*\p{Extended_Pictographic}/gu,''),local=names(subject);
  const props=names(Array.from(raw.matchAll(/[>つっ]\s*(\p{Extended_Pictographic})/gu),m=>m[1]).join(""));
  const clues=cuts.length?local:names(subject+' '+desc+' '+split.map(x=>x[1]||'').join(' ')).filter(m=>!props.includes(m)||local.includes(m));
  const faceRows=raw.split('\n').filter(t=>/[（(ʕUᐠ<]/.test(t)&&/[)）ʔUᐟ>]/.test(t)&&/(?:[•●oO.ᵔ^Tㅠㅜ◕°・][ _ᴥωᆺ▽.ㅅvз꒳ᴗ‿︿-]{0,6}){2}/u.test(t));
  if(clues.length!==1||faceRows.length!==1||raw.split('\n').length>6||/\(\\[_ -]*\/\)|\s{3,}[\\|/].*[\\/|]/.test(faceRows[0]))return false;
  const clue=clues[0],icons=block.filter(p=>/\p{Extended_Pictographic}/u.test(p.c));
  if(icons.filter(p=>clue.icons.includes(Array.from(p.c)[0])).length>1)return false;
  if(!cuts.length&&global.length&&local.length&&global.some(m=>!props.includes(m)&&m!==local[0]))return false;
  const others=icons.filter(p=>!clue.icons.includes(Array.from(p.c)[0]));
  const held=others.filter(p=>block.some(q=>q.y===p.y&&/[>つっ]/.test(q.c)&&p.x-q.x-q.w>=0&&p.x-q.x-q.w<2));
  if(props.includes(clue)&&!local.includes(clue)||held.length>1||others.length>4||/[\p{L}\d]{3,}/u.test(raw)||/[|│]{2}|={3}|─{3}/.test(raw))return false;
  const face=faceRows[0];
  if(clue.id!=='dog'&&/U.*U/.test(face)||clue.id!=='cat'&&/\/\\[_ ]+\/\\/.test(raw)||clue.id!=='bear'&&/ʕ.*ʔ/.test(raw))return false;
  groups.push({raw,face,id:clue.id,held:held[0],extras:others.filter(p=>!held.includes(p)),center:(start+Math.max(...block.map(p=>p.x)))/2})
 }
 if(!groups.length||cuts.length&&global.some(m=>!groups.some(g=>g.id===m.id)))return false;
 const fig=add(el,'figure','','hint26'),band=add(fig,'div','','pack26');
 for(const [i,g] of groups.entries()){
  if(i)add(band,'div',cuts[i-1].t,'sign26');
  const slot=add(band,'div','','motif26');slot.dataset.motif=g.id;slot.setAttribute('role','img');slot.setAttribute('aria-label',g.raw);
  slot.innerHTML=stamp26(g.id,g.face,g.held);
  if(g.held)add(slot,'span',g.held.c,'held26');
  for(const side of [true,false]){
   const marks=g.extras.filter(p=>(p.x<g.center)===side).map(p=>p.c).join('');
   if(marks)add(slot,'span',marks,side?'left26':'right26')
  }
 }
 const notes=[...split.map(x=>x[1]).filter(Boolean),desc].filter(Boolean);
 if(notes.length)caption25(add(fig,'figcaption'),notes);
 original(fig,b.src);return true
}
function ink27(el,b){
 const lines=b.drawing.split('\n');
 if(lines.length<3||lines.length>24||b.drawing.length>1200||b.subjects.length||/[\p{L}\d]{2}|[░-▓]|[─│]|[-=]{2,}>/u.test(b.drawing))return false;
 const grid=layout22(lines);if(!grid||grid.cells.length>350)return false;
 const {cells}=grid,edges=[],rest=[];
 const left=Math.min(...cells.map(c=>c.x)),w=Math.max(...cells.map(c=>c.x+c.w))-left;
 if(w>54)return false;
 const edge=(a,b,c,d)=>edges.push([{x:a,y:b},{x:c,y:d}]);
 for(const p of cells){
  const x=(p.x-left)*2,y=p.y*2;
  switch(p.c){
   case '_':edge(x,y+2,x+2,y+2);break;
   case '-':edge(x,y+1,x+2,y+1);break;
   case '|':edge(x+1,y,x+1,y+2);break;
   case '/':edge(x+2,y,x,y+2);break;
   case '\\':edge(x,y,x+2,y+2);break;
   default:rest.push(p)
  }
 }
 if(edges.length<7||edges.length<cells.length*.5||!edges.some(([a,b])=>a.x!==b.x&&a.y!==b.y))return false;
 // Join adjacent ends on a half-cell grid, preserving parallel strokes.
 const nodes=new Map();
 function vertex(p){
  const k=p.x+':'+p.y;if(!nodes.has(k))nodes.set(k,{...p,links:[]});return nodes.get(k)
 }
 function link(a,b){a.links.push(b);b.links.push(a)}
 edges.forEach(([a,b])=>link(vertex(a),vertex(b)));
 // Split a stroke when another stroke meets its interior.
 for(const [a,b] of edges){
  const m=nodes.get((a.x+b.x)/2+':'+(a.y+b.y)/2);
  if(m){const u=vertex(a),v=vertex(b);u.links.splice(u.links.indexOf(v),1);v.links.splice(v.links.indexOf(u),1);link(u,m);link(m,v)}
 }
 const tips=[...nodes.values()].filter(n=>n.links.length===1);
 for(const n of tips){
  if(n.links.length!==1)continue;
  const q=n.links[0],dx=n.x-q.x,dy=n.y-q.y;
  const choices=[];
  for(const [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const m=nodes.get((n.x+i)+':'+(n.y+j));
   if(!m||m.links.length>3||m===q||m.links.includes(n))continue;
   if(dx*i+dy*j<0&&!(dx&&dy)||m.links.some(r=>r.x===m.x&&j*(m.y-r.y)>0||r.y===m.y&&i*(m.x-r.x)>0))continue;
   if(!m.links.some(r=>r.x!==m.x&&i||r.y!==m.y&&j)&&!(dx*i+dy*j))continue;
   choices.push(m)
  }
  if(choices.length===1)link(n,choices[0])
 }
 for(const n of tips){
  if(n.links.length!==1)continue;
  const a=n.links[0];
  if(a.y!==n.y)continue;
  const m=nodes.get((n.x+2*Math.sign(n.x-a.x))+':'+n.y);
  if(m&&m.links.some(r=>r.y!==n.y)&&!nodes.has((n.x+m.x)/2+':'+n.y))link(n,m)
 }
 const X=n=>n.x*5+9,Y=n=>n.y*6+9;
 const path=ns=>'M'+ns.map(n=>X(n)+' '+Y(n)).join('L');
 // Trace bounded faces by following the next clockwise edge.
 const seen=new Set(),fills=[],strokes=[];
 for(const n of nodes.values()){
  n.links.sort((a,b)=>Math.atan2(a.y-n.y,a.x-n.x)-Math.atan2(b.y-n.y,b.x-n.x));
  for(const m of n.links)if(n.x<m.x||n.x===m.x&&n.y<m.y)strokes.push(path([n,m]))
 }
 for(const start of nodes.values())for(const next of start.links){
  let a=start,c=next,area=0;const poly=[];
  for(;;){
   const key=[a.x,a.y,c.x,c.y].join(',');
   if(seen.has(key))break;
   seen.add(key);poly.push(a);area+=a.x*c.y-a.y*c.x;
   const k=c.links.indexOf(a);a=c;c=c.links[(k+c.links.length-1)%c.links.length]
  }
  if(area>=8)fills.push('<path fill="'+['#fff0c9','#d8eff1','#ffdfd4'][fills.length%3]+'" d="'+path(poly)+'Z"/>')
 }
 if(!fills.length&&[...nodes.values()].filter(n=>n.links.length>1).length<7)return false;
 const W=w*10+18,H=lines.length*12+18;
 const fig=add(el,'figure','','ink27'),box=add(fig,'div');
 fig.style.cssText='margin:10px auto;text-align:center';
 box.style.cssText='margin:0 auto;width:'+Math.min(320,W*1.55,260*W/H)+'px;max-width:100%';
 box.innerHTML='<svg style="display:block;width:100%;height:auto" viewBox="0 0 '+W+' '+H+'" role="img">'+fills.join('')+'<g stroke="#39394e" fill="none" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+strokes.join('')+'"/></g></svg>';
 const svg=box.firstChild,g=svg.lastChild;svg.setAttribute('aria-label',b.drawing);
 function put(tag,attrs,parent=g){const t=document.createElementNS(svg.namespaceURI,tag);for(const k in attrs)t.setAttribute(k,attrs[k]);parent.append(t);return t}
 for(const p of rest){
  const x=9+(p.x-left+p.w/2)*10,y=15+p.y*12,c=p.c;
  const row=cells.filter(k=>k.y===p.y),at=row.indexOf(p);
  if(c==='['&&row[at+1]?.c===']'&&row[at+1].x===p.x+1){put('rect',{x:x-2,y:y-4,width:14,height:10,rx:1,fill:'#fcfcff'});rest.splice(rest.indexOf(p)+1,1)}
  else if(c==='('&&/[oO○●]/.test(row[at+1]?.c||'')&&row[at+2]?.c===')'&&row[at+2].x===p.x+2){put('circle',{cx:x+10,cy:y+2,r:8,fill:'#39394e'});put('circle',{cx:x+10,cy:y+2,r:3.8,fill:'#fdf7ea'});rest.splice(rest.indexOf(p)+1,2)}
  else if(c==='V')put('path',{d:'M'+(x-5)+' '+(y-6)+'l5 10 5 -10'})
  else if(/[oO○•●]/.test(c))put('circle',{cx:x,cy:y,r:/[•]/.test(c)?2:4,fill:/[•●]/.test(c)?'#39394e':'#fffdf5'});
  else if(/[()]/.test(c)){const s=c==='('?1:-1;put('path',{d:'M'+(x+s*4)+' '+(y-6)+'q'+(-s*10)+' 6 0 12'})}
  else if(c==='~')put('path',{d:'M'+(x-5)+' '+y+'q2.5 -4 5 0t5 0',stroke:'#489bac'});
  else put('text',{x,y:y+4,'text-anchor':'middle',style:'font:12px monospace;fill:#39394e'},svg).textContent=c
 }
 if(b.desc)caption25(add(fig,'figcaption'),[b.desc]);
 original(fig,b.src);return true
}
function illustration(el,b){
 const plan=b.geometry?b:{...b,...scene21(b.drawing,b.desc)};
 if(hints26(el,plan))return;
 if(compose23(el,plan)){original(el.firstChild,b.src);return}
 const a=layout22(plan.drawing.split('\n'));
 const spatial=a&&(a.base.length||a.links.some(x=>x.role==='junction'||/[→▶+]/.test(x.p.c))||/\bVS\b|[-─]{2,}>|(?:^|\n)\s*[|│║]{2}|[─│]{2,}/im.test(plan.drawing)||a.layers.length>=2||/^\s*[|│║].*[|│║]\s*$/gm.test(plan.drawing)&&plan.drawing.includes('\n')&&!/<--/.test(plan.drawing)||plan.subjects.some(q=>q.lines.join('').match(/\p{Extended_Pictographic}/gu)?.length>1&&!/(?:\p{Extended_Pictographic}\uFE0F?\s*){2}/u.test(q.lines.join(''))));
 // Keep dense geometry on one proportional grid. Do not let a border turn nested line art into prose.
 if(ink27(el,plan))return;
 if(spatial&&a&&plan.drawing.length<=1200&&plan.geometry.length<=22&&!plan.subjects.length&&!a.base.length&&!a.links.length){
  const dense=plan.geometry.filter(l=>/[|│_\\/\u2591-\u2593]/.test(l)).length;
  if(dense>=3&&!/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(plan.drawing)&&plan.geometry.every(l=>l.length<=62)){
   const f=add(el,'figure','','docShape25'),art=add(f,'div');
   art.innerHTML=svg(vector(plan.drawing));art.setAttribute('aria-label',plan.drawing);
   if(plan.desc)caption25(add(f,'figcaption'),[plan.desc]);
   original(f,b.src);return
  }
  // A recognized scene may have independent layers. Keep its unpainted symbols and text.
  if(a.layers.length>=2&&!plan.geometry.some(l=>/\bVS\b|--+>/.test(l))){
   const probe=node7('div','');paint21(probe,plan);
   if(probe.querySelector('.art13 svg path')){
    const f=probe.querySelector('figure');f.querySelectorAll('details').forEach(n=>n.remove());
    const labels=plan.captions.slice(),extras=[];
    for(const l of plan.geometry){
     if(labels.includes(l.trim()))continue;
     const tail=l.match(/\([^()\n]{1,12}\)[\p{L}]*(?:\s+\([^()\n]{1,12}\)[\p{L}]*)*/u);
     if(tail)extras.push(tail[0]);
    }
    if(extras.length)add(f,'div',extras.join(' '),'detail25');
    if(labels.length)caption25(add(f,'figcaption'),labels);
    const rendered=f.textContent.replace(/\s/g,'');
    if((plan.drawing.match(/[\p{L}\p{N}]+|\p{Extended_Pictographic}/gu)||[]).every(w=>rendered.includes(w)||/^[oO]$/.test(w))){
     el.append(f);original(f,b.src);return
    }
   }
  }
 }

 if(spatial&&spatial22(el,plan)){original(el.firstChild,b.src);return}
 paint21(el,plan);
 if(!el.querySelector('svg')&&a){el.replaceChildren();if(spatial22(el,plan)){original(el.firstChild,b.src);return}}
 const {captions,subjects}=plan;
 el.querySelectorAll('details').forEach(n=>n.remove());
 const pic=el.querySelector('svg');
 if(pic){
  const holder=el.children.length===1&&el.firstElementChild.matches('figure')?el.firstElementChild:el;
  const notes=captions.slice();
  // Preserve any prose embedded in unclassified rows in reading order.
  const missing=plan.geometry.map(x=>x.match(/[\p{L}]{3,}.*/u)?.[0]).filter(x=>x&&!el.textContent.includes(x));
  if(missing.length)notes.unshift(...missing);
  if(notes.length){
   const cap=add(holder,'figcaption');
   caption25(cap,notes)
  }
  if(subjects.length>1&&el.querySelectorAll('[data-subject]').length!==subjects.length)throw Error('objects');
  original(holder,b.src)
 }else{
  el.replaceChildren();add(el,'pre',b.src,'drawing20')
 }
}





return {illustration,stickers20,specialBlock}})();

// Document planner. No DOM, no rewriting source. Every line belongs to exactly one root.
const journal20=(()=>{
 const ko=s=>/[가-힣ㄱ-ㅎ]/.test(s), latin=s=>/[a-zа-яё]{2}/i.test(s);
 const fence=/^(\x60{3,}|~{3,})([\w가-힣 -]*)$/;
 const rule=/^[─━═┌┐└┘╔╗╚╝╠╣╬╦╩┏┓┗┛┣┫╋┬┴┼├┤=+_-]{3,}$/;
 const task=/^(?:[-•▪→➜➤]|->)?\s*(?:\[\s*([xXvV✓✔✗✘ ]?)\uFE0F?\s*\]|([☑☐☒□✅❌]))\s*(?=\S)/u;
 const score=/^(?:→|->|[*★•-])?\s*(?:\[([^\]]{1,140})\]|([^:：\n]{1,140}?))\s*[:：]?\s*((?:[★☆💀💢💔⭐]\uFE0F?){2,12})\s*[:：]?\s*(.*)$/u;
 const field=/(?:DATE|WEATHER|MOOD|BGM|LOCATION|CURRENT FUEL|STATUS|LOOT|날짜|날씨|기분|장소)\s*[:：]/i;
 const edges=/^[│┃║|](.*)[│┃║|]$/;
 const clean=x=>x.trim().replace(/^\*\*(.*)\*\*$/,'$1').replace(/^#{1,6}\s+/,'').trim();
 const caption=/^\*?\((.+)\)\*?$/;
 const doodle=x=>/^[\s|│\\/_().'"\x60~<>╱╲\[\]░▒▓█☾★@-]/.test(x)&&(/[\\/_|│~><░▒▓█☾@]{1}/.test(x)||/^[('".\x60]/.test(x))&&(!/[a-z가-힣]{3}/i.test(x)||/<--|←|^\s*[|/\\].*[|/\\]|^\s*[\(\[].*[)\]]\s*(?:[<→]|["“])|^\s*>\s*.\s*</.test(x));
 function classify(line,i){
  const t=line.trim(),v=clean(t),f=t.match(fence),edge=t.match(edges),check=v.match(task),rating=v.match(score);
  const title=!/^\s{2,}\d+[.)]/.test(line)&&/^(?:#{1,6}\s|■|★(?!\s*P\.S)|📊|📋|📂|📌|✈️?|\[\s*(?:\d+[.)]|[^\]]{2,140}\]$)|\d+[.)]\s+[^.?!]{1,105}$)/u.test(t)&&!check&&!rating;
  if(rating&&/\[\s*$/.test(rating[2]||'')&&/^\]/.test(rating[4])){rating[2]=rating[2].replace(/\[\s*$/,'').trim();rating[4]=rating[4].replace(/^\]\s*[:：]?\s*/,'')}
  if(rating&&/\(\s*$/.test(rating[1]||rating[2])&&/^\)/.test(rating[4])){
   const k=rating[1]?1:2;rating[k]=rating[k].replace(/\(\s*$/,'').trim();rating[4]=rating[4].replace(/^\)\s*[:：]?\s*/,'')
  }
  return {i,line,t,v,f,edge,check,rating,title,bar:rule.test(t),art:doodle(t)&&!check&&!rating&&!/^[-•*]\s+\p{L}/u.test(t),list:/^(?:[-•▪*]\s+|\d+[.)]\s+)/.test(t)}
 }
 const bare21=t=>t.replace(/^(\s*)\x60([^\x60]+)\x60/,'$1$2');
 const label21=/^(?:\p{Extended_Pictographic}\uFE0F?\s*)?(?:DATE|WEATHER|MOOD|LOCATION|BGM|날짜|날씨|장소|기분|\p{Lu}{2,}(?: \p{Lu}+){0,3})\s*[:：]/u;
 const person21=(t,next)=>/^(?:\p{Extended_Pictographic}\uFE0F?\s*)?.{1,92}$/u.test(t)&&/^(?:[-└↳•]\s*)?(?:status|상태)\s*[:：]/i.test(next||'');
 const shape21=r=>r&&(!r.f||/^~{4,}$/.test(r.t))&&!r.check&&!r.rating&&!r.bar&&/^(?:[\\/|_~\x60.()><*^◇✧╱╲-][\\/|_\s~\x60.()><*^◇╱╲·•oOㅇㅎ,'"-]|[✧◇★♡]$|(?:\p{Extended_Pictographic}[\s\uFE0F]*){3})/u.test(bare21(r.t).trim())&&(!/^[-*]\s*[\p{L}\d]/u.test(r.t)||/[~_]{3}/.test(r.t));
 function discover(rows){
  const proposals=[],stack=[],N=rows.length;
  const add=(a,b,kind,priority)=>proposals.push({a,b,kind,priority});
  for(const r of rows){
   const {i,t,f,v,rating}=r;
   // Extend a connected drawing over annotated rows. Only span short, aligned artwork.
   if(!f&&!r.edge&&!r.check&&!r.rating&&/[←]|<--|\s{2,}\[/.test(r.line)&&r.line.length<400){
    let j=i,last=null,notes=0,forms=0;
    for(;j<N&&j-i<24;j++){
     const x=rows[j];if(!x.t||x.edge&&x.edge[1].trim()||x.f||x.check||x.rating||x.line.length>400)break;
     const a=x.line.split(/\s+(?:<--+|←)\s*|\s{2,}(?=\[[^\]]+\])/)[0].trimEnd();
     const start=a.search(/\S/);if(start<0||a.length>90||!/[^\s\p{L}\p{N}]/u.test(a)||!/[\\/_│|★☆✧◇╱╲]/.test(a))break;
     if(/[\p{L}\p{N}]/u.test(a)&&!/[\\/|│].*[\\/|│]/.test(a))break;
     if(last&&(last.start>a.length+1||start>last.end+1))break;
     last={start,end:a.length};if(a.length<x.line.trimEnd().length)notes++;
     if(/[\\/|│_]/.test(a))forms++
    }
    if(j-i>=3&&notes>=1&&forms>=2)add(i,j,'sketch',94)
   }

   if(/^\x60[^\x60]+\x60\s*\*\(.+\)\*$/.test(t))add(i,i+1,'sketch',82);
   if(!r.f&&!r.check&&!r.rating&&t){
    const shape=x=>x&&!x.check&&!x.rating&&(!x.f||/^~{5,}$/.test(x.t))&&x.t&&x.t.length<181&&(
     /^[\s\p{Extended_Pictographic}\uFE0F│─━┌┐└┘✧◇|\\/.()_+~=<>‾*^'-]+$/u.test(x.t)||
     /^(?:[│┌└].*[│┐┘]\s+.*[│┐┘]|\[[^\]]{1,12}\](?:\s+\[[^\]]{1,12}\])*|[(/\\].*[)\\]|[|\\/].*\p{Extended_Pictographic})$/u.test(x.t)&&!/[가-힣a-z]{10}/i.test(x.t));
    if(shape(r)&&!shape(rows[i-1])){
     let j=i+1;while(j<N&&j-i<40&&(shape(rows[j])||!rows[j].t&&shape(rows[j+1])&&/^~{5,}$/.test(rows[j+1].t)))j++;
     const area=rows.slice(i,j).map(x=>x.t);
     if(!r.f&&area.length>=3&&area.some(t=>/[-─]{3,}|[│▶]|[=~_]{4,}/.test(t))&&area.some(t=>/^~{5,}$|[|/\\]|┐\s+┌/.test(t))&&!area.some(t=>/^[-*]\s+\p{L}/u.test(t))&&!area.every(t=>/^[|│].*[|│]$/.test(t)))add(i,j+Number(/^\*\(.+\)\*$/.test(rows[j]?.t||'')),'sketch',area.some(x=>/^[-~]{6,}$/.test(x)||/^\p{Extended_Pictographic}$/u.test(x)||/┐\s+┌/.test(x))?89:86)
    }
   }
   if(!r.f&&!r.check&&!r.rating&&/^[\\/_()│|✧★]/.test(t)&&!/[가-힣a-z]{3}/i.test(t)){
    let k=i+1;while(k<N&&k-i<14&&!rows[k].f&&!rows[k].check&&!rows[k].rating&&/^[\\/_()│|✧★>-]/.test(rows[k].t)&&!/^[-*]\s+\p{L}/u.test(rows[k].t))k++;
    if(k-i>=2&&rows.slice(i,k).some(x=>/\s(?:\+|VS|--+>)\s/.test(x.t)))add(i,k,'sketch',92)
   }
   if(!r.edge&&!r.title&&label21.test(v)&&!label21.test(rows[i-1]?.v||'')){
    let j=i+1,last=j;
    while(j<N&&j-i<32&&(!rows[j].t||label21.test(rows[j].v))){if(rows[j].t)last=j+1;j++}
    if(last>i+1)add(i,last,'metadata',72)
   }
   if(!r.edge&&person21(v,rows[i+1]?.v)&&!rating){
    let j=i+2;while(j<N&&j-i<36&&rows[j].t&&!rows[j].title&&!rows[j].check&&!rows[j].rating&&!person21(rows[j].v,rows[j+1]?.v))j++;
    add(i,j,'person',74)
   }
   if(shape21(r)&&!shape21(rows[i-1])){
    let j=i+1;while(j<N&&j-i<32&&shape21(rows[j]))j++;
    const area=rows.slice(i,j).map(x=>x.t).join('\n');
    if(j-i>=2&&(/[\\/_|~]{1}/.test(area)||/\x60/.test(area))&&!rows.slice(i,j).every(x=>x.edge&&x.t.split('|').length>3)){
     while(j<N&&j-i<36&&(/^\*?\((?:번역\s*[:：]|[가-힣]).*\)\*?$/.test(rows[j].t)||/^[=←]/.test(rows[j].t)))j++;
     add(i,j,'sketch',87)
    }
   }
   if(f&&(!stack.length||stack.at(-1).f[1]===f[1]||f[1][0]===stack.at(-1).f[1][0]&&f[1].length<stack.at(-1).f[1].length)){
    const start=stack.at(-1);
    if(start&&start.f[1]===f[1]&&!f[2]){
     stack.pop();const part=rows.slice(start.i+1,i),cap=caption.test(rows[i+1]?.t||'');
     const doc=part.some(x=>x.title||x.check||x.rating||field.test(x.v))&&part.some(x=>x.bar||x.check||x.rating||x.v.length>65);
     if(/^(유저정보|유저 정보|상태창)$/.test(start.f[2]))add(start.i,i+1,'info',110);
     else if(!cap&&(doc||/일기|diary/.test(start.f[2])||part.some(x=>/[┬╦┳]/.test(x.t)))){
      add(start.i,start.i+1,'separator',100);add(i,i+1,'separator',100)
     }else add(start.i,i+1+Number(cap),cap||part.some(x=>x.art)?'sketch':'plain',100)
    }else if(stack.length<16)stack.push(r)
   }
   if(/^[┌╔┏][━─═┬╦┳]+[┐╗┓]$/.test(t)){
    let j=i+1;while(j<N&&j-i<500&&!/^[┌╔┏└╚┗]/.test(rows[j].t))j++;
    if(/^[└╚┗][─━═┴╩┻]+[┘╝┛]/.test(rows[j]?.t||''))add(i,j+1,'frame',90)
   }
   if(/^\|.*\|$/.test(t)&&!rows[i-1]?.t.startsWith('|')&&t.split('|').length>=4){
    let j=i+1;while(j<N&&/^\|.*\|$/.test(rows[j].t))j++;
    if(j-i>1)add(i,j,'frame',85)
   }
   if(/^★.*★$/.test(v)&&!rating){
    let j=i+1;while(j<N&&rows[j].t&&j-i<12&&!rows[j].title)j++;
    const q=rows.slice(i+1,j).findIndex(x=>/^>?\s*["“]/.test(x.v));
    if(q>0&&rows[i+q+2]?.v.startsWith('(')){
     let k=i+q+2;while(k<j&&!rows[k].v.endsWith(')'))k++;
     if(k<j)add(i,k+1,'paired',69)
    }
   }
   if(/^\[([^\]]+)\]\s+\[([^\]]+)\]$/.test(v)){
    let j=i+1;while(j<N&&/^[•▪*-]\s*.+?\s+[•▪]\s*.+$/.test(rows[j].v))j++;
    if(j-i>1)add(i,j,'columns',80)
   }
   if(r.edge&&!rows[i-1]?.edge){
    let j=i;while(j<N&&rows[j].edge&&j-i<60)j++;
    const slice=rows.slice(i,j);
    if(slice.length>1&&slice.every(x=>!/[│┃║|]/.test(x.edge[1]))){
     const glyphs=slice.filter(x=>/^[.\\/|_\x60'~-]/.test(x.edge[1].trim())).length;
     add(i,j,glyphs>=2?'sketch':'frame',86)
    }
   }
   if(t&&/^(?:\|\\[_ -]+\/|\/\\_+\/\\|\(\s*\\[_ -]*\/\s*\))/.test(t)){
    let j=i+1;while(j<N&&j-i<6&&rows[j].t&&!rows[j].bar&&(rows[j].art||/^(?:[>\/\\|]|[_.,-]+[|])/.test(rows[j].t)))j++;
    if(j-i>1)add(i,j,'sketch',81)
   }
   if(!t||rows[i-1]?.t&&!rows[i-1].bar)continue;
   let j=i;while(j<N&&rows[j].t&&!rows[j].bar&&j-i<40)j++;
   const group=rows.slice(i,j),src=group.map(x=>x.line).join('\n');
   if(group.some(x=>/^[│|]\s*(?:[│|]|$)/.test(x.t))&&/[▼►◄]/.test(src))add(i,j,'map',82);
   if(group.length>=2&&group.length<=18&&!group.some(x=>x.check||x.rating)&&
    (/\/ribbon\\|@--@|🌊.*🌊|<--.*\n.*[|/\\]|^[\s|]*(?:\\[_ -]*\/|\/\\_+\/\\|\(\\[_ -]*\/\))/u.test(src)||group.filter(x=>x.art).length>=2&&group.every(x=>x.art||caption.test(x.t)||/^\s*[>\/\\|]/.test(x.t))))add(i,j,'sketch',78);
   if(group.length>=2&&group.length<=12&&/^★.*★$/.test(r.v)&&group.some(x=>/^>?\s*["“]/.test(x.v))&&ko(src))add(i,j,'paired',68)
  }
  return proposals
 }
 function plan(raw){
  const rows=raw.split(/\r\n?|\n/).map(classify),owner=Array(rows.length),roots=[];
  for(const p of discover(rows).sort((x,y)=>y.priority-x.priority||x.a-y.a)){
   if(owner.slice(p.a,p.b).some(Boolean))continue;
   owner.fill(p,p.a,p.b)
  }
  const split=r=>!r.t||r.bar||r.check||r.rating||r.title||r.list||r.f||r.edge||/^(?:└|↳|→|P\.S\.|★ P\.S\.|> )/.test(r.t)||field.test(r.v.slice(0,20));
  for(let i=0;i<rows.length;){
   const r=rows[i],p=owner[i];let j=p?.b||i+1;
   let kind=p?.kind||(!r.t||r.bar?'separator':r.check?'task':r.rating?'rating':r.title?'title':r.edge||r.f?'plain':r.list?'bullet':'text');
   if(!p&&['text','task','bullet','rating'].includes(kind)){
    const balance=t=>[...t].reduce((n,c)=>n+('([{“'.includes(c)?1:')]}”'.includes(c)?-1:0),0);
    let depth=balance(r.v),quote=(r.v.match(/"/g)||[]).length%2;
    while(j<rows.length&&!owner[j]){
     const n=rows[j];
     if(j-i>=100||n.f||n.bar||n.edge)break;
     const open=depth>0||quote;
     depth+=balance(n.v);quote^=(n.v.match(/"/g)||[]).length%2;
     if(kind==='task'&&ko(n.v)&&caption.test(n.v)&&!ko(r.v)){j++;break}
     if(open&&!n.check&&!n.edge&&!n.f&&!n.bar&&(!n.t||/^[)\]}]/.test(n.t)||balance(n.v)<0)){j++;continue}
     if(open&&!n.check&&!n.title&&!n.list&&(!n.rating||!/\S+\s*[:：]/.test(n.t))){j++;continue}
     if(!n.t&&['rating','task','bullet'].includes(kind)){let z=j;while(z<rows.length&&!rows[z].t&&!owner[z]&&z-j<6)z++;const x=rows[z];if(x&&!owner[z]&&!x.check&&!x.rating&&!x.title&&!x.edge&&!x.f&&!x.bar&&(caption.test(x.v)||kind==='rating'&&x.list&&z-i<8||latin(rows[j-1].t)&&!ko(rows[j-1].t)&&ko(x.v)&&x.list)){j=z+1;continue}}
     if(kind==='rating'&&(!n.t||/^(?:[-↳└•]\s*)?(?:status|상태)\s*[:：]/i.test(n.v))){
      let k=j;while(k<rows.length&&!rows[k].t&&k-j<4)k++;
      if(/^(?:[-↳└•]\s*)?(?:status|상태)\s*[:：]/i.test(rows[k]?.v||'')&&!owner[k]){j=k+1;continue}
     }
     if(kind==='task'&&n.check&&latin(r.t)&&!ko(r.t)&&ko(n.t)&&n.check[0].trim().replace(/^→\s*/,'')===r.check[0].trim().replace(/^→\s*/,'')&&!rows.slice(i,j).some(x=>ko(x.t))){j++;break}
     if(kind==='rating'&&j===i+1&&/^(?:└|↳)/.test(n.t)){j++;continue}
     if(split(n)||j-i>=100)break;
     if(ko(rows[j-1].t)&&latin(rows[j-1].t)&&/\)$/.test(rows[j-1].t)&&latin(n.t)&&/^[^가-힣]{2,}/.test(n.t))break;
     if(ko(rows[j-1].t)&&latin(n.t)&&!ko(n.t)&&/[.!?)]$/.test(rows[j-1].t))break;
     j++
    }
   }
   roots.push({a:i,b:j,kind});i=j
  }
  // No formatting decisions before all boundaries have been resolved.
  let end=0;
  const nodes=roots.map(p=>{
   if(p.a!==end||p.b<=p.a)throw Error('coverage');end=p.b;
   const part=rows.slice(p.a,p.b),src=part.map(x=>x.line).join('\n');
   try{return {...p,src,...analyse(p.kind,part,src,rows)}}catch{return {...p,src,kind:'plain'}}
  });
  if(end!==rows.length)throw Error('coverage');
  return nodes
 }

 function pair(lines){
  let raw=lines.join('\n').trim(),t=raw.replace(/\s*\n\s*/g,' ');
  if(!ko(t))return {en:lines.length>1&&lines.some(x=>/^[-→•*◆]/.test(x))?raw:t};
  if(!latin(t))return {kr:raw};
  const cut=lines.findIndex((x,i)=>i&&/^[(*“"….\s]*[가-힣]/.test(x));
  if(cut>0&&!ko(lines.slice(0,cut).join(''))&&!lines.slice(cut).some(x=>/^[a-z]{3}/i.test(x))){
   return {en:lines.slice(0,cut).join(' '),kr:unwrap14(lines.slice(cut).join(' '))}
  }
  const m=t.match(/^([^가-힣]+?)\s+(\(["“'….\d\s]*[가-힣].*\))(\s*[^가-힣()]*)$/);
  if(m&&unwrap14(m[2])!==m[2])return {en:m[1],kr:unwrap14(m[2])+m[3]};
  const slash=t.match(/^([^가-힣]+?)\s+\/\s+([가-힣].*)$/);
  if(slash)return {en:slash[1],kr:slash[2]};
  return {kr:raw}
 }
 function frame(part,src){
  const inside=part.filter(x=>!x.bar&&x.t),lines=inside.map(x=>x.edge?.[1].trim()??x.t);
  const fields=[],art=[];
  if(lines.some(x=>field.test(x))&&lines.some(x=>/LOG|DIARY|JOURNAL|날짜|DATE/i.test(x))){
   for(const line of lines){
    if(!line)continue;
    const pieces=line.split(/\s+[|｜/]\s+(?=(?:DATE|MOOD|WEATHER|STATUS|LOCATION|BGM|날짜|날씨|기분)\s*[:：])/i);
    for(const t of pieces){
     const m=t.match(field);
     if(m&&/^[\p{Extended_Pictographic}\uFE0F\s]+$/u.test(t.slice(0,m.index))&&/\p{Extended_Pictographic}/u.test(t.slice(0,m.index))){
      fields.push({label:t.slice(0,m.index)+m[0],value:pair([t.slice(m.index+m[0].length).trim()])})
     }else if(m&&/^[\\/_|.\s-]*$/.test(t.slice(0,m.index))){
      if(m.index)art.push(t.slice(0,m.index));
      fields.push({label:m[0],value:pair([t.slice(m.index+m[0].length).trim()])})
     }else if(/^[\\/_|.\s-]+$/.test(t))art.push(t);
     else fields.push({title:t})
    }
   }
   return {kind:'header',fields,art}
  }
  if(/💛.*[•ʚ].*💛/.test(src))return {kind:'sketch',scene:'bird',drawing:src,desc:lines.join('\n')};
  const grid=[];let active=[],n=0;
  function finish(){if(active.length)grid.push(active.map(x=>pair(x)));active=[]}
  const md=part[0].t.startsWith('|')||!part.slice(1,-1).some(x=>x.bar);
  for(const r of part){
   if(r.bar||!r.t){finish();continue}
   if(!r.edge)break;
   const cells=r.edge[1].split(/[│┃║|]/).map(x=>x.trim());
   if(cells.every(x=>/^:?-+:?$/.test(x)))continue;
   if(!n)n=cells.length;
   if(n<2||n>8||cells.length!==n)return memo(lines);
   if(!active.length)active=cells.map(()=>[]);
   cells.forEach((x,i)=>{if(x)active[i].push(x)});
   if(md)finish()
  }
  finish();
  if(n===3&&/^vs\.?$/i.test(grid[0]?.[1]?.en||'')&&grid.slice(1).every(x=>!x[1].en&&!x[1].kr))return {kind:'table',grid:grid.map(x=>[x[0],x[2]]),n:2,vs:grid[0][1].en};
  return grid.length&&inside.every(x=>x.edge)?{kind:'table',grid,n}:memo(lines)
 }
 function memo(lines){
  const v=lines.filter(Boolean),n=v.length/2;
  const starts=v.map((t,i)=>person21(t,v[i+1])?i:-1).filter(i=>i>=0);
  if(starts.length&&starts[0]===0)return {kind:'people',items:starts.map((k,n)=>({name:v[k],body:pair(v.slice(k+1,starts[n+1]??v.length))}))};
  if(Number.isInteger(n)&&v.slice(0,n).every(x=>latin(x)&&!ko(x))&&v.slice(n).every(x=>ko(x)&&caption.test(x)))
   return {kind:'memo',cells:v.slice(0,n).map((x,k)=>pair([x,v[n+k]]))};
  return {kind:'memo',cells:v.map(x=>pair([x]))}
 }
 function analyse(kind,part,src,rows){
  const r=part[0],v=part.map(x=>x.v);if(['rating','task','bullet'].includes(kind))for(let i=v.length-1;i>0;i--)if(!v[i])v.splice(i,1);
  if(kind==='person')return {kind:'people',items:[{name:v[0],body:pair(v.slice(1))}]};
  if(kind==='metadata'){
   const fields=v.filter(Boolean).flatMap(t=>t.split(/\s+(?=\p{Extended_Pictographic}\uFE0F?\s*\p{Lu}{2,}(?: \p{Lu}+){0,3}\s*[:：])/u)).map(t=>{
    const label=t.match(label21)?.[0]||'';return {label,value:pair([t.slice(label.length).trim()])}
   });return {kind:'header',fields,art:[]}
  }
  if(kind==='columns'){
   const grid=v.map((t,j)=>t.match(j?/^[•▪*-]\s*(.+?)\s+[•▪]\s*(.+)$/:/^\[([^\]]+)\]\s+\[([^\]]+)\]$/).slice(1).map(x=>pair([x])));
   return {kind:'table',grid,n:2}
  }
  if(kind==='frame')return frame(part,src);
  if(kind==='sketch'){

   const close=r.f?Math.max(1,part.findLastIndex(x=>x.f)):part.length;
   const last=part.at(-1),trailing=!r.f&&last.t.startsWith('*(')&&caption.test(last.t);
   const drawing=part.slice(r.f?1:0,trailing?-1:close).map(x=>bare21(x.line).replace(/\s*\*\([^\n]+\)\*\s*$/,'')).join('\n'),desc=last.t.match(/\*\((.+)\)\*$/)?.[1]||(trailing?last:part[close+1])?.t.match(caption)?.[1]||'';
   const ctx=rows.slice(Math.max(0,r.i-6),r.i).map(x=>x.t).join(' ');
   return {drawing,desc,ctx,...scene21(drawing,desc)}
  }
  if(kind==='paired'){
   const q=v.findIndex(x=>/^>?\s*["“]/.test(x)),m=v.slice(q+1).join(' ').match(/^\(([가-힣][^.!?"“”]{1,28}[!！])\s+([^"“”]+)(["“][^"”]+["”].*)\)$/);
   if(q>1&&m&&/[:：]$/.test(v[q-1])&&ko(m[2])&&ko(m[3]))return {pairs:[v[0],m[1],v.slice(1,q).join(' '),m[2],v[q],m[3]]};
   return {kind:'memo',cells:v.map(x=>pair([x]))}
  }
  if(kind==='rating'){
   const [,a,b,stars,tail]=r.rating,who=a||b,name=who.match(/^(.+?)\s+(\(.+\))$/);
   const note=tail.match(/^(\(.+?\))\s*(?:└|↳|$)/);
   v[0]=tail.slice(note?.[0].length||0);if(v[1])v[1]=v[1].replace(/^[└↳]\s*/,'');
   return {who:name?.[1]||who,stars,sub:[name?.[2],note?.[1]].filter(Boolean).join(' '),body:pair(v.filter(Boolean))}
  }
  if(kind==='task'){
   const mark=r.check[1]||r.check[2]||' ';
   v[0]=v[0].slice(r.check[0].length);
   if(part.at(-1)!==r&&part.at(-1).check)v[v.length-1]=v.at(-1).slice(part.at(-1).check[0].length);
   const body=pair(v);if(body.kr&&body.en)body.kr=body.kr.replace(/^\[[xXvV✓✔✗ ]\]\s*/,'');
   return {mark:/[Vv✓✔☑✅]/.test(mark)||/[xX]/.test(mark)&&!rows.some(x=>/[vV✓✔]/.test(x.check?.[1]||''))?'✓':/[Xx✗✘☒❌]/.test(mark)?'×':'',body}
  }
  if(kind==='title')v[0]=v[0].replace(/^\[\s*(.*?)\s*\]$/,'$1');
  if(kind==='text'&&/^\s*(?:\[(?:SELF-CHECK|QUESTION|ANSWER)\]|→)/i.test(src))return {kind:'text',body:pair(v)};
  if(kind==='text'&&part.some(x=>x.art)&&part.length>1&&!part.some(x=>ko(x.t)&&caption.test(x.t)))return {kind:'plain'};
  return {body:pair(v)}
 }
 return {plan,pair}
})();

function drawArt10(parent,lines,caption,scene){
 const art=lines.join('\n'),fig=node7('figure','');
 const pics13={"bun":"<svg viewBox=\"0 0 280 146\"><path d=\"M53 70q0 8 7 8q-7 0 -7 9q0 -9 -7 -9q7 0 7 -8M221 90v12m-6 -6h12M74 48v9m-5 -5h10\"/><g><path fill=\"var(--paper)\" d=\"M109 104Q83 80 116 60C88 5 126 -12 133 55H146C156 -10 191 5 163 60Q196 79 169 104Q189 146 143 138Q92 145 109 104Z\"/><path stroke=\"var(--pink)\" stroke-width=\"6\" d=\"M116 30l8 21M166 30l-10 21\"/><path d=\"M116 30l8 21M166 30l-10 21\" stroke-width=\".8\"/><path stroke-width=\"5\" d=\"M122 80v2M155 80v2\"/><path d=\"M135 87l4 3 4 -3M139 90q-4 7 -8 2M139 90q4 7 8 2\"/><path stroke=\"var(--pink)\" stroke-width=\"5\" d=\"M112 90h8m39 0h8\"/><text x=\"140\" y=\"134\" text-anchor=\"middle\" font-size=\"28\" stroke=\"none\" fill=\"var(--ink)\">PROP</text><path fill=\"var(--paper)\" d=\"M113 113c16 -16 23 11 3 8M166 110c-16 -10 -18 15 0 8\"/><path class=\"hatch\" d=\"M104 90l7 9m-6 -14 11 15m-10 25 8 10m-8 -6 5 6\"/></g><path fill=\"var(--pink)\" d=\"M190 67Q171 54 186 52L191 56Q210 44 190 67Z\"/></svg>","tree":"<svg viewBox=\"0 0 280 146\"><path d=\"M53 70q0 8 7 8q-7 0 -7 9q0 -9 -7 -9q7 0 7 -8M221 90v12m-6 -6h12M74 48v9m-5 -5h10\"/><g transform=\"translate(140 20)\"><path fill=\"var(--gold)\" d=\"M0 -11L3 -4 11 -3 5 3 7 11 0 7 -7 11 -5 3 -11 -3 -3 -4Z\"/><path fill=\"var(--blue)\" d=\"M0 10L-26 47 -16 45 -41 74 -27 71 -52 102Q0 113 52 102L27 71 41 74 16 45 26 47Z\"/><path d=\"M-6 109v12h12v-12M-28 86l-13 14m18 -12 -12 13m15 -10 -8 10\" /><path fill=\"var(--pink)\" d=\"M0 62Q-40 23 -30 63Q-25 74 -3 63L-30 91 -15 88 -10 95 0 66 14 94 18 84 29 88 4 64Q39 78 32 45Q27 34 0 62Z\"/><circle cy=\"62\" r=\"6\" fill=\"var(--pink)\"/></g><g transform=\"translate(209 44) scale(.62)\"><path fill=\"var(--gold)\" d=\"M0 -11L3 -4 11 -3 5 3 7 11 0 7 -7 11 -5 3 -11 -3 -3 -4Z\"/></g></svg>","glass":"<svg viewBox=\"0 0 280 146\"><g transform=\"rotate(-12 145 70)\"><path stroke=\"var(--tone)\" opacity=\".46\" stroke-width=\"4\" d=\"M181 22a54 54 0 1 1 -19 -6M117 33a49 49 0 1 0 68 70\"/><path fill=\"var(--gold)\" d=\"M56 88H177V104H56Z\"/><path fill=\"var(--pink)\" d=\"M56 88H72V104H56ZM142 88H159V104H142Z\"/><path d=\"M61 89v14m5 -14v14m80 -14v14m9 -14v14M61 78Q76 62 58 50T62 15M72 67Q81 57 70 46T73 26M189 91l3 4m-7 11h3m9 -8h3\"/></g></svg>","plane":"<svg viewBox=\"0 0 280 63\"><path stroke-dasharray=\"3 5\" d=\"M22 32Q55 9 92 34T162 31Q182 5 163 11T192 32\"/><g transform=\"translate(198 33) rotate(-16)\"><path fill=\"var(--blue)\" d=\"M0 0L-7 -14H0L10 -5H22L12 -23H20L39 -5Q57 -6 58 0Q57 5 39 5L19 23H12L22 5H7Z\"/><path d=\"M45 -4l3 4h9M28 0h1m6 0h1\"/></g></svg>"};
 const prop=art.match(/(?:[>つっ]|[\\/]\s*)\s*(\p{Extended_Pictographic}\uFE0F?)/u)?.[1]||'';
 const hint=art+'\n'+caption;
 const shapes={
  bird:'M47 51Q66 58 82 34C90 10 120 13 126 35L142 42 126 46Q121 78 68 70L46 80 54 64Z M108 34h2 M100 45Q86 69 61 52 M90 74v7m12 -8v8',
  test:'M20 34Q11 46 20 58H161V34Z M53 34V58 M70 39H115V53H70Z M83 41v10',
  scan:'M39 6H141V89H39Z M46 13H134V77H46Z M79 17Q90 23 101 17L128 59Q91 84 52 59Z M81 47C75 30 106 33 99 49Q118 57 94 62T81 47Z',
  ink:'M35 71Q45 68 40 61T55 63L71 51 66 67Q91 66 69 74L78 80 57 77Q45 87 47 74Z M70 54L83 27 125 6 136 17 98 44Z M70 54l18 -15 M83 27l15 17 M34 55h1m-4 25h2m61 -8h3',
  beach:'M21 29a11 11 0 1 0 22 0a11 11 0 1 0 -22 0M32 11V5m17 22h6M12 27H5 M10 58q10 -8 20 0t20 0t20 0t20 0 M7 68q10 -8 20 0t20 0t20 0 M90 43Q111 -1 165 24Q153 21 143 30Q131 26 118 36Q105 32 90 43Z M118 36Q117 22 125 15Q139 19 143 30M125 15l-2 -6m8 22 12 43M13 82Q93 70 171 81 M88 69l18 -14 19 7 -18 10Z'
 };
 const special=scene||(/초음파|ultrasound/i.test(hint)?'scan':/임신\s*테스트|C\s*\|\s*T/.test(hint)?'test':/잉크|만년필 촉/.test(hint)?'ink':'');
 if(shapes[special]){
  const two=/두\s*줄|T\s*\|\s*\|/.test(hint);
  pics13[special]='<svg viewBox="0 0 180 94"><path fill="var(--blue)" d="'+shapes[special]+'"/>'+(special==='test'&&two?'<path d="M102 41v10"/>':'')+'</svg>';
 }
 const kind=special||(/^\/\\[_\s]*\/\\/.test(art)?'bun':/^\(\s*\\[_\s-]*\/\s*\)/.test(art)?'bun':/@.*@.*@.*@/.test(art)?'plane':/ribbon/i.test(art)&&art.includes('★')?'tree':/시가|담뱃재/.test(caption)?'glass':'');
 if(kind){
  fig.className='art13';
  const pic=node7('div','');
  const held={'📜':'<path fill="var(--gold)" d="M126 108l39 -5 2 28 -39 4Z"/><path d="M126 108q-7 0 -3 6h3M135 114l20 -2m-19 7 14 -1m-20 11 34 -4"/>','🥕':'<path fill="var(--blue)" d="M153 112l-3 -11 7 5 8 -6 -5 13Z"/><path fill="var(--gold)" d="M122 135Q144 100 156 112T122 135Z"/><path d="M139 116l5 4m-10 4 3 3"/>','🎂':'<path fill="var(--pink)" d="M124 114h34v19h-34Z"/><path d="M124 120h34m-17 -6v-8"/><circle fill="var(--gold)" cx="141" cy="104" r="2"/>'};
  if(kind==='bun'){
   const upset=/T[_ .-]*T|ㅠ|ㅜ|울음|뿌에|💧/.test(hint),angry=/💢|🖕|◣|화난/.test(hint),wide=/[oOㅇ]\s*[_.-]\s*[oOㅇ]|놀란/.test(art);
   if(/★\s*[_ .-]\s*★/.test(art))pics13.bun=pics13.bun.replace(/<path stroke-width="5"[^>]+>/,'<path stroke-width="1.5" fill="#ffd26d" d="M122 73l2 5 5 0-4 4 2 5-5-3-5 3 2-5-4-4h5Z M155 73l2 5 5 0-4 4 2 5-5-3-5 3 2-5-4-4h5Z"/>');else if(upset||angry||wide){
    const face=upset?'M116 79h12m-6 1v11m27 -12h12m-6 1v11M134 95q5 -8 10 0':angry?'M114 74l14 6m21 0 14 -6M121 83h2m31 0h2M133 95q6 -8 12 0':'M117 80a5 6 0 1 0 10 0a5 6 0 1 0 -10 0M150 80a5 6 0 1 0 10 0a5 6 0 1 0 -10 0M136 93a3 3 0 1 0 6 0a3 3 0 1 0 -6 0';
    pics13.bun=pics13.bun.replace(/<path stroke-width="5"[^>]+><path d="M135[^>]+>/,'<path stroke-width="2.6" d="'+face+'"/>')
   }
   if(/\(\s*\^.*\^/.test(art))pics13.bun=pics13.bun.replace('M122 80v2M155 80v2','M118 83l4 -5 4 5M151 83l4 -5 4 5');
   const props={'☕':'M124 114H153Q154 134 139 134Q124 134 124 114ZM153 116Q169 114 154 127M132 110q-4 -4 0 -8m7 8q-4 -4 0 -8m7 8q-4 -4 0 -8','🩹':'M124 126l23 -20q8 -4 11 7l-24 21q-9 3 -10 -8ZM134 117l9 9m-4 -14 10 9','🏆':'M128 107H152Q151 123 140 124Q129 123 128 107ZM128 109H121Q122 119 132 119M152 109H159Q158 119 148 119M140 124v8m-9 0h18','💧':'M140 105Q119 133 140 133Q161 133 140 105Z','✉':'M123 109H157V131H123ZM123 109L140 122 157 109','💌':'M123 109H157V131H123ZM123 109L140 122 157 109','💍':'M130 124a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M140 114l-7 -7 7 -5 7 5Z'};
   if(art17.stickers20[prop])held[prop]='<g transform="translate(140 118)">'+art17.stickers20[prop]+'</g>';else if(props[prop])held[prop]='<path fill="var(--gold)" d="'+props[prop]+'"/>';
   if(!prop&&/>\s*</.test(art))pics13.bun=pics13.bun.replace('M113 113c16 -16 23 11 3 8M166 110c-16 -10 -18 15 0 8','M114 111Q146 104 137 118L116 123M164 111Q132 104 141 118L162 123')
  }
  pic.innerHTML=held[prop]?pics13[kind].replace(/<text [^>]+>PROP<\/text>/,held[prop]):pics13[kind].replace('PROP',prop);
  pic.setAttribute('role','img');pic.setAttribute('aria-label',art);fig.append(pic);
 }else{
 let path='';
 if(/^[█▓ ]{4,}$/.test(art))path='M5 26L144 37 7 31 140 21 10 40 145 29 9 25 143 40 5 28';
 else if(/^[╱╲ ]{4,}$/.test(art))path='M5 44L19 15 33 44 46 13 60 44 73 17 86 45 99 16 112 44 126 14 144 45';
 else if(/잔 자국|글라스 바닥 자국/.test(caption)&&/---/.test(art))path='M91 14C49 -9 33 53 72 58C111 61 112 27 94 14 M61 10C35 22 49 63 82 60';
 if(/\/ribbon\\/i.test(art)&&art.includes('★')&&art.includes('_____')){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 100 110');svg.setAttribute('aria-label',art);
 for(const [d,color,width] of [['M50 25L17 84H83Z M46 84V99H54V84','#84977f',2],['M35 55L65 68M65 55L35 68','#b57071',5],['M50 3L54 12L63 12L56 18L59 27L50 21L41 27L44 18L37 12L46 12Z','#c1a15c',2]]){
 const s=document.createElementNS(svg.namespaceURI,'path');s.setAttribute('d',d);s.style.stroke=color;s.style.strokeWidth=width;svg.append(s)
 }
 fig.append(svg)
 }else if(path){
 const pic=document.createElementNS('http://www.w3.org/2000/svg','svg'),stroke=document.createElementNS(pic.namespaceURI,'path');
 pic.setAttribute('viewBox','0 0 150 65');pic.setAttribute('aria-label',art);stroke.setAttribute('d',path);pic.append(stroke);fig.append(pic)
 }else fig.append(node7('pre',art));
 }
 if(scene==='beach'||special==='scan'||special==='test'){const more=node7('details','');more.append(node7('summary','원본 낙서'),node7('pre',art));fig.append(more)}
 if(caption)fig.append(node7('figcaption',caption.replace(/^\*|\*$/g,'').replace(/\s*<--?\s*/g,' ').trim().replace(/\s+(?=\([가-힣])/,'\n')));
 parent.append(fig)
}

function unwrap14(s){
 s=s.trim();if(!s.startsWith('(')||!s.endsWith(')'))return s;
 let depth=0;for(let i=0;i<s.length;i++){if(s[i]==='(')depth++;if(s[i]===')'&&--depth===0&&i<s.length-1)return s}
 return depth?s:s.slice(1,-1).trim()
}
function withPost14(body,full){
 if(!full||!body||full===body)return body;
 const i=full.indexOf(body);if(i<0)return body;
 const tail=full.slice(i+body.length).replace(/^\s*(?:\x60{3}(?:text|다이어리)?\s*){0,2}(?:[─━═=-]{3,}\s*)?/i,'').trim();
 if(!tail||/^\x60{3}|^(?:상태창|유저정보)/.test(tail))return body;
 if(/\[[✓✔x ]\]\s+[^.!?\n]{1,55}$/i.test(body)&&/^\x60{3}\s*\x60{3}(?:text|diary|다이어리)?\s*\n/i.test(full.slice(i+body.length).trimStart())&&/\[[✓✔x ]\]/i.test(tail.split('\x60\x60\x60')[0]))return body+' '+tail.split('\x60\x60\x60')[0].trim();
 return /(?:P\.?S\.?|추신)\s*[:：]?\s*$/i.test(body)||/^(?:[★*#\s]*)(?:P\.?S\.?(?:\s|[:：])|추신[:：])/i.test(tail)?body+'\n'+tail:body
}

const view20=(()=>{
 const words=x=>(x.match(/[\p{L}\p{N}\p{Extended_Pictographic}]/gu)||[]).sort().join('');
 const make=(el,tag,cls,t='')=>{const v=node7(tag,t);v.className=cls;el.append(v);return v};
 function body(el,p){
  if(p.en)make(el,'div','en101',p.en);
  if(p.kr)make(el,'div','ko101',p.kr)
 }
 function plain(el,b){el.className='unit20 original20';el.textContent=b.src}
 function paint(el,b){
  const {kind:k,src}=b;el.dataset.kind=k;
  if(k==='separator'){el.classList.add('gap20');return}
  if(k==='plain'){plain(el,b);return}
  if(k==='info'){const d=make(el,'details','');make(d,'summary','','상단 정보');make(d,'div','original20',src);return}
  if(k==='header'){
   const group=make(el,'div','head20');
   if(b.art.length>=2)drawArt10(group,b.art,'','plane');
   for(const x of b.fields){
    if(x.title){make(group,'div','heading14',x.title);continue}
    const row=make(group,'div','meta11');make(row,'b','',x.label);body(make(row,'div','value15'),x.value)
   }
  }else if(k==='table'){
   if(b.vs)make(el,'div','vs15',b.vs);const grid=make(el,'div','grid14');
   for(const row of b.grid){
    const band=make(grid,'div','band14');band.style.setProperty('--count20',b.n);if(b.n>2)band.classList.add('multi20');
    row.forEach(p=>body(make(band,'div','cell14'),p))
   }
  }else if(k==='people'){
   for(const item of b.items){const panel=make(el,'div','person21');make(panel,'strong','',item.name);body(panel,item.body)}
  }else if(k==='memo'){
   const box=make(el,'blockquote','memo20');b.cells.forEach(p=>body(box,p))
  }else if(k==='sketch'||k==='map'||k==='paired'){
   el.classList.add('safe17');
   if(k==='sketch')art17.illustration(el,b);
   else art17.specialBlock(el,k==='map'?{map:src.split('\n')}:{pair:b.pairs});
  }else if(k==='task'){
   const row=make(el,'div','task10');make(row,'i','',b.mark);body(make(row,'div','body14'),b.body)
  }else if(k==='rating'){
   const title=make(el,'div','rating17');make(title,'strong','',b.who);make(title,'span','',b.stars);if(b.sub)make(title,'small','',b.sub);
   body(make(el,'div','body14'),b.body)
  }else body(make(el,/^>\s/.test(src)?'blockquote':'div',k==='title'?'heading14':'body14'),b.body);
  // Validate the projected text before mounting. Symbols with visual replacements are owned by the source disclosure.
  if(k==='sketch'){
   const copy=el.querySelector('pre')?.textContent;
   const visible=el.querySelector('figcaption')?.textContent||'';
   let pos=0;
   if(el.querySelector('svg')&&!el.querySelector('.space22,.mix23,.hint26'))for(const part of b.captions||[]){const key=part.replace(/\s/g,''),i=visible.replace(/\s/g,'').indexOf(key,pos);if(i<0)throw Error('caption');pos=i+key.length}
   if(copy!==src||[...el.querySelectorAll('svg')].some(x=>!x.childElementCount))throw Error('art');
   return
  }
  if(k==='map'){if(el.querySelector('pre')?.textContent!==src)throw Error('map');return}
  const expected=k==='task'?src.split('\n').map(line=>line.replace(/^\s*(?:→|->|[-•▪])?\s*(?:\[\s*[xXvV✓✔✗✘]?\s*\]|[☑☐☒□✅❌])\s*/u,'')).join('').replace(/\(\[[VvxX]\]/g,'('):src;
  const ordered=s=>s.replace(/[\s*_#\x60()\[\]→└↳•✓×]/g,'');
  if(['text','bullet','task','title','people'].includes(k)&&ordered(expected.replace(/\s+\/\s+(?=[가-힣])/g,''))!==ordered(el.textContent.replace(/\s+\/\s+(?=[가-힣])/g,'')))throw Error('order');
  if(k==='rating'&&(/[(（]\s*$/.test(b.who)||/^\s*[)）]/.test(b.body.en||'')))throw Error('balance');
  if(words(expected)!==words(el.textContent))throw Error('text')
 }
 let cache,watch;
 function mount(leaf,input){
  watch?.disconnect();
  if(cache?.input!==input)cache={input,nodes:journal20.plan(input)};
  const {nodes}=cache,frag=document.createDocumentFragment();
  for(const b of nodes){
   const el=make(frag,'section','unit20');
   try{paint(el,b)}catch(e){plain(el,b);el.dataset.recovery='content'+e.message}
  }
  leaf.className='journal14 doc20';leaf.replaceChildren(frag);
  function fit(){
   if(!leaf.isConnected||!leaf.clientWidth||!leaf.classList.contains('doc20'))return;
   const children=[...leaf.children];
   children.forEach((el,i)=>{
    const pre=el.querySelector('pre');
    if(pre){
     const width=Math.max(...pre.textContent.split('\n').slice(0,500).map(x=>Array.from(x.replace(/[^\x00-\x7f]/gu,'xx')).length),1);
     pre.style.fontSize=Math.min(15,Math.max(12,(el.clientWidth-24)/(.62*width)))+'px';
     if(width*7.5>el.clientWidth-24&&!el.querySelector('.zoom20')){
      const z=make(pre.parentElement,'button','zoom20','원래 배열 확대');z.onclick=()=>{
       const d=make(leaf.parentElement,'dialog','zoomDialog20'),close=make(d,'button','','닫기');
       make(d,'pre','',pre.textContent);let outside=false;d.onpointerdown=e=>outside=e.target===d;d.onclick=e=>{if(outside&&e.target===d)d.close();outside=false};d.onclose=()=>d.remove();close.onclick=()=>d.close();d.showModal()
      }
     }
    }
    const clipped=[...el.querySelectorAll('.body14,.rating17,figcaption,.cell14,.frame22')].some(n=>n.clientWidth&&(n.scrollWidth>n.clientWidth+3||n.scrollHeight>n.clientHeight+3)&&['hidden','clip'].includes(getComputedStyle(n).overflow));if(clipped||el.clientWidth&&el.scrollWidth>el.clientWidth+2&&!el.classList.contains('original20')){
     plain(el,nodes[i]);el.dataset.recovery='width'
    }
   })
  }
  fit();if(document.fonts?.status==='loading')document.fonts.ready.then(()=>{if(leaf.firstChild===first22)fit()});const first22=leaf.firstChild;
  if(typeof ResizeObserver!=='undefined'){let w=-1;watch=new ResizeObserver(([e])=>{if(w!==e.contentRect.width){w=e.contentRect.width;fit()}});watch.observe(leaf)}
 }
 return {mount,reset(){watch?.disconnect();cache=null}}
})();
function render7(r){
 const leaf=$('leaf'),raw=whole&&r.full?r.full:r.text;
 if(whole||$('reading').value==='raw'){view20.reset();leaf.className='raw';leaf.textContent=raw;return}
 const input=r.type==='mark'?raw:region21(withPost14(raw,r.full));
 try{view20.mount(leaf,input)}catch{leaf.className='raw';leaf.textContent=input}
}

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
 $('batch').textContent=batch?'취소':'편집';
 $('selection').hidden=!batch;
 $('selectAll').textContent=rows.length&&selected7.size===rows.length?'선택 해제':'전체 선택';
 $('rename11').hidden=!batch||tab!=='diary'||selected7.size!==1;
 $('rename11').disabled=!!run;
 $('bulk').disabled=!selected7.size||!!run;
 $('bulk').textContent=selected7.size+'건 삭제';

}
$('batch').onclick=()=>{batch=!batch;selected7.clear();draw()};
$('selectAll').onclick=()=>{selected7=selected7.size===visible7.length?new Set():new Set(visible7);draw()};
$('rename11').onclick=()=>{
 if(!valid()||run||selected7.size!==1)return;
 const rows=read(),r=rows.find(a=>a.type==='diary'&&selected7.has(a.uid));
 if(!r)return;
 const value=prompt('목록 제목을 입력하세요. 비우면 자동 제목으로 돌아갑니다.',preview(r));
 if(value===null)return;
 if(value.trim())r.custom11=Array.from(value.trim()).slice(0,80).join('');else delete r.custom11;
 write(rows);reset7();draw('제목을 변경했어요')
};
$('bulk').onclick=()=>{if(!run&&selected7.size&&confirm('선택한 '+selected7.size+'건을 서재 휴지통으로 옮길까요? 크랙 원문은 유지됩니다.'))trash7(selected7)};

function purge8(uids){
 if(!valid()||run)return;
 const roomId=id,rows=read(),targets=rows.filter(a=>a.type==='trash'&&uids.has(a.uid));
 if(!targets.length||!confirm('휴지통의 '+targets.length+'건을 영구 삭제할까요? 서재에서 복원할 수 없지만 크랙 원문은 그대로 남습니다.'))return;
 if(!valid()||id!==roomId||run)return;


 try{
  if(targets.some(a=>a.savedType==='diary'))GM_deleteValue('latest6:'+id);
  write(read().filter(a=>a.type!=='trash'||!uids.has(a.uid)));
  status=targets.length+'건을 영구 삭제했어요';draw(status);trashList()
 }catch{note('삭제 중 저장 오류가 발생했어요. 휴지통을 확인해 주세요.')}
}
$('emptyTrash').onclick=()=>purge8(new Set(read().filter(a=>a.type==='trash').map(a=>a.uid)));

function trashList(){
 const list=$('trashList'),rows=read().filter(r=>r.type==='trash');
 list.replaceChildren();
 $('trashCount').textContent='이 방의 휴지통 · '+rows.length+'건';$('emptyTrash').disabled=!rows.length||!!run;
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
function excluded7(rows,r){

 return rows.some(a=>a.type==='trash'&&a.savedType==='diary'&&(
  (a.mid&&r.mid)?a.mid===r.mid:
  (a.gid&&[r.mid,r.gid,r.turnId].includes(a.gid))||compact(a.text)===compact(r.text)||compact(a.full||a.text)===compact(r.full||r.text)))
}

let memory10={},listMode=false,timer10;
function remember10(){
 if(!id||box.hidden)return;
 if(!listMode&&tab==='diary'&&current&&!$('q').value&&!whole){
  memory10.uid=current.uid;memory10.y=article.scrollTop;memory10.folder=folder
 }
 memory10.fold=mobileFocus;memory10.tab=tab;if(tab==='diary')memory10.folder=folder;
 GM_setValue('resume10:'+id,memory10)
}
article.addEventListener('scroll',()=>{
 clearTimeout(timer10);timer10=setTimeout(remember10,260)
},{passive:true});
window.addEventListener('pagehide',remember10);
root.addEventListener('keydown',e=>{
 if(box.hidden||article.hidden||!$('prefs').hidden||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();$(e.key==='ArrowLeft'?'prev':'next').click()}
});
function openList10(on){remember10();listMode=on;reset7();showReader9(false);draw()}
$('all10').onclick=()=>openList10(true);
$('toDiary').onclick=()=>{$('q').value='';openList10(false)};
function draw(msg=''){
 if(!valid()||box.hidden)return;
 const all=read(),q=$('q').value.trim().toLowerCase(),marks=tab==='mark',browse=marks||listMode;
 const names=[...new Set([...Object.keys(rules()),...all.filter(r=>r.type==='diary').map(r=>r.folder||'일기장')])];
 if(!names.includes(folder))folder=names[0]||'일기장';
 $('folder').replaceChildren(...names.map(n=>new Option(n,n)));$('folder').value=folder;
 $('folder').hidden=marks||names.length<2;
 $('d').setAttribute('aria-pressed',String(!marks));$('b').setAttribute('aria-pressed',String(marks));
 $('index10').hidden=browse;$('manage10').hidden=!browse;$('results10').hidden=!browse;
 $('toDiary').hidden=marks;article.hidden=browse;$('footer10').hidden=browse;
 $('desk11').classList.toggle('marks11',marks&&!batch);
 $('markPane11').replaceChildren();$('markPane11').hidden=!(marks&&!batch);
 if(browse){showReader9(false);current=null}
 const records=all.filter(r=>r.type===tab&&(marks||(r.folder||'일기장')===folder));
 let rows=records.filter(r=>!q||[r.text,r.full,r.label,r.title,r.custom11,marks?'':dateName(r)].join(' ').toLowerCase().includes(q));
 if(!marks)rows=rows.map(r=>({...r,stamp:dated(r.text+'\n'+(r.full||''))}));
 if(!marks){
  const days=new Map(),seen=new Map();let number=0;
  for(const row of rows)days.set(row.stamp.label,(days.get(row.stamp.label)||0)+1);
  for(const row of rows){
   const key=row.stamp.label;
   if(!row.stamp.year)row.unknown14='날짜 미상 '+(++number);
   else if(days.get(key)>1){seen.set(key,(seen.get(key)||0)+1);row.ordinal15=seen.get(key)}
  }
 }
 rows.sort((a,b)=>marks?b.time-a.time:(a.stamp.year?a.stamp.time:-Infinity)-(b.stamp.year?b.stamp.time:-Infinity));
 note(msg||'');tools7(rows);
 $('selection').hidden=!browse||!batch;$('batch').disabled=!!run;
 $('count10').textContent=(batch?selected7.size+'건 선택':(marks?'저장한 장면 ':'전체 목록 ')+rows.length+'건');
 const was=current?.uid,prior=article.hidden?memory10.y||0:article.scrollTop,chosen=current?.uid||memory10.uid;
 function choose(r){
  if(!r)return;
  current=r;whole=false;listMode=false;reset7();$('q').value='';
  memory10.uid=r.uid;memory10.y=0;article.scrollTop=0;draw()
 }
 if(browse){
  const list=$('results10'),y=list.scrollTop;
  list.replaceChildren();
  if(!rows.length)list.append(node7('p',q?'검색 결과가 없어요.':marks?'채팅 메시지 하단의 책갈피를 눌러 저장하세요.':'수집하기를 눌러 일기를 가져오세요.'));
  for(const r of marks?rows:rows.slice().reverse()){
   const wrap=node7('div',''),btn=node7('button','');wrap.className='entry10';wrap.append(btn);
   if(batch){
    btn.setAttribute('role','checkbox');btn.setAttribute('aria-checked',String(selected7.has(r.uid)));
    const check=node7('input','');check.type='checkbox';check.checked=selected7.has(r.uid);check.tabIndex=-1;check.setAttribute('aria-hidden','true');btn.append(check)
   }
   const turn=Number.isInteger(r.turn10)?r.turn10+'턴 · ':'';
   btn.append(node7('b',marks?turn+(r.speaker10||r.label||'책갈피'):title(r)));
   const value=marks||q&&!r.custom11?r.text:preview(r),hit=q?value.toLowerCase().indexOf(q):-1,start=Math.max(0,hit-45),short=(start?'…':'')+value.slice(start,start+150)+(value.length>start+150?'…':'');
   const sample=node7('p',short);btn.append(sample);
   if(batch)btn.onclick=()=>{if(selected7.has(r.uid))selected7.delete(r.uid);else selected7.add(r.uid);draw()};
   else if(!marks)btn.onclick=()=>choose(r);
   else{
    const actions=node7('div','');actions.className='line';wrap.append(actions);
    if(short!==value){
     const more=node7('button','펼쳐보기 ⌄');
     more.onclick=btn.onclick=()=>{const open=sample.textContent===short;sample.textContent=open?value:short;more.textContent=open?'접기 ⌃':'펼쳐보기 ⌄'};
     actions.append(more)
    }else btn.onclick=()=>{if(!run)walk(r)};
    const jump=node7('button','원문 이동 ↗');jump.className='jump10';jump.onclick=()=>{if(!run)walk(r)};actions.append(jump)
   }
   if(marks&&!batch){
    const original=btn.onclick,pane=$('markPane11');
    const pick=()=>{
     list.querySelector('.active11')?.classList.remove('active11');wrap.classList.add('active11');
     const go=node7('button','원문 이동 ↗');go.onclick=()=>{if(!run)walk(r)};
     pane.replaceChildren(go,node7('b',turn+(r.speaker10||r.label||'책갈피')),node7('p',r.text));pane.scrollTop=0
    };
    if(!list.children.length)pick();
    btn.onclick=()=>pane.getClientRects().length?pick():original()
   }
   list.append(wrap)
  }
  list.scrollTop=y;remember10();return
 }
 $('results10').replaceChildren();
 let i=rows.findIndex(r=>r.uid===chosen);if(i<0)i=rows.length-1;
 const r=rows[i];current=r;
 if(was!==r?.uid)whole=false;
 const dates=$('dates10');dates.replaceChildren();
 let active;
 rows.forEach((item,j)=>{
  const d=item.stamp,el=node7('button','');
  if(d.year){el.append(node7('small',String(d.year)),String(d.month||new Date(d.time).getMonth()+1).padStart(2,'0')+'.'+String(new Date(d.time).getDate()).padStart(2,'0')+(item.ordinal15?' · '+item.ordinal15:''))}
  else el.textContent=item.unknown14||item.label||'날짜 미상';
  const ex=node7('span',preview(item));ex.className='excerpt11';el.append(ex);
  el.title=title(item)+' · '+ex.textContent;el.setAttribute('aria-pressed',String(j===i));el.onclick=()=>choose(item);
  if(j===i)active=el;dates.append(el)
 });
 if(active&&!mobileFocus&&box.clientWidth>=780)dates.scrollTop=active.offsetTop-dates.offsetTop-(dates.clientHeight-active.offsetHeight)/2;
 else if(active)dates.scrollLeft=active.offsetLeft-dates.offsetLeft-(dates.clientWidth-active.offsetWidth)/2;
 for(const [k,j] of [['prev',i-1],['next',i+1]]){$(k).disabled=!rows[j];$(k).onclick=()=>choose(rows[j])}
 $('date').textContent=r?title(r):'일기장';
 if(r)render7(r);else{$('leaf').className='';$('leaf').textContent=q?'검색 결과가 없어요.':'수집하기를 눌러 이 방의 일기를 가져오세요.'}
 applyReading8();$('quickFontSize').textContent=size+'px';
 $('whole').hidden=!r?.full||r.text===r.full;$('whole').textContent=whole?'본문만 보기':'답변 전체 보기';
 $('mark').disabled=$('go').disabled=!r||!!run;
 const pinned=!!r&&all.some(a=>a.type==='mark'&&a.source===r.uid);
 $('mark').firstChild.style.fill=pinned?'currentColor':'none';$('mark').setAttribute('aria-pressed',String(pinned));
 article.scrollTop=was&&was===r?.uid?prior:r?.uid===memory10.uid?memory10.y||0:0;
 remember10()
}
function change(t){
 remember10();reset7();tab=t;listMode=false;current=null;whole=false;$('q').value='';$('results10').scrollTop=0;showReader9(false);draw()
}
$('q').oninput=()=>{reset7();if(tab==='diary')listMode=!!$('q').value;draw();$('results10').scrollTop=0};
$('d').onclick=()=>change('diary');$('b').onclick=()=>change('mark');
$('folder').onchange=e=>{remember10();folder=e.target.value;memory10.folder=folder;memory10.uid=null;current=null;whole=false;draw()};
$('whole').onclick=()=>{whole=!whole;draw();article.scrollTop=0};

$('whole').onclick=()=>{whole=!whole;draw()};
for(const [k,n] of [['quickMinus',-1],['quickPlus',1]])$(k).onclick=()=>{size=Math.min(26,Math.max(12,size+n));keepReadingPosition9(()=>{$('leaf').style.fontSize=size+'px'});GM_setValue('font4',size);$('quickFontSize').textContent=size+'px'};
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
 const cmds=restore?[...new Set([...(obj[name]||[]),'/일기','/다이어리',...(!Object.keys(obj).some(k=>k!==name&&obj[k].includes('/다꾸일기'))?['/다꾸일기']:[])])]:[...new Set($('keys6').value.split(/[,，]/).map(c=>c.trim()).filter(Boolean))];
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
  const available=newer93(v,$('shelfVersion').textContent.trim()||'0.16.0');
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
$('back').onclick=()=>{if(run?.probe)stop();$('prefs').hidden=true};

$('apply6').onclick=()=>register6();$('restore6').onclick=()=>register6(true);
$('new6').onclick=()=>{settings6(null);$('name6').focus()};

function mark(t,g,source,meta={}){
 if(!valid()||!t)return;
 const rows=read();const old=rows.find(r=>r.type==='mark'&&(source?r.source===source:!r.source&&r.gid===g&&r.text===t&&r.offset93==null));
 if(old){if(!confirm('저장된 책갈피를 해제할까요?'))return;trash7(new Set([old.uid]))}
 else{rows.push({type:'mark',uid:crypto.randomUUID(),source,near12:local12(g),...meta,text:t,gid:g,label:new Date().toLocaleString('ko-KR'),time:Date.now()});write(rows)}
 if(!box.hidden)draw(old?'해제 완료':'책갈피 저장 완료');
 return !old
}
$('mark').onclick=()=>{if(current&&!run)mark(current.text,current.gid,current.uid,{mid:current.mid,turnId:current.turnId,near12:current.near12||local12(current.gid)})};

function fragment93(el,row){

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
    const turn=text(e).slice(0,70).match(/^\s*(\d+)\s*턴/);
    const meta={};if(turn)meta.turn10=Number(turn[1]);
    if(e.matches(user)||e.querySelector(user))meta.speaker10='내 메시지';
    else if(e.querySelector(md))meta.speaker10='답변';
    if(mark(text(e),gid(e),undefined,meta)!==undefined)updatePins8()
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
 if(typeof t==='string')t=t.normalize('NFKC').replace(/[\u200B-\u200F\u2060\uFEFF\uFE0F]/g,'').replace(/[∕⁄]/g,'/').replace(/^(\s*[*_\x60]*\/)[ \t]+/,'$1');
 if(typeof t!=='string')return;
 // Leave ordinary dialogue alone. Accept a command at the start of the input,
 // after a turn/reply label or a quoted reply preview.
 const lines=t.replace(/^[\s\u200B-\u200F\uFEFF]*[∕⁄]/,"/").normalize('NFKC').replace(/[\u200B-\u200F\u2060\uFEFF\uFE0F]/g,'').trim().split(/\r?\n/);
 while(lines.length>1&&(/^\s*>/.test(lines[0])||/^\s*\d+\s*턴(?:\s*[·|:].*)?$/.test(lines[0])||/^\s*[↩↪]*\s*답장\s*$/.test(lines[0])||!lines[0].trim()))lines.shift();
 const c=lines.join('\n').trim().replace(/^(?:[↩↪]\s*)?답장\s*[:：]?\s*/,'').replace(/^\d+\s*턴\s*[·|:]?\s*(?:사용자\s*)?(?=\s*\/)/,'').replace(/^\s*[*_\x60]+\s*/,'').trim();
 // Exact command token, optionally followed by Markdown closing marks or a delimiter.
 return Object.keys(map).find(k=>map[k].some(key=>{
  const ck=key.normalize('NFKC').trim();if(!ck)return false;if(!c.startsWith(ck))return false;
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
function messageRaw9(m){return content9(m.content)||content9(m.message)||content9(m.text)||content9(m.parts)}
function shortcut9(m,map){
 // Only use fields that explicitly describe a shortcut/command; never search arbitrary metadata.
 for(const value of [m.shortcut,m.command,m.slashCommand,m.shortcutName,m.metadata?.shortcut,m.metadata?.command,m.metadata?.shortcutName,m.metadata?.slashCommand]){
  const parts=typeof value==='string'?[value]:value&&typeof value==='object'?[value.command,value.trigger,value.name,value.shortcut,value.keyword,value.label,value.key]:[];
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
 return {year,month,day,historical:!!era||year<1000,time:dt.getTime(),label:(era?era+' ':'')+year+'년 '+month+'월 '+day+'일'}
}

const missed17=new Map();
function evidence22(raw){
 const named=diaryEvidence9(raw);if(named)return named;
 const t=raw.trim();
 if(!/^(?:\x60{3}(?:text|markdown)?\s+)?(?:제목\s*[:：]?\s*)?[*#_ ]*\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]/.test(t))return;
 const {body,statusLine}=parsed(t);
 if(statusLine||body.length<100||/^(?:.{0,28}[|｜]\s*["“]|.*\d+\s*턴\s*\/|.*🟢.*🟢)/mu.test(t))return;
 const paragraphs=body.split(/\n\s*\n/).filter(p=>p.length>=32&&/[.!?。]/.test(p));
 const described=/^\s*(?:\x60{1,3}[\s\S]{1,900}?\x60{1,3})\s*\*\([^\n]{4,100}\)\*/m.test(body);
 if(paragraphs.length>=2&&described&&/(?:^|\s)(?:나는|내가|내게|내\s|나를|나랑|I\s|my\s)/im.test(body))return body
}
function offer17(raw,gid,mid,turnId){
 if(!raw||!/(?:^|\n)\s*(?:제목\s*[:：]?\s*)?[*#_\x60 ]*\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]/m.test(raw))return;
 const body=parsed(raw).body;if(body.length<15||!/^\s*(?:제목\s*[:：]?\s*)?[*#_\x60 ]*\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]/.test(body))return;
 missed17.set(gid||mid||body,{uid:crypto.randomUUID(),type:'diary',folder:'일기장',mid,gid,turnId,text:body,full:raw,...dated(body)});
 if(missed17.size>200)missed17.delete(missed17.keys().next().value)
}
$('review17').onclick=()=>{
 if(!valid())return;
 const here=id,out=$('missed17'),rows=read();out.replaceChildren();
 const profile=profile21||sample21(rows);const ranked=[...missed17.values()].map(r=>{const x=sample21([{...r,confirmed21:1}]);return {r,rank:profile.n<3?0:['sketch','lists','parallel','headings','dated'].filter(k=>x[k]&&profile[k]*2>profile.n).length}});for(const {r} of ranked.sort((a,b)=>b.rank-a.rank)){
  if(rows.some(x=>x.type==='diary'&&(x.mid&&x.mid===r.mid||x.gid&&x.gid===r.gid||compact(x.text)===compact(r.text))))continue;
  const card=node7('details',''),button=node7('button','일기장에 담기');
  card.append(node7('summary',r.text.slice(0,65)),node7('p',r.text),button);out.append(card);
  button.onclick=()=>{if(!valid()||here!==id)return;const n=merge([r]);card.textContent=n?'저장했습니다.':'이미 저장했거나 휴지통에 있는 글입니다.';draw(card.textContent)}
 }
 if(!out.childElementCount)out.textContent='날짜가 있는 누락 후보가 없습니다. 전체 재검사 후 다시 확인해 주세요.'
};
function collect(cache){
 const rows=read(),map=rules(),rendered12=groups(),visible=visible20(map,rendered12);let added=0,updated=0;
 const extra=[...document.querySelectorAll('pre,code')].filter(n=>!n.closest(group)&&!n.parentElement.closest('pre')&&(/Date/i.test(n.textContent)||flight13(n.textContent)));
 const keys12=rendered12.map(gid);
 for(const el of [...rendered12,...extra]){
 const u=el.matches(user)&&!el.matches(md)?el:el.querySelector('[data-role=user],[data-message-role=user],[data-author-role=user]')||[...el.querySelectorAll('.rounded-lg.break-all')].find(n=>!n.closest(md));
 const blocks=[...(el.matches(md)?[el]:el.querySelectorAll(md))].filter(n=>!u?.contains(n)&&!n.parentElement.closest(md));
 if(u&&!blocks.length)continue;
 const requested=visible.get(gid(el));







 const g=gid(el),sig=[requested,el.textContent.length,g,el.textContent.slice(-80)].join('|');
 if(cache?.get(el)===sig)continue;
 cache?.set(el,sig);
 const codes=extra.includes(el)?[el]:[...el.querySelectorAll('pre,code,[class*="whitespace-pre"]')].filter(n=>!u?.contains(n)&&!n.parentElement.closest('pre,code')&&!n.querySelector('pre'));
 const logs=codes.map(n=>(n.querySelector('code')||n).textContent).filter(t=>{
 const h=t.slice(0,650);return flight13(t)||/\b(LOG|DIARY|JOURNAL)\b/i.test(h)&&/TOP\s+SECRET|PIGEON|SERGEI/i.test(h)&&/Date\s*:/i.test(h)&&/(Weather|Mood)\s*:/i.test(h)
 });
 const all=blocks.map(text).join('\n\n')||text(el);
 if(!all)continue;
 
 const inferred=(!u||blocks.length>0)&&evidence22(all);if(!requested&&blocks.length&&!inferred)offer17(all,g);
 const parsedRow=parsed(logs[0]||all);
 if(!requested&&(!map['일기장']?.length||(!parsedRow.log&&!logs.length&&!inferred)))continue;
 if(parsedRow.statusLine&&!inferred)continue;
 const body=region21(logs[0]?withPost14(logs[0],all):inferred||parsedRow.body), f=requested||'일기장';


 const prev=rows.find(r=>r.type==='diary'&&r.mid&&(compact(r.text)===compact(body)||compact(r.full)===compact(all)))||rows.find(r=>r.type==='diary'&&(r.gid===g||!r.gid&&r.text===body)&&(g||r.text===body)&&((r.folder||'일기장')===f||r.text===body));
 const item={...dated(body+'\n'+all),type:'diary',folder:f,text:body,full:all,gid:g,near12:local12(g,keys12)};
 if(excluded7(rows,item ))continue;
 if(!prev){rows.push({...item,uid:crypto.randomUUID()});added++}
 else if(!prev.full&&prev.text===body){Object.assign(prev,item);updated++}
 }
 if(added||updated)write(rows);
 return added
}
function stop(){
 if(run?.jump){run.wake?.();run.restore?.()}
 if(run?.probe){$('probe11').disabled=false;$('abort11').hidden=true;$('report11').textContent='진단을 중지했어요.'}
 run?.ac?.abort();busy(false);
 run=null;auto.textContent='스크롤 수집';
 for(const k of ['scan','rules'])$(k).disabled=false
}
function close(){if(run?.probe||run?.jump&&!run.arrived)stop();remember10();clearTimeout(timer10);reset7();showReader9(false);$('prefs').hidden=true;box.hidden=true;opener.hidden=false;clip=null;place();schedulePins8()}
function sync(){
 if(room()!==id){stop();view20.reset();profile21=null;missed17.clear();$('missed17').replaceChildren();probe11=null;$('report11').textContent="";close();id=room();status=info="";hide();clearPins8();current=null;memory10={};$('q').value='';$('leaf').replaceChildren();$('results10').replaceChildren();$('dates10').replaceChildren()}
 host.style.display=id?'block':'none'
}
opener.onclick=e=>{
 if(skip&&e.detail){skip=false;return}
 if(!valid())return sync();
 migrate10();memory10=GM_getValue('resume10:'+id,{})||{};current=null;whole=false;listMode=false;tab=memory10.tab==='mark'?'mark':'diary';folder=memory10.folder||'일기장';$('q').value='';$('results10').scrollTop=0;
 hide();clearPins8();box.hidden=false;opener.hidden=true;fit();focus8(!!memory10.fold);draw(status);check93();
};
$('close').onclick=close;
$('scan').onclick=()=>{$('prefs').hidden=true;try{change('diary');draw('신규 '+collect()+'건')}catch{note('저장하지 못했어요. 저장 공간을 확인하세요.')}};
function firstTurn(p){
 const first=p.querySelector(group);
 return first&&/^(?:시작|1턴)(?:\s*[·|]|$)/.test(text(first).trim().slice(0,32))&&first.getBoundingClientRect().top>=-5
}
// Only adjacent group IDs, scoped to the room. Never persist a cursor or adjacent text.
function near12(list,i){
 if(i<0)return [];
 return [list[i-1],list[i+1],list[i-2],list[i+2]].filter(x=>x&&x!==list[i])
}
function local12(key,list=groups().map(gid)){return near12(list,list.indexOf(key))}
function index12(rows,msgs){
 const ids=[],byId=new Map();
 for(const m of msgs){
  const mid=String(m._id||m.id||m.messageId||''),g=String(m.messageGroupId||m.groupId||mid);
  if(!g)continue;
  if(ids.at(-1)!==g)ids.push(g);
  if(mid)byId.set(mid,ids.length-1);
  byId.set(g,ids.length-1)
 }
 let changed=0;
 for(const r of rows){
  if(r.type!=='mark'&&r.type!=='diary')continue;
  const i=byId.get(r.mid)??byId.get(r.gid);if(i==null)continue;
  const hints=near12(ids,i);
  if(hints.length&&JSON.stringify(hints)!==JSON.stringify(r.near12)){r.near12=hints;changed++}
 }
 return changed
}
function chunk12(p){
 return [...p.querySelectorAll(group)].filter(e=>gid(e)&&e.getClientRects().length&&!e.parentElement.closest(group))
}
function match12(row,nodes){
 const keys=[row.gid,row.mid,row.turnId].filter(Boolean).map(String);
 const exact=nodes.find(n=>keys.includes(gid(n))||[...n.querySelectorAll(group)].some(m=>keys.includes(gid(m))));
 if(exact&&row.type!=='diary')return exact;
 if(exact&&[row.mid,row.gid].filter(Boolean).some(k=>[exact,...exact.querySelectorAll(group)].some(n=>n.dataset.messageId===String(k))))return exact;
 const key=compact(row.text);if(key.length<24)return exact||null;
 const hits=nodes.filter(n=>compact(n.textContent).includes(key));
 if(hits.length===1&&!row.mid)return hits[0];
 const near=row.near12||[];
 if(near.length){
  const matches=nodes.filter((n,i)=>{
   const t=compact(n.textContent);
   if(!t.includes(key)&&!(key.length>=48&&t.includes(key.slice(0,24))&&t.includes(key.slice(-24))))return false;
   return nodes.slice(Math.max(0,i-2),i+3).some(m=>m!==n&&near.includes(gid(m)))
  });
  if(matches.length===1)return matches[0]
 }
 if(hits.length===1&&key.length>=48)return hits[0];
 if(row.type==='diary'&&key.length>=64){
  const found=nodes.filter(n=>anchor17(n,row));
  if(found.length===1)return found[0];
 }
 return exact||null
}
function anchor17(el,row){
 if(row.type!=='diary'||row.text.length<64)return;
 const content=compact(el.textContent),bits=row.text.split(/\r?\n/).map(x=>x.trim()).filter(x=>/[\p{L}]{2}/u.test(x)&&compact(x).length>=22);
 if(bits.length<2){
  const chunks=row.text.match(/[^\n*_\x60>#~]{22,48}/gu)||[];
  bits.splice(0,bits.length,...chunks.filter(x=>compact(x).length>=18))
 }
 let first='',pos=-1;
 for(const line of bits){
  const k=compact(line),i=content.indexOf(k);
  if(i<0||i<=pos||content.indexOf(k,i+1)>=0)continue;
  if(first)return first;
  first=line;pos=i
 }
}
async function reveal12(el,row,p,live,sleep){
 const key=compact(row.text);if(!key)return false;
 for(const delay of [140,260,450,700]){
  if(!live())return false;
  if(!el?.isConnected||!p.contains(el))el=match12(row,chunk12(p));
  const part=el&&anchor17(el,row);
  const range=el&&(fragment93(el,row)||(part&&fragment93(el,{text:part})));
  const near=el&&row.type==='diary'&&key.length>=96?[...el.querySelectorAll('pre')].filter(n=>{
   const t=compact(n.textContent);return t.includes(key.slice(0,40))&&t.includes(key.slice(-40))
  }):[];
  const hit=el&&[...el.querySelectorAll('pre,code,p,blockquote,.wrtn-markdown'),el]
   .filter(n=>n.getClientRects().length&&compact(n.textContent).includes(key))
   .sort((a,b)=>a.textContent.length-b.textContent.length)[0]||(near?.length===1?near[0]:null)||(
    row.type==='diary'&&row.mid&&el&&[el,...el.querySelectorAll('[data-message-id]')].find(x=>x.dataset.messageId===String(row.mid)&&x.getClientRects().length));
  const rect=()=>range?.getClientRects()[0]||hit?.getClientRects()[0];
  const bounds=()=>p===document.scrollingElement?{top:0,bottom:innerHeight}:p.getBoundingClientRect();
  const r=rect();
  if(!r||!r.height){await sleep(delay);continue}
  const box=bounds(),top=Math.max(0,box.top),bottom=Math.min(innerHeight,box.bottom);
  if(r.top<top+8||r.top>bottom-50)p.scrollTo({top:p.scrollTop+r.top-top-(bottom-top)*.32,behavior:'instant'});
  let stable=true;
  for(const wait of [delay,165]){
   await sleep(wait);if(!live())return false;
   const a=rect(),b=bounds();
   if(!el.isConnected||b.bottom<=b.top||!a?.height||a.top<Math.max(0,b.top)-2||a.top>Math.min(innerHeight,b.bottom)-12){stable=false;break}
  }
  if(!stable)continue;
  run.arrived=true;close();
  try{if(!highlight93(el,part&&!fragment93(el,row)?{...row,text:part,offset93:undefined}:row))(hit||el).animate?.([{backgroundColor:'#9888ff66'},{backgroundColor:'transparent'}],{duration:2900})}catch{}
  return true
 }
 return false
}
async function jump12(row,p){
 const roomId=id,token=run={jump:true},seen=new Set(),start=Date.now();
 const attempted=new WeakMap();
 async function tryHit(el){
  if(!el||!live())return false;
  const state=gid(el)+'/'+el.textContent.length;
  if(attempted.get(el)===state)return false;
  attempted.set(el,state);found=await reveal12(el,row,p,live,sleep);
  msg=found?'원문을 찾았어요':'원문 위치를 확인하지 못해 서재를 유지했어요';
  return found||!live()
 }
 let msg='원문 탐색 한도에 도달했어요',found=false,anchor,offset;
 const top0=p.scrollTop,height0=p.scrollHeight;
 const live=()=>run===token&&id===roomId&&valid()&&p.isConnected;
 const sleep=ms=>new Promise(resolve=>{const timer=setTimeout(resolve,ms);token.wake=()=>{clearTimeout(timer);resolve()}});
 busy(true);
 try{
  const y=p.getBoundingClientRect().top;
  let nodes=chunk12(p);
  anchor=nodes.find(n=>{const r=n.getBoundingClientRect();return r.top<=y+90&&r.bottom>y+90});
  offset=anchor?.getBoundingClientRect().top;
  token.restore=()=>{
   if(found||!p.isConnected||id!==roomId||!valid())return;
   if(anchor?.isConnected)p.scrollTop+=anchor.getBoundingClientRect().top-offset;
   else p.scrollTop=top0+p.scrollHeight-height0
  };
  for(let page=0;live()&&page<=150;page++){
   const el=match12(row,nodes);
   if(await tryHit(el))return;
   if(!nodes.length){
    for(let retry=0;retry<6&&live()&&!nodes.length;retry++){await sleep(220);nodes=chunk12(p)}
    if(!live())return;
    if(nodes.length)continue;
    const key=compact(row.text),hits=key.length>=24?[...p.querySelectorAll('pre')].filter(e=>compact(e.textContent).includes(key)):[];
    if(hits.length===1&&await tryHit(hits[0]))return;
    msg='채팅 메시지를 확인할 수 없어요';break
   }
   const before=seen.size;
   for(const n of nodes)seen.add(gid(n));
   if(seen.size===before){if(!attempted.get(el))msg='이미 확인한 구간이라 멈췄어요';break}
   if(Date.now()-start>=90000||page===150)break;
   const closeBy=(row.near12||[]).some(k=>seen.has(k));
   note((closeBy?'주변 대화 확인 중':'원문 찾는 중')+' · '+seen.size+'개 확인');
   if(closeBy){
    await sleep(350);if(!live())return;
    nodes=chunk12(p);
    const hit=match12(row,nodes);
    if(await tryHit(hit))return;
   }
   // The site appends older groups in reverse visual order. Compare IDs, not pixels.
   const reverse=getComputedStyle(p).flexDirection==='column-reverse'||p.scrollTop<0;const edge=()=>reverse?Math.min(0,p.clientHeight-p.scrollHeight):0;
   p.scrollTo({top:edge(),behavior:'instant'});
   let changed=false;
   for(let tick=0;tick<42&&live();tick++){
    if(tick===8||tick===24){p.scrollTop=edge()+Math.min(96,p.clientHeight/3);await sleep(160);if(!live())return;p.scrollTop=edge()}
    await sleep(tick<5?120:260);if(!live())return;
    const next=chunk12(p);
    if(next.some(n=>!seen.has(gid(n)))){
     await sleep(320);if(!live())return;
     nodes=chunk12(p);changed=true;break
    }
   }
   if(!changed){
    if(!live())return;
    const hit=match12(row,chunk12(p));
    if(await tryHit(hit))return;
    if(!attempted.get(hit))msg='이전 대화가 추가로 표시되지 않았어요. 채팅에서 이전 대화를 불러온 뒤 다시 시도해 주세요.';break
   }
  }
 }catch{msg='원문을 찾는 중 오류가 발생했어요'}
 finally{if(run===token){stop();status=msg;draw(msg)}}
}
async function walk(row){
 if(run){stop();draw('중지했어요');return}
 if(!valid())return;

 const p=scroller()||(row&&match12(row,groups())?document.scrollingElement:null);
 if(!p){note('스크롤 영역을 찾지 못했어요. 채팅을 조금 움직여 주세요.');return}
 if(row)return jump12(row,p);
 change('diary');
 const token=run={},fast=$('fast').checked,limit=fast?1000:250,cache=new WeakMap();
 let total=0,stale=0,last='',dir=-1,msg='이동 한도에 도달했어요';
 for(const k of ['scan','rules'])$(k).disabled=true;
 busy(true);
 try{
 for(let i=0;i<=limit;i++){
 if(run!==token||!valid())return;
 if(!p.isConnected){msg='대화 화면이 변경됐어요';break}
 total+=collect(cache);
 const top=p.scrollTop,stamp=[top,p.scrollHeight,gid(p.querySelector(group))].join('/');
 stale=stamp===last?stale+1:0;last=stamp;
 const beginning=dir<0&&firstTurn(p);
 if(stale>=7||beginning){
 msg='더 불러온 대화가 없어요';break
 }
 status=row?'원문 찾는 중':'스크롤 수집 중 · 신규 '+total+'건';note(status);
 if(i===limit)break;
 p.scrollTop=top+dir*Math.max(100,p.clientHeight*.78);
 await new Promise(r=>setTimeout(r,stale?700:fast?200:550))
 }
 }catch{msg='탐색 중 오류가 발생했어요'}
 finally{if(run===token){stop();status=msg+(row?'':' · 신규 '+total+'건');draw(status)}}
}
auto.onclick=()=>{$('prefs').hidden=true;walk(null)};$('go').onclick=()=>walk(current);
// User-triggered, read-only history. Never store the session, raw pages or diagnostic text from the server.
let info='',status='';
function busy(on){box.classList.toggle('collecting',on);$('prefs').hidden=true;$('batch').disabled=on;$('mark').disabled=on||!current;
 for(const k of ['auto','scan','rules','go','history','fast'])$(k).disabled=on;
 $('cancel').hidden=!on;
 opener.classList.toggle('working',on);
 opener.title=on?'작업 중 · 열어서 중지':'서재 열기 · 드래그로 이동'
}
$('cancel').onclick=()=>{stop();status='중지했어요';draw(status)};

const compact=t=>String(t||'').replace(/[\s*_~\x60>#\u200b]/g,'');
function flight13(t){
 const h=String(t).slice(0,2000);
 return /(?:confidential|personal|secret|captain|chernov)[^\n]{0,100}flight\s+log\b/i.test(h)&&/\bpersonal\s+(log|journal)\b/i.test(h)&&h.trim().length>100
}
// Locate a document without altering the saved answer. Ignore fences belonging to embedded sketches.
function region21(raw){
 const lines=raw.split(/\r?\n/),fence=/^\s*(\x60{3,}|~{3,})\s*([^~\x60]*)$/,stack=[];
 const head=/^\s*(?:제목\s*[:：]?\s*)?[*#_> ]*(?:\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]|(?:.{0,55}\b(?:flight log|personal journal|diary)\b)|(?:.{0,18}의\s*)?(?:일기장?|다이어리)\s*$)/i;
 const outside=t=>/^\s*(?:\[\/\/\]\s*:|(?:\*\*[^*\n]{1,36}\*\*|[가-힣A-Za-z]{1,18})\s*[|｜]\s*["“]|(?:\x60{3,}|#{1,4}\s*)\s*(?:상태창|유저\s*정보)|[✧☽∞\s]*\|\s*\d{2,4}[./-].*턴)/.test(t);
 const after=i=>lines.slice(i,i+9).join('\n').trim();
 const narrative=t=>outside(t)||/^\*[^*]*(?:일기장?|다이어리|노트|수첩).{0,24}(?:덮|닫|넣)/.test(t)||/^\*[^*]+\*\s*\n+\s*\*\*[^*]+\*\*\s*[|｜]/.test(t);
 let start=0,end=lines.length,seen=false;
 for(let i=0;i<lines.length;i++){
  const t=lines[i],m=t.match(fence);
  if(seen&&m&&/^(상태창|유저\s*정보)$/.test(m[2])&&!stack.length){end=i;break}
  if(seen&&(/^\s*\[\/\/\]\s*:\s*#/.test(t)||!stack.length&&/^\s*(?:\*|\[\/\/|[✧☽∞]|[가-힣A-Za-z]{1,18}\s*[|｜])/.test(t)&&narrative(after(i)))){end=i;break}
  if(m){
   const top=stack.at(-1);
   if(top&&top.key===m[1]&&!m[2]){
    stack.pop();
    if(top.outer&&(!after(i+1)||narrative(after(i+1)))){end=i;break}
   }else if(!m[2]&&seen&&narrative(after(i+1))){end=i;break}
   else{
    const outer=!seen&&(/diary|일기|다이어리/i.test(m[2])||lines.slice(i+1,i+5).some(x=>head.test(x)));
    if(outer){start=i+1;seen=true}
    stack.push({key:m[1],outer})
   }
  }else if(!seen&&head.test(t)){seen=true;if(/^\s*(?:제목\s*[:：]?\s*)?[*#_> ]*\[\d{2,4}[./-]/.test(t)&&!stack.length)start=i}
 }
 return lines.slice(start,end).join('\n').replace(/^(?:[ \t]*\n)+|(?:\n[ \t]*)+$/g,'')||raw
}
function parsed(raw){
 const blocks=[...raw.matchAll(/\x60{3}[^\n]*\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]);
 const log=blocks.find(t=>flight13(t)||/TOP\s+SECRET|PIGEON|SERGEI/i.test(t.slice(0,650))&&/\b(LOG|DIARY|JOURNAL)\b/i.test(t.slice(0,650))&&/Date\s*:/i.test(t.slice(0,650)));
 const plain=raw.slice(0,650);
 const direct=flight13(raw)||/\b(?:CONFIDENTIAL|SECRET|PERSONAL)\s+FLIGHT\s+LOG\b/i.test(plain)&&/DATE\s*:/i.test(plain)&&/(WEATHER|MOOD)\s*:/i.test(plain)||/TOP\s+SECRET/i.test(plain)&&/\b(LOG|DIARY|JOURNAL)\b/i.test(plain)&&/Date\s*:/i.test(plain)&&/(Weather|Mood)\s*:/i.test(plain);
 const body=log&&!/\x60{3}/.test(raw.slice(raw.indexOf(log)+log.length+3))?withPost14(log,raw):raw;
 return {body:region21(body),log:!!log||direct,statusLine:/^[^\n]{0,45}[|｜]\s*\d{2,4}[.\/-].{0,100}\d+\s*턴/m.test(raw.slice(0,600))&&!log&&!direct}
}

function input20(m,map,stats){
 const fields=[m.rawInput,m.inputText,m.promptText,m.originalInput,m.userInput,m.originalText,m.input,m.text,m.message,m.parts,m.content];
 const nested=[m.metadata,m.input,m.content,m.message].filter(x=>x&&typeof x==='object'&&!Array.isArray(x));
 fields.push(...nested.flatMap(x=>[x.originalInput,x.userInput,x.originalText,x.inputText,x.rawInput,x.parts]));
 for(const field of fields){
  const raw=content9(field);
  const forms=[raw];
  if(Array.isArray(field)&&field.every(x=>typeof x==='string'||/^(text|input_text|markdown)$/i.test(x?.type||'')))forms.push(field.map(x=>content9(x)).join(''));
  if(/^<(?:p|div|span|strong)\b/i.test(raw.trim()))forms.push(raw.replace(/<\/?(?:p|span|div|strong|br)\b[^>]*>/gi,' ').replace(/&nbsp;/gi,' ').replace(/&#(?:47|x2f);/gi,'/').trim());
  for(const t of forms){const key=command(t,map);if(key)return key}
 }
 const parts=[m,m.content,m.metadata,m.input,m.message,...[m.content,m.input,m.message].flatMap(x=>Array.isArray(x?.parts)?x.parts:[]),...(Array.isArray(m.parts)?m.parts:[]),...(Array.isArray(m.content)?m.content:[])];
 for(const x of parts){
  if(!x||typeof x!=='object')continue;
  const key=shortcut9(x,map)||(/^(shortcut|slash_command|command)$/i.test(x.type||'')&&shortcut9({shortcut:x},map));
  if(key)return key
 }
 const slash=fields.map(x=>content9(x)).find(t=>/[\/／∕⁄]/.test(t));
 if(slash){stats.otherSlash=(stats.otherSlash||0)+1;
  const reason=/^\s*[/／∕⁄]/.test(slash)?'prefix':'inlineSlash';stats[reason]=(stats[reason]||0)+1}
}
// Match visible prompts only to their own grouped reply or the adjacent assistant.
// Never infer a command from a date, theme badge or assistant text.
function visible20(map,source=groups()){
 const matches=new Map();
 // Read the displayed order even when the container uses column-reverse.
 const order=source.map(el=>({el,y:el.getBoundingClientRect().top})).sort((a,b)=>a.y-b.y);
 let pending;
 for(const {el} of order){
  const explicit=el.matches('[data-role=user],[data-message-role=user],[data-author-role=user]')?el:el.querySelector('[data-role=user],[data-message-role=user],[data-author-role=user]');
  const u=explicit||[el,...el.querySelectorAll('.rounded-lg.break-all')].find(x=>x.matches('.rounded-lg.break-all')&&!x.closest('.wrtn-markdown,[data-role=assistant]'));
  if(u)pending=command(text(u),map)||shortcut9(u.dataset,map)||shortcut9(u.querySelector('[data-shortcut],[data-command]')?.dataset||{},map)||command(text(u.querySelector('.wrtn-markdown')),map)||command(u.textContent,map);
  const reply=[...(el.matches(md)?[el]:el.querySelectorAll(md))].filter(n=>!u?.contains(n)&&!n.parentElement.closest(md));
  if(!reply.length){if(!u)pending=null;continue}
  const replyIds=new Set(reply.map(n=>n.closest('[data-message-id]')?.dataset.messageId).filter(Boolean));
  if(replyIds.size>1){pending=null;continue}
  if(u===el)continue;
  if(pending){
   const ids=new Set([gid(el),...reply.map(n=>n.closest('[data-message-id]')?.dataset.messageId)].filter(Boolean));
   for(const key of ids)matches.set(key,pending)
  }
  pending=null
 }
 return matches
}

function entries(list,map,stats){
 const visible=visible20(map);
 const candidates=[],results=[],byParent=new Map(),ids=new Set(),ordered=[];
 const groupCounts=new Map();
 const midOf=m=>String(m._id||m.id||m.messageId||'');
 if(list.length>1&&Date.parse(list[0].createdAt)<Date.parse(list.at(-1).createdAt))list=[...list].reverse();
 for(const m of list){
  const role=role9(m),mid=midOf(m);if(mid&&ids.has(mid))continue;
  if(mid)ids.add(mid);
  const raw=messageRaw9(m);
  if(!role){stats.unreadable=(stats.unreadable||0)+1;ordered.push({role:"barrier"});continue}
  if(role==='assistant'){
   if(!raw.trim()||m.status==='error'){stats.unreadable=(stats.unreadable||0)+1;ordered.push({role:"barrier"});continue}
   const a={raw,mid,stamp:Date.parse(m.createdAt)||0,gid:String(m.messageGroupId||m.groupId||mid),turnId:m.turnId,parent:m.parentTurnId,
    parents:[m.parentTurnId,m.parentMessageId,m.replyToMessageId].filter(Boolean).map(String)};
   candidates.push(a);ordered.push({role,a});
   groupCounts.set(a.gid,(groupCounts.get(a.gid)||0)+1);
   for(const key of new Set(a.parents))byParent.set(key,byParent.has(key)?null:a)
  }else ordered.push({role,m,mid,raw})
 }
 let last=null;
 for(const row of ordered){
  if(row.role==='barrier'){last=null;continue}
  if(row.role==='assistant'){
   const a=row.a;
   last=a;
   continue
  }
  const {m,mid,raw}=row;stats.users++;
  const keys=[m.turnId,mid,m.messageGroupId,m.groupId].filter(Boolean).map(String);
  const peers=[...new Set(keys.map(k=>byParent.get(k)).filter(Boolean))];
  const direct=peers.length===1&&!keys.some(k=>byParent.get(k)===null)?peers[0]:null;
  const a=direct||(!peers.length&&!last?.parents.length?last:null);last=null;
  const typed=command(raw,map),extra=!typed&&input20(m,map,stats),name=typed||extra;
  if(!name&&a)stats.noTrigger=(stats.noTrigger||0)+1;
  if(!raw.trim()&&!extra)stats.unreadable=(stats.unreadable||0)+1;
  if(extra)stats.shortcut=(stats.shortcut||0)+1;
  if(!name)continue;
  stats.commands++;
  if(!a||a.matched)continue;
  stats.pairs++;a.matched=true;
  const {body,statusLine}=parsed(a.raw);if(statusLine&&!diaryEvidence9(a.raw)){offer17(a.raw,a.gid,a.mid,a.turnId);stats.statusSkip=(stats.statusSkip||0)+1;continue}
  results.push({uid:crypto.randomUUID(),type:'diary',confirmed21:(direct||typed)?(a.stamp||1):0,folder:name,mid:a.mid,gid:a.gid,turnId:a.turnId,text:body,full:a.raw,...dated(body+'\n'+a.raw)})
 }
 for(const a of candidates){
  const name=visible.get(a.mid)||visible.get(a.gid);
  if(!name||a.matched)continue;
  if(!visible.has(a.mid)&&groupCounts.get(a.gid)!==1)continue;
  a.matched=true;stats.visible=(stats.visible||0)+1;
  const {body,statusLine}=parsed(a.raw);if(statusLine&&!diaryEvidence9(a.raw)){offer17(a.raw,a.gid,a.mid,a.turnId);stats.statusSkip=(stats.statusSkip||0)+1;continue}
  results.push({uid:crypto.randomUUID(),type:'diary',folder:name,mid:a.mid,gid:a.gid,turnId:a.turnId,text:body,full:a.raw,...dated(body)})
 }
 stats.fallback=0;
 if(map['일기장']?.length)for(const a of candidates){
  if(a.matched||a.parents.length&&byParent.get(a.parents[0])!==a)continue;
  const {body,log}=parsed(a.raw);
  const inferred=evidence22(a.raw);
  if(!log&&!inferred){if(/\[\d{2,4}[./-]\d{1,2}[./-]\d{1,2}\]/.test(a.raw))stats.dateOnly=(stats.dateOnly||0)+1;offer17(a.raw,a.gid,a.mid,a.turnId);continue}
  const selected=log?body:region21(inferred);if(!log&&!diaryEvidence9(a.raw))stats.structured=(stats.structured||0)+1;
  stats.fallback++;
  results.push({uid:crypto.randomUUID(),type:'diary',folder:'일기장',mid:a.mid,gid:a.gid,turnId:a.turnId,text:selected,full:a.raw,...dated(selected+'\n'+a.raw)})
 }
 return results
}

function merge(items,msgs=[]){
 const rows=read();let count=0,updated=0;
 for(const r of items){
  if(excluded7(rows,r ))continue;
  const old=rows.find(a=>a.type==='diary'&&((a.mid&&r.mid&&a.mid===r.mid)||(!a.mid&&(a.gid&&[r.mid,r.gid,r.turnId].includes(a.gid)||compact(a.text)===compact(r.text)||compact(a.full||a.text)===compact(r.full)))));
  if(old){
   if(r.confirmed21&&!old.confirmed21&&old.text===r.text){old.confirmed21=r.confirmed21;updated++}
   if(!old.mid){old.mid=r.mid;old.gid=old.gid||r.gid;old.turnId=r.turnId;old.full=old.full||r.full;updated++}
  }else{rows.push(r);count++}
 }
 updated+=index12(rows,msgs);
 if(count||updated)write(rows);
 if(!profile21||count||updated)try{profile21=sample21(rows)}catch{profile21=null}
 return count
}
async function page11(roomId,cursor,task){
   const url=new URL('https://crack-api.wrtn.ai/crack-gen/v3/chats/'+roomId+'/messages');
   url.searchParams.set('limit','60');
   if(cursor)url.searchParams.set('cursor',cursor);
   const session=document.cookie.match(/(?:^|;\s*)access_token=([^;]+)/)?.[1];
   if(!session)throw new Error('로그인 상태를 확인해 주세요.');
   const timer=setTimeout(()=>task.ac.abort(),18000);
   let page;
   try{
    const res=await fetch(url.href,{method:'GET',redirect:'error',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:task.ac.signal,headers:{Accept:'application/json',platform:'web',Authorization:'Bearer '+decodeURIComponent(session)}});
    if(!res.ok)throw new Error(res.status===429?'요청이 많아 멈췄어요. 잠시 후 시도하세요':'크랙 응답 '+res.status);
    const data=await res.json();page=data?.data??data
   }finally{clearTimeout(timer)}
   return page
}
function safe11(e,task){
 return task.ac.signal.aborted?'응답 시간이 초과됐어요':/^(로그인 상태를 확인해 주세요\.|요청이 많아 멈췄어요\. 잠시 후 시도하세요|크랙 응답 \d+)$/.test(e.message)?e.message:'기록 연결에 실패했어요'
}
// Replay only a server-issued cursor. Never substitute an unverified message ID.
let probe11=null;
const ids11=page=>(page.messages||[]).map(m=>m._id||m.id||m.messageId).filter(Boolean).map(String);
const cursor11=page=>page.hasNext===false?'':String(page.nextCursor??'');
$('probe11').onclick=async()=>{
 const out=$('report11');
 if(run)return out.textContent='진행 중인 작업이 끝나면 다시 눌러 주세요.';
 if(!valid()||!/^[a-f0-9]{24}$/i.test(id))return;
 const roomId=id,task=run={ac:new AbortController(),probe:true},active=()=>run===task&&valid()&&id===roomId;
 const lines=[],log=t=>{if(active())out.textContent=[...lines,t].join('\n')};
 $('probe11').disabled=true;$('abort11').hidden=false;
 let requests=0;
 async function get(cursor){
  if(requests++)await new Promise(r=>setTimeout(r,700));
  if(!active())throw Error();
  const page=await page11(roomId,cursor,task);
  if(!active()||!Array.isArray(page?.messages))throw Error();
  return page
 }
 try{
  log('최근 대화의 위치 정보를 확인하고 있어요…');
  const first=await get(''),head=ids11(first)[0],next=cursor11(first);
  if(!head||!next){log('비교할 다음 구간이 없어요. 긴 방에서 검사해 주세요.');return}
  lines.push('위치값과 첫 구간 메시지 ID 일치 · '+(ids11(first).includes(next)?'있음':'없음'));
  const previous=probe11?.roomId===roomId?probe11:null;
  const cursor=previous?.cursor||next;
  let ref=previous;
  if(!ref){
   log('두 번째 구간을 확인하고 있어요…');
   const ids=ids11(await get(cursor));
   if(!active())return;
   if(!ids.length){log('구간에 확인 가능한 메시지가 없어요.');return}
   const saved=read().find(r=>r.type!=='trash'&&r.mid&&ids.includes(String(r.mid)));
   ref=probe11={roomId,cursor,head,ids,target:saved?String(saved.mid):ids[Math.floor(ids.length/2)],saved:!!saved,time:Date.now()}
  }
  log('같은 위치로 다시 조회하고 있어요…');
  const ids=ids11(await get(cursor)),seen=new Set(ids);
  const same=ids.length===ref.ids.length&&ids.every((v,j)=>v===ref.ids[j]);
  lines.push('구간 재조회 · '+(same?'동일한 순서와 구성':'구성 달라짐')+' ('+ref.ids.filter(x=>seen.has(x)).length+'/'+ref.ids.length+'개 일치)',
    (ref.saved?'저장 기록':'표본 메시지')+' 포함 · '+(seen.has(ref.target)?'예':'아니요'),
    '첫 조회 후 '+Math.round((Date.now()-ref.time)/1000)+'초 · 최근 구간 첫 ID '+(head===ref.head?'동일':'변경'),
    'ID 단독 조회 및 실제 채팅 이동 · 미검증');
  log('같은 탭에서 나중에 다시 누르면 처음 위치와 비교합니다.')
 }catch(e){log(safe11(e,task))}
 finally{if(run===task){run=null;$('probe11').disabled=false;$('abort11').hidden=true}}
};
$('abort11').onclick=()=>{if(run?.probe)stop()};
async function historyRead(force=false){
 if(run||!valid())return;
 if(!/^[a-f0-9]{24}$/i.test(id))return note('방 주소를 확인할 수 없어요. 화면 수집을 이용해 주세요.');
 const checkpoint='latest6:'+id,prev=GM_getValue(checkpoint,null);
 const task=run={ac:new AbortController()},roomId=id,map=rules(),cursorSet=new Set(),msgs=[];
 const stats={users:0,commands:0,pairs:0};
 const anchor=prev?.parser===17&&prev.rules===JSON.stringify(map)&&!force?prev.mid:null;
 let cursor='',pages=0,err='',complete=false,added=0;
 const active=()=>run===task&&valid()&&roomId===id;
 status='기록을 읽고 있어요';busy(true);note(status);
 try{
  do{
   if(!active())return;
   let page;
   try{page=await page11(roomId,cursor,task)}catch(e){err=safe11(e,task);break}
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
  added=merge(items,msgs);
  const first=msgs.find(m=>role9(m)==='user');
  if(complete&&first&&stats.users&&stats.commands===stats.pairs&&(items.length||anchor))GM_setValue(checkpoint,{mid:first._id||first.id||first.messageId,rules:JSON.stringify(map),parser:17});
  
  status=(complete?'수집 완료':err+' · 화면 수집 가능')+' · 신규 '+added+'건';
  if(complete&&!items.length&&!map['일기장']?.length)status='일기장 규칙 꺼짐 · 설정에서 기본 단축키를 복구해 주세요.';
  else if(complete&&!items.length&&!anchor&&stats.commands===0)status='기록에서 단축키를 확인하지 못했어요. 설정 → 고급 기능 → 누락 후보 확인을 이용해 주세요.';
  else if(complete&&!items.length&&stats.commands&&!stats.pairs)status='단축키에 연결된 답변을 찾지 못했어요'
 }catch{status='처리 또는 저장 실패 · 기존 기록을 확인해 주세요'}
 info=['기록 수집',err,'조회 묶음 '+pages,'메시지 '+msgs.length,'사용자 입력 '+stats.users,'단축키 '+stats.commands,'연결 '+stats.pairs,'본문 인식 '+(stats.fallback||0),'날짜와 문서 구조로 복구 '+(stats.structured||0),'별도 단축키 정보 '+(stats.shortcut||0),'읽을 수 없는 메시지 '+(stats.unreadable||0),'화면 단축키로 복구 '+(stats.visible||0),'기록에서 단축키 미확인 '+(stats.noTrigger||0),'슬래시 포함 미일치 '+(stats.otherSlash||0),'입력 앞 슬래시 미일치 '+(stats.prefix||0),'본문 중 슬래시 '+(stats.inlineSlash||0),'상태 표시 보류 '+(stats.statusSkip||0),'날짜만 확인되어 보류 '+(stats.dateOnly||0),'미연결 '+(stats.commands-stats.pairs),'서식 표본 '+(profile21?.n||0)+'건 (후보 정렬에만 사용)','신규 '+added].filter(Boolean).join('\n');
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
