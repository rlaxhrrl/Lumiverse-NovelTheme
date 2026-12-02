(()=>{var B=String.raw`
:root{
  --nt-accent:#ff8a3d;
  --nt-cta:#ff6b6b;
  --nt-cta-bg:color-mix(in srgb,#ff5c5c 16%,transparent);
  --nt-chip:color-mix(in srgb,var(--lumiverse-text) 9%,transparent);
  --nt-glass:color-mix(in srgb,var(--lumiverse-bg-deep) 55%,transparent);
  --nt-glass-border:color-mix(in srgb,var(--lumiverse-text) 14%,transparent);
  --nt-line:color-mix(in srgb,var(--lumiverse-text) 10%,transparent);
  --nt-muted:var(--lumiverse-text-muted);
}

/* ---------- messages: no bubbles, one column, thin dividers ---------- */
[data-component="BubbleMessage"][class*="_card_"]{
  background:transparent!important;box-shadow:none!important;border:none!important;border-radius:0!important;
  border-bottom:1px solid var(--nt-line)!important;padding-bottom:8px;
}
[data-component="BubbleMessage"] [class*="_avatarBg_"]{display:none!important}
[data-component="BubbleMessage"] [class*="_bubble_"]{background:transparent!important;border:none!important;box-shadow:none!important}
/* my messages start on the left like the character's */
[data-part="user"] [class*="_header_"],
[data-part="user"] [class*="_headerLeft_"]{flex-direction:row!important;justify-content:flex-start!important;text-align:left!important;margin-left:0!important}
[data-part="user"] [class*="_metaWrap_"]{align-items:flex-start!important;text-align:left!important}
[data-part="user"] [class*="_name_"]{text-align:left!important}
[data-part="user"] [class*="_content_"]{text-align:left!important;margin-left:0!important}
/* small profile picture and name */
[data-component="BubbleMessage"] [class*="_avatar_"]{width:28px!important;height:28px!important}
[data-component="BubbleMessage"] [class*="_avatar_"] img{width:28px!important;height:28px!important;border-radius:50%!important}
[data-component="BubbleMessage"] [class*="_name_"]{font-size:13px!important;font-weight:600!important}
/* number · time · tokens: only on hover / tap */
[data-component="BubbleMessage"] [class*="_metaPill_"]{opacity:0;transition:opacity .15s;background:transparent!important}
[data-component="BubbleMessage"]:hover [class*="_metaPill_"],
[data-component="BubbleMessage"]:focus-within [class*="_metaPill_"]{opacity:.8}

/* message tools: copy · edit · fork · delete always; the rest on hover / tap */
[data-component="BubbleMessage"] [class*="_actionsPill_"]{
  opacity:1!important;left:auto!important;right:8px!important;background:transparent!important;
  box-shadow:none!important;border:none!important;backdrop-filter:none!important;color:var(--nt-muted)!important;
}
[data-component="BubbleMessage"] [class*="_actionsPill_"] button{width:32px!important;height:32px!important;border-radius:10px!important}
[data-component="BubbleMessage"] [class*="_actionsPill_"] button svg{width:16px!important;height:16px!important}
/* hide / anchor / prompt breakdown live in the ⋯ menu, so the row never shifts */
[data-component="BubbleMessage"] [class*="_actionsPill_"] .nt-msg-hidden{display:none!important}
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Hide"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Unhide"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Protect context"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Unprotect"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Remove anchor"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label^="Prompt Breakdown"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Hide"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Unhide"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Protect context"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Unprotect"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Remove anchor"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title^="Prompt Breakdown"]{display:none!important}
[data-component="BubbleMessage"] [class*="_actionsPill_"] .nt-msg-more{display:inline-flex;align-items:center;justify-content:center;border:none;background:transparent;color:inherit;cursor:pointer;padding:0}
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[aria-label="Delete"],
[data-component="BubbleMessage"] [class*="_actionsPill_"] button[title="Delete"]{margin-left:6px;color:var(--lumiverse-danger)!important;opacity:.85}

/* swipe ‹ 1/3 › as a small pill */
[data-component="BubbleMessage"] [class*="_controls_"]{
  background:var(--nt-chip)!important;border:1px solid var(--nt-glass-border)!important;border-radius:999px!important;padding:2px!important;
}

/* regenerate: bottom-left of the latest reply, same line as the swipe pill (bottom-right).
   The negative bottom margin lets the pill (align-self:flex-end) rise onto this line. */
[data-component="BubbleMessage"] .nt-regen{--nt-rh:calc(var(--lumiverse-btn-icon-sm, 28px) + 6px);position:relative;z-index:1;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;height:var(--nt-rh);margin:0 0 calc(-1 * var(--nt-rh)) 24px;padding:0 12px;flex-shrink:0;border:1px solid var(--nt-glass-border);border-radius:999px;background:var(--nt-chip);color:inherit;font:inherit;font-size:13px;cursor:pointer;opacity:.85}
@media (max-width:768px){[data-component="BubbleMessage"] .nt-regen{margin-left:12px}}
@media (max-width:480px){[data-component="BubbleMessage"] .nt-regen{margin-left:10px}}
[data-component="BubbleMessage"] .nt-regen-inpill{margin:0;width:32px;height:32px;padding:0;justify-content:center;border:none;border-radius:10px;background:transparent}
[data-component="BubbleMessage"] .nt-regen-inpill span{display:none}
[data-component="BubbleMessage"] .nt-regen svg{width:15px;height:15px}
[data-component="BubbleMessage"] .nt-regen:active{transform:scale(.92)}

/* ---------- body text: like a book ---------- */
[data-component="BubbleMessage"] [class*="_prose_"]{font-size:14px;line-height:1.65;word-break:normal;line-break:strict;overflow-wrap:anywhere;text-align:justify;text-justify:inter-character}
[data-component="BubbleMessage"] [class*="_prose_"] p{margin:0 0 1.15em}
/* narration: soft gray italic; dialogue: upright gold (like story apps) */
[data-component="BubbleMessage"] [class*="_prose_"]{color:color-mix(in srgb,var(--lumiverse-text) 66%,transparent);font-style:italic}
[data-component="BubbleMessage"] [class*="_proseDialogue_"]{color:color-mix(in oklab,#f2be22 84%,var(--lumiverse-text))!important;font-style:normal;font-weight:500}
[data-component="BubbleMessage"] [class*="_proseDialogue_"] em,[data-component="BubbleMessage"] [class*="_proseDialogue_"] [class*="_proseItalic_"]{font-style:italic}
[data-component="BubbleMessage"] [class*="_prose_"] p:last-child{margin-bottom:0}
@media (min-width:900px){
  [data-component="BubbleMessage"] [class*="_prose_"]{font-size:15px;line-height:1.7}
}

/* ---------- long status windows: folded ---------- */
.nt-fold{position:relative;max-height:var(--nt-fold-h,96px);overflow:hidden!important;border-radius:14px}
.nt-fold::after{content:"";position:absolute;left:0;right:0;bottom:0;height:40px;pointer-events:none;
  background:linear-gradient(transparent,var(--lumiverse-bg-deep))}
.nt-fold-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:6px 0 2px;padding:8px 12px;
  border:1px solid var(--nt-glass-border);border-radius:12px;background:var(--nt-chip);color:var(--nt-muted);font:inherit;font-size:13px;cursor:pointer}
.nt-fold-btn svg{width:14px;height:14px;transition:transform .15s}
.nt-fold-btn[aria-expanded="true"] svg{transform:rotate(180deg)}

/* ---------- top bar: floating glass ---------- */
[class*="_chatToolbar_"]{background:transparent!important;border:none!important;box-shadow:none!important}
[class*="_chatToolbar_"] [class*="_nativeDockActions_"]{
  background:var(--nt-glass);border:1px solid var(--nt-glass-border);border-radius:999px;padding:3px;gap:2px;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
}
[class*="_chatToolbar_"] [class*="_toolbarBtn_"]{width:34px!important;height:34px!important;border-radius:999px!important}
.nt-back{position:absolute;left:12px;top:4px;z-index:5;width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:var(--nt-glass);border:1px solid var(--nt-glass-border);color:var(--lumiverse-text);cursor:pointer;
  backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.nt-back svg{width:19px;height:19px}
.nt-title{position:absolute;left:64px;right:120px;top:4px;height:40px;display:flex;align-items:center;justify-content:center;
  font-size:15px;font-weight:600;color:var(--nt-muted);pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ---------- composer: floating rounded card ---------- */
[class*="_container_8z0ce"]{
  display:flex!important;flex-direction:column!important;gap:12px!important;
  margin:0 12px calc(10px + env(safe-area-inset-bottom))!important;border-radius:22px!important;
  padding:14px 12px 12px!important;background:color-mix(in srgb,var(--lumiverse-text) 8%,var(--lumiverse-bg-deep))!important;
  border:none!important;box-shadow:none!important;
}
/* native toolbar stays in the page (our buttons press it) but is not shown */
[class*="_container_8z0ce"] [class*="_actionBar_"]{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important;clip:rect(0 0 0 0)}
[class*="_container_8z0ce"] [class*="_inputRow_"]{order:1;align-items:center!important;gap:6px!important;padding:0 4px!important}
.nt-row{order:2}
[class*="_container_8z0ce"] [class*="_popoverSlot_"]{order:0}
/* attach / mic move into the + menu */
[class*="_inputRow_"] button[aria-label="Attach file"],
[class*="_inputRow_"] button[aria-label="Start speech-to-text"],
[class*="_inputRow_"] button[aria-label="Stop speech-to-text"]{display:none!important}
[class*="_inputRow_"] textarea{font-size:16px!important;background:transparent!important}
[class*="_inputRow_"] textarea::placeholder{color:color-mix(in srgb,var(--lumiverse-text) 42%,transparent)!important}
[class*="_inputWrapper_"]{background:transparent!important;border:none!important;box-shadow:none!important}

/* send button: empty box = "▶ 이어서" (new message), typing = send arrow */
[class*="_sendBtnShell_"]{width:auto!important}
[class*="_sendBtn_"]{border-radius:999px!important}
[class*="_sendBtn_"][aria-label="Nudge for a fresh reply"]{
  width:auto!important;padding:0 14px!important;gap:6px;background:var(--nt-cta-bg)!important;color:var(--nt-cta)!important;border:none!important;
}
[class*="_sendBtn_"][aria-label="Nudge for a fresh reply"] [class*="_sendBtnIcon_"]{display:none!important}
[class*="_sendBtn_"][aria-label="Nudge for a fresh reply"]::before{content:"";width:0;height:0;border-left:10px solid currentColor;border-top:6px solid transparent;border-bottom:6px solid transparent}
[class*="_sendBtn_"][aria-label="Nudge for a fresh reply"]::after{content:"이어서";font-size:14px;font-weight:700;white-space:nowrap}

/* bottom row: square chips on the left, * on the right */
.nt-row{display:flex;align-items:center;gap:8px;min-width:0}
.nt-sq{height:44px;min-width:44px;padding:0 12px;flex-shrink:0;border:none;border-radius:14px;
  background:color-mix(in srgb,var(--lumiverse-text) 7%,transparent);color:var(--lumiverse-text);
  display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;font:inherit}
.nt-sq svg{width:20px;height:20px}
.nt-plus svg{width:22px;height:22px}
.nt-model{padding:0 10px 0 13px}
.nt-model .nt-spark{display:flex}
.nt-model .nt-spark svg{width:19px;height:19px}
.nt-model > svg{width:15px;height:15px;color:var(--nt-muted)}
.nt-persona{color:#ff6b9a}
.nt-star{width:44px;height:44px;border:none;background:transparent;color:var(--lumiverse-text);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}
.nt-star svg{width:22px;height:22px}
.nt-spacer{flex:1}
.nt-sq:active,.nt-star:active,.nt-back:active{transform:scale(.94)}

/* + menu */
.nt-menu{position:fixed;z-index:9999;min-width:200px;padding:6px;border-radius:16px;background:var(--lumiverse-bg-elevated);
  border:1px solid var(--nt-glass-border);box-shadow:0 12px 40px rgba(0,0,0,.35);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.nt-menu button{display:flex;align-items:center;gap:10px;width:100%;padding:11px 12px;border:none;border-radius:10px;background:transparent;color:var(--lumiverse-text);font:inherit;font-size:14px;text-align:left;cursor:pointer}
.nt-menu button:hover{background:var(--nt-chip)}
.nt-menu button svg{width:17px;height:17px;color:var(--nt-muted)}
`;var s=(e,t="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${t}>${e}</svg>`,i={back:s('<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>'),plus:s('<path d="M12 5v14"/><path d="M5 12h14"/>'),regen:s('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),star:s('<path d="M12 4v16"/><path d="M5.1 8l13.8 8"/><path d="M18.9 8L5.1 16"/>',' stroke-width="2.2"'),sliders:s('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>'),user:s('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),swap:s('<path d="M7 7h12l-3-3"/><path d="M17 17H5l3 3"/>'),chevron:s('<path d="M6 9l6 6 6-6"/>'),cont:s('<path d="M9 10l-5 5 5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>'),quote:s('<path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/>'),chat:s('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),compass:s('<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>'),addon:s('<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>'),wrench:s('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.6 4.6 2.4 7.4 7 9.2v1.6c-4.6 1.8-6.4 4.6-7 9.2h-1c-.6-4.6-2.4-7.4-7-9.2v-1.6c4.6-1.8 6.4-4.6 7-9.2z"/></svg>',book:s('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6"/><path d="M9 11h6"/>'),bmark:s('<path d="M6 3h12v18l-6-4-6 4z"/><path d="M9 10l2 2 4-4"/>'),more:s('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),clip:s('<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),mic:s('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0"/><path d="M12 19v3"/>'),gear:s('<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>')},A=200;function p(e,t={},n=""){let a=document.createElement(e);for(let[o,r]of Object.entries(t))a.setAttribute(o,r);if(n)a.innerHTML=n;return a}function E(e,t){return e.querySelector(`button[aria-label="${t}"], button[title="${t}"]`)??e.querySelector(`button[aria-label^="${t}"], button[title^="${t}"]`)}function k(e){let t=document.querySelector('[class*="_actionBar_"]');return(t&&E(t,e))??E(document,e)}function w(e){return e?.getAttribute("aria-label")||e?.getAttribute("title")||""}function P(e){let t=/^gemini-(.+)$/i.exec(e.trim());if(!t)return e.trim();return t[1].split("-").map((n)=>n.charAt(0).toUpperCase()+n.slice(1)).join(" ")}var T={gemini:'<path d="M12 2c.6 4.6 2.4 7.4 7 9.2v1.6c-4.6 1.8-6.4 4.6-7 9.2h-1c-.6-4.6-2.4-7.4-7-9.2v-1.6c4.6-1.8 6.4-4.6 7-9.2z"/>',claude:'<circle cx="12" cy="12" r="8"/>',gpt:'<path d="M12 3l9 9-9 9-9-9z"/>',deepseek:'<path d="M12 4l9 16H3z"/>',grok:'<rect x="4.5" y="4.5" width="15" height="15" rx="2"/>',other:'<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="3"/>'},C=[[/gemini|gemma|google|vertex|argon/i,"gemini"],[/claude|anthropic|opus|sonnet|haiku/i,"claude"],[/gpt|openai|chatgpt|\bo[1-9]\b/i,"gpt"],[/deepseek/i,"deepseek"],[/grok|xai/i,"grok"]],R={gemini:[[/argon/i,"#7b5cff"],[/flash.?lite|lite/i,"#2dd4bf"],[/flash/i,"#22b8e6"],[/pro/i,"#3b6cff"]],claude:[[/opus/i,"#d9622b"],[/sonnet/i,"#f59e0b"],[/haiku/i,"#f9b98a"]],gpt:[[/mini|nano/i,"#6ee7b7"],[/\bo[1-9]/i,"#047857"],[/gpt/i,"#10b981"]],deepseek:[[/r1|reason/i,"#1d4ed8"],[/chat|v3/i,"#60a5fa"]],grok:[[/mini/i,"#a3a3a3"],[/grok/i,"#e5e5e5"]],other:[]},z={gemini:["#a78bfa","#818cf8","#60a5fa"],claude:["#ea8a5a","#fbbf24","#c2410c"],gpt:["#34d399","#059669","#a7f3d0"],deepseek:["#3b82f6","#93c5fd","#1e40af"],grok:["#d4d4d4","#737373"],other:["#f472b6","#facc15","#a3e635","#38bdf8","#c084fc"]};function j(e){let t=C.find(([a])=>a.test(e))?.[1]??"other",n=R[t].find(([a])=>a.test(e))?.[1];if(!n){let a=0;for(let r of e)a=a*31+r.charCodeAt(0)>>>0;let o=z[t];n=o[a%o.length]}return{key:t+n,svg:`<svg viewBox="0 0 24 24" fill="currentColor" style="color:${n}">${T[t]}</svg>`}}function c(e){let t=k(e);return t?.click(),!!t}function I(e){let t=document.querySelector('[class*="_inputRow_"] textarea');if(!t)return;let n=t.selectionStart??t.value.length,a=t.selectionEnd??t.value.length,o=t.value.slice(0,n)+e+t.value.slice(a);Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,"value").set.call(t,o),t.dispatchEvent(new Event("input",{bubbles:!0})),t.focus();let d=n+e.length;requestAnimationFrame(()=>t.setSelectionRange(d,d))}var v=null;function f(){v?.remove(),v=null}function H(e,t,n=!1){if(v){f();return}let a=p("div",{class:"nt-menu",role:"menu"});for(let[g,u,h]of t){let b=p("button",{type:"button",role:"menuitem"},`${u}<span></span>`);b.querySelector("span").textContent=g,b.addEventListener("click",(x)=>{x.stopPropagation(),f(),setTimeout(h,0)}),a.append(b)}document.body.append(a);let o=e.getBoundingClientRect(),{offsetHeight:r,offsetWidth:d}=a,l=n?o.right-d:o.left;a.style.left=`${Math.max(8,Math.min(l,innerWidth-d-8))}px`;let m=n&&o.bottom+r+8<innerHeight?o.bottom+6:o.top-r-8;a.style.top=`${Math.max(8,m)}px`,v=a,setTimeout(()=>document.addEventListener("click",f,{once:!0}),0)}var D=[[/^Hide/,"AI에게서 숨기기",s('<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7"/><path d="M6.6 6.6A13 13 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="M2 2l20 20"/>')],[/^Unhide/,"숨김 해제",s('<path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8z"/><circle cx="12" cy="12" r="3"/>')],[/^Protect context/,"앵커 걸기 (맥락 보호)",s('<circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>')],[/^(Unprotect|Remove anchor|Stop protecting)/,"앵커 해제",s('<circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>')],[/^Prompt Breakdown/,"프롬프트 통계",s('<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>')]];function S(e){let t=[];return e.querySelectorAll("button:not(.nt-msg-more)").forEach((n)=>{let a=w(n),o=D.find(([r])=>r.test(a));if(o)t.push([n,o[1],o[2]])}),t}function V(){document.querySelectorAll('[data-component="BubbleMessage"] [class*="_actionsPill_"]').forEach((e)=>{let t=S(e);e.querySelectorAll("button:not(.nt-msg-more)").forEach((o)=>{o.classList.toggle("nt-msg-hidden",t.some(([r])=>r===o))});let n=e.querySelector(".nt-msg-more");if(!t.length){n?.remove();return}if(!n)n=p("button",{type:"button",class:"nt-msg-more","aria-label":"메시지 메뉴 더보기",title:"더보기"},i.more),n.addEventListener("click",(o)=>{o.stopPropagation();let r=S(e).map(([d,l,m])=>[l,m,()=>d.click()]);H(n,r,!0)});let a=Array.from(e.querySelectorAll("button")).find((o)=>/^Delete/.test(w(o)));if(a&&n.nextElementSibling!==a)e.insertBefore(n,a);else if(!a&&n.parentElement!==e)e.append(n)})}function O(){let e=document.querySelectorAll('[data-component="BubbleMessage"][data-part="character"]'),t=e[e.length-1];if(document.querySelectorAll(".nt-regen").forEach((r)=>{if(!t||!t.contains(r))r.remove()}),!t||t.querySelector(".nt-regen"))return;let n=t.querySelector('[data-component="SwipeControls"]'),a=t.querySelector('[class*="_actionsPill_"]'),o=p("button",{type:"button",class:"nt-regen","aria-label":"다시 생성",title:"다시 생성"},`${i.regen}<span>다시 생성</span>`);if(o.addEventListener("click",(r)=>{r.stopPropagation(),c("Regenerate")}),n?.parentElement)n.before(o);else if(a)o.classList.add("nt-regen-inpill"),a.prepend(o)}function N(e){let t=[["이어쓰기 (마지막 답변에 덧붙이기)",i.cont,()=>c("Continue")],["대사 대신 쓰기",i.chat,()=>c("Impersonate")],["빠른 답장",i.quote,()=>c("Quick replies")],["가이드 생성",i.compass,()=>c("Guided generations")],["페르소나 애드온",i.addon,()=>c("Persona add-ons")],["파일 첨부",i.clip,()=>c("Attach file")],["음성 입력",i.mic,()=>c("Start speech-to-text")],["도구",i.wrench,()=>c("Tools")],["더보기",i.more,()=>c("Extras")],["버튼 설정",i.gear,()=>c("Customize composer")]];H(e,t)}var L="대사를 입력하세요. 예) 반가워!";function U(){let e=document.querySelector('[class*="_inputRow_"]'),t=e?.parentElement;if(!e||!t)return;let n=t.querySelector(":scope > .nt-row");if(!n){n=p("div",{class:"nt-row"});let u=p("button",{type:"button",class:"nt-sq nt-plus","aria-label":"더보기 메뉴"},i.plus);u.addEventListener("click",(y)=>{y.stopPropagation(),N(u)});let h=p("button",{type:"button",class:"nt-sq nt-model","aria-label":"모델 바꾸기"},`<span class="nt-spark">${i.spark}</span>${i.chevron}`);h.addEventListener("click",()=>c("Connection"));let b=p("button",{type:"button",class:"nt-sq nt-persona","aria-label":"페르소나 바꾸기",title:"페르소나"},i.book);b.addEventListener("click",()=>c("Switch persona"));let x=p("button",{type:"button",class:"nt-sq nt-opts","aria-label":"프리셋 옵션",title:"프리셋 옵션"},i.bmark);x.addEventListener("click",()=>c("Prompt Variables"));let M=p("button",{type:"button",class:"nt-star","aria-label":"별표 넣기"},i.star);M.addEventListener("mousedown",(y)=>y.preventDefault()),M.addEventListener("click",()=>I("*")),n.append(u,h,b,x,p("span",{class:"nt-spacer"}),M),e.after(n)}let a=e.querySelector("textarea");if(a&&a.placeholder!==L)a.placeholder=L;let r=w(k("Connection")).replace(/^Connection:\s*/i,"").trim(),d=P(r)||"모델",l=n.querySelector(".nt-model .nt-spark");if(l){let u=j(r);if(l.dataset.key!==u.key)l.dataset.key=u.key,l.innerHTML=u.svg}let m=n.querySelector(".nt-model");if(m&&m.title!==d)m.title=d;let g=n.querySelector(".nt-opts");if(g)g.style.display=k("Prompt Variables")?"":"none"}function F(){let e=document.querySelector('[class*="_chatToolbar_"]');if(!e)return;if(getComputedStyle(e).position==="static")e.style.position="relative";if(!e.querySelector(".nt-back")){let o=p("button",{type:"button",class:"nt-back","aria-label":"홈으로"},i.back);o.addEventListener("click",()=>c("Back to home")),e.append(o,p("div",{class:"nt-title"}))}let t=document.querySelectorAll('[data-part="character"] [class*="_nameChar_"]'),n=t.length?(t[t.length-1].textContent??"").trim():"",a=e.querySelector(".nt-title");if(a&&a.textContent!==n)a.textContent=n}function K(){document.querySelectorAll('[data-component="BubbleMessage"] [class*="_htmlIsland_"]:not([data-nt-checked])').forEach((t)=>{let n=t,a=n.scrollHeight;if(a<10)return;if(n.setAttribute("data-nt-checked","1"),a<=A)return;if(n.querySelector("button, input, select, textarea"))return;n.classList.add("nt-fold");let o=p("button",{type:"button",class:"nt-fold-btn","aria-expanded":"false"},`<span>펼치기</span>${i.chevron}`);o.addEventListener("click",()=>{let r=o.getAttribute("aria-expanded")!=="true";o.setAttribute("aria-expanded",String(r)),n.classList.toggle("nt-fold",!r),o.querySelector("span").textContent=r?"접기":"펼치기"}),n.after(o)})}function q(e){let t=e(B),n=!1,a=()=>{n=!1;try{U(),F(),V(),O(),K()}catch(l){console.warn("[novel-theme]",l)}},o=()=>{if(!n)n=!0,requestAnimationFrame(a)},r=new MutationObserver(o);r.observe(document.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-label","title"]}),o();let d=setInterval(o,2000);return()=>{r.disconnect(),clearInterval(d),t(),f(),document.querySelectorAll(".nt-row,.nt-plus,.nt-back,.nt-title,.nt-fold-btn,.nt-msg-more,.nt-regen").forEach((l)=>l.remove()),document.querySelectorAll(".nt-msg-hidden").forEach((l)=>l.classList.remove("nt-msg-hidden")),document.querySelectorAll(".nt-fold").forEach((l)=>l.classList.remove("nt-fold")),document.querySelectorAll("[data-nt-checked]").forEach((l)=>l.removeAttribute("data-nt-checked"))}}var _=window;if(_.__ntRemove)_.__ntRemove(),_.__ntRemove=void 0;else _.__ntRemove=q((e)=>{let t=document.createElement("style");return t.id="nt-preview-style",t.textContent=e,document.head.append(t),()=>t.remove()});})();
