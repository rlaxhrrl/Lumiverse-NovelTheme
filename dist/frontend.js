// src/style.ts
var CSS = String.raw`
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
`;

// src/theme.ts
var I = (d, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
var ICON = {
  back: I('<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>'),
  plus: I('<path d="M12 5v14"/><path d="M5 12h14"/>'),
  regen: I('<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>'),
  star: I('<path d="M12 4v16"/><path d="M5.1 8l13.8 8"/><path d="M18.9 8L5.1 16"/>', ' stroke-width="2.2"'),
  sliders: I('<path d="M4 7h10"/><path d="M18 7h2"/><circle cx="16" cy="7" r="2"/><path d="M4 17h2"/><path d="M10 17h10"/><circle cx="8" cy="17" r="2"/>'),
  user: I('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
  swap: I('<path d="M7 7h12l-3-3"/><path d="M17 17H5l3 3"/>'),
  chevron: I('<path d="M6 9l6 6 6-6"/>'),
  cont: I('<path d="M9 10l-5 5 5 5"/><path d="M20 4v7a4 4 0 0 1-4 4H4"/>'),
  quote: I('<path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/>'),
  chat: I('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  compass: I('<circle cx="12" cy="12" r="10"/><path d="M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z"/>'),
  addon: I('<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>'),
  wrench: I('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.6 4.6 2.4 7.4 7 9.2v1.6c-4.6 1.8-6.4 4.6-7 9.2h-1c-.6-4.6-2.4-7.4-7-9.2v-1.6c4.6-1.8 6.4-4.6 7-9.2z"/></svg>',
  book: I('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7.5h6"/><path d="M9 11h6"/>'),
  bmark: I('<path d="M6 3h12v18l-6-4-6 4z"/><path d="M9 10l2 2 4-4"/>'),
  more: I('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
  clip: I('<path d="M21.4 11.1l-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/>'),
  mic: I('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0"/><path d="M12 19v3"/>'),
  gear: I('<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/>')
};
var FOLD_OVER = 200;
function el(tag, attrs = {}, html = "") {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs))
    e.setAttribute(k, v);
  if (html)
    e.innerHTML = html;
  return e;
}
function find(scope, label) {
  return scope.querySelector(`button[aria-label="${label}"], button[title="${label}"]`) ?? scope.querySelector(`button[aria-label^="${label}"], button[title^="${label}"]`);
}
function native(label) {
  const bar = document.querySelector('[class*="_actionBar_"]');
  return (bar && find(bar, label)) ?? find(document, label);
}
function labelOf(b) {
  return b?.getAttribute("aria-label") || b?.getAttribute("title") || "";
}
function prettyModel(id) {
  const m = /^gemini-(.+)$/i.exec(id.trim());
  if (!m)
    return id.trim();
  return m[1].split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}
var SHAPE = {
  gemini: '<path d="M12 2c.6 4.6 2.4 7.4 7 9.2v1.6c-4.6 1.8-6.4 4.6-7 9.2h-1c-.6-4.6-2.4-7.4-7-9.2v-1.6c4.6-1.8 6.4-4.6 7-9.2z"/>',
  claude: '<circle cx="12" cy="12" r="8"/>',
  gpt: '<path d="M12 3l9 9-9 9-9-9z"/>',
  deepseek: '<path d="M12 4l9 16H3z"/>',
  grok: '<rect x="4.5" y="4.5" width="15" height="15" rx="2"/>',
  other: '<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="3"/>'
};
var COMPANY = [
  [/gemini|gemma|google|vertex|argon/i, "gemini"],
  [/claude|anthropic|opus|sonnet|haiku/i, "claude"],
  [/gpt|openai|chatgpt|\bo[1-9]\b/i, "gpt"],
  [/deepseek/i, "deepseek"],
  [/grok|xai/i, "grok"]
];
var SHADES = {
  gemini: [[/argon/i, "#7b5cff"], [/flash.?lite|lite/i, "#2dd4bf"], [/flash/i, "#22b8e6"], [/pro/i, "#3b6cff"]],
  claude: [[/opus/i, "#d9622b"], [/sonnet/i, "#f59e0b"], [/haiku/i, "#f9b98a"]],
  gpt: [[/mini|nano/i, "#6ee7b7"], [/\bo[1-9]/i, "#047857"], [/gpt/i, "#10b981"]],
  deepseek: [[/r1|reason/i, "#1d4ed8"], [/chat|v3/i, "#60a5fa"]],
  grok: [[/mini/i, "#a3a3a3"], [/grok/i, "#e5e5e5"]],
  other: []
};
var FALLBACK = {
  gemini: ["#a78bfa", "#818cf8", "#60a5fa"],
  claude: ["#ea8a5a", "#fbbf24", "#c2410c"],
  gpt: ["#34d399", "#059669", "#a7f3d0"],
  deepseek: ["#3b82f6", "#93c5fd", "#1e40af"],
  grok: ["#d4d4d4", "#737373"],
  other: ["#f472b6", "#facc15", "#a3e635", "#38bdf8", "#c084fc"]
};
function modelBadge(id) {
  const company = COMPANY.find(([re]) => re.test(id))?.[1] ?? "other";
  let color = SHADES[company].find(([re]) => re.test(id))?.[1];
  if (!color) {
    let h = 0;
    for (const ch of id)
      h = h * 31 + ch.charCodeAt(0) >>> 0;
    const list = FALLBACK[company];
    color = list[h % list.length];
  }
  return { key: company + color, svg: `<svg viewBox="0 0 24 24" fill="currentColor" style="color:${color}">${SHAPE[company]}</svg>` };
}
function press(label) {
  const b = native(label);
  b?.click();
  return !!b;
}
function insertAtCursor(text) {
  const ta = document.querySelector('[class*="_inputRow_"] textarea');
  if (!ta)
    return;
  const start = ta.selectionStart ?? ta.value.length;
  const end = ta.selectionEnd ?? ta.value.length;
  const next = ta.value.slice(0, start) + text + ta.value.slice(end);
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
  setter.call(ta, next);
  ta.dispatchEvent(new Event("input", { bubbles: true }));
  ta.focus();
  const pos = start + text.length;
  requestAnimationFrame(() => ta.setSelectionRange(pos, pos));
}
var menuEl = null;
function closeMenu() {
  menuEl?.remove();
  menuEl = null;
}
function openMenu(anchor, items, below = false) {
  if (menuEl) {
    closeMenu();
    return;
  }
  const m = el("div", { class: "nt-menu", role: "menu" });
  for (const [label, icon, run] of items) {
    const b = el("button", { type: "button", role: "menuitem" }, `${icon}<span></span>`);
    b.querySelector("span").textContent = label;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      closeMenu();
      setTimeout(run, 0);
    });
    m.append(b);
  }
  document.body.append(m);
  const r = anchor.getBoundingClientRect();
  const h = m.offsetHeight;
  const w = m.offsetWidth;
  const left = below ? r.right - w : r.left;
  m.style.left = `${Math.max(8, Math.min(left, innerWidth - w - 8))}px`;
  const top = below && r.bottom + h + 8 < innerHeight ? r.bottom + 6 : r.top - h - 8;
  m.style.top = `${Math.max(8, top)}px`;
  menuEl = m;
  setTimeout(() => document.addEventListener("click", closeMenu, { once: true }), 0);
}
var MSG_EXTRA = [
  [/^Hide/, "AI에게서 숨기기", I('<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7"/><path d="M6.6 6.6A13 13 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="M2 2l20 20"/>')],
  [/^Unhide/, "숨김 해제", I('<path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8-10-8-10-8z"/><circle cx="12" cy="12" r="3"/>')],
  [/^Protect context/, "앵커 걸기 (맥락 보호)", I('<circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>')],
  [/^(Unprotect|Remove anchor|Stop protecting)/, "앵커 해제", I('<circle cx="12" cy="5" r="3"/><path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>')],
  [/^Prompt Breakdown/, "프롬프트 통계", I('<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>')]
];
function extraButtons(pill) {
  const out = [];
  pill.querySelectorAll("button:not(.nt-msg-more)").forEach((b) => {
    const lab = labelOf(b);
    const hit = MSG_EXTRA.find(([re]) => re.test(lab));
    if (hit)
      out.push([b, hit[1], hit[2]]);
  });
  return out;
}
function ensureMessageTools() {
  document.querySelectorAll('[data-component="BubbleMessage"] [class*="_actionsPill_"]').forEach((pill) => {
    const extras = extraButtons(pill);
    pill.querySelectorAll("button:not(.nt-msg-more)").forEach((b) => {
      b.classList.toggle("nt-msg-hidden", extras.some(([x]) => x === b));
    });
    let more = pill.querySelector(".nt-msg-more");
    if (!extras.length) {
      more?.remove();
      return;
    }
    if (!more) {
      more = el("button", { type: "button", class: "nt-msg-more", "aria-label": "메시지 메뉴 더보기", title: "더보기" }, ICON.more);
      more.addEventListener("click", (e) => {
        e.stopPropagation();
        const items = extraButtons(pill).map(([b, label, icon]) => [label, icon, () => b.click()]);
        openMenu(more, items, true);
      });
    }
    const del = Array.from(pill.querySelectorAll("button")).find((b) => /^Delete/.test(labelOf(b)));
    if (del && more.nextElementSibling !== del)
      pill.insertBefore(more, del);
    else if (!del && more.parentElement !== pill)
      pill.append(more);
  });
}
function ensureRegen() {
  const msgs = document.querySelectorAll('[data-component="BubbleMessage"][data-part="character"]');
  const last = msgs[msgs.length - 1];
  document.querySelectorAll(".nt-regen").forEach((b) => {
    if (!last || !last.contains(b))
      b.remove();
  });
  if (!last || last.querySelector(".nt-regen"))
    return;
  const controls = last.querySelector('[data-component="SwipeControls"]');
  const pill = last.querySelector('[class*="_actionsPill_"]');
  const btn = el("button", { type: "button", class: "nt-regen", "aria-label": "다시 생성", title: "다시 생성" }, `${ICON.regen}<span>다시 생성</span>`);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    press("Regenerate");
  });
  if (controls?.parentElement) {
    controls.before(btn);
  } else if (pill) {
    btn.classList.add("nt-regen-inpill");
    pill.prepend(btn);
  }
}
function openPlusMenu(anchor) {
  const items = [
    ["이어쓰기 (마지막 답변에 덧붙이기)", ICON.cont, () => press("Continue")],
    ["대사 대신 쓰기", ICON.chat, () => press("Impersonate")],
    ["빠른 답장", ICON.quote, () => press("Quick replies")],
    ["가이드 생성", ICON.compass, () => press("Guided generations")],
    ["페르소나 애드온", ICON.addon, () => press("Persona add-ons")],
    ["파일 첨부", ICON.clip, () => press("Attach file")],
    ["음성 입력", ICON.mic, () => press("Start speech-to-text")],
    ["도구", ICON.wrench, () => press("Tools")],
    ["더보기", ICON.more, () => press("Extras")],
    ["버튼 설정", ICON.gear, () => press("Customize composer")]
  ];
  openMenu(anchor, items);
}
var PLACEHOLDER = "대사를 입력하세요. 예) 반가워!";
function ensureComposer() {
  const row = document.querySelector('[class*="_inputRow_"]');
  const box = row?.parentElement;
  if (!row || !box)
    return;
  let bar = box.querySelector(":scope > .nt-row");
  if (!bar) {
    bar = el("div", { class: "nt-row" });
    const plus = el("button", { type: "button", class: "nt-sq nt-plus", "aria-label": "더보기 메뉴" }, ICON.plus);
    plus.addEventListener("click", (e) => {
      e.stopPropagation();
      openPlusMenu(plus);
    });
    const model = el("button", { type: "button", class: "nt-sq nt-model", "aria-label": "모델 바꾸기" }, `<span class="nt-spark">${ICON.spark}</span>${ICON.chevron}`);
    model.addEventListener("click", () => press("Connection"));
    const persona = el("button", { type: "button", class: "nt-sq nt-persona", "aria-label": "페르소나 바꾸기", title: "페르소나" }, ICON.book);
    persona.addEventListener("click", () => press("Switch persona"));
    const opts = el("button", { type: "button", class: "nt-sq nt-opts", "aria-label": "프리셋 옵션", title: "프리셋 옵션" }, ICON.bmark);
    opts.addEventListener("click", () => press("Prompt Variables"));
    const star = el("button", { type: "button", class: "nt-star", "aria-label": "별표 넣기" }, ICON.star);
    star.addEventListener("mousedown", (e) => e.preventDefault());
    star.addEventListener("click", () => insertAtCursor("*"));
    bar.append(plus, model, persona, opts, el("span", { class: "nt-spacer" }), star);
    row.after(bar);
  }
  const ta = row.querySelector("textarea");
  if (ta && ta.placeholder !== PLACEHOLDER)
    ta.placeholder = PLACEHOLDER;
  const conn = labelOf(native("Connection"));
  const modelId = conn.replace(/^Connection:\s*/i, "").trim();
  const name = prettyModel(modelId) || "모델";
  const spark = bar.querySelector(".nt-model .nt-spark");
  if (spark) {
    const badge = modelBadge(modelId);
    if (spark.dataset.key !== badge.key) {
      spark.dataset.key = badge.key;
      spark.innerHTML = badge.svg;
    }
  }
  const mb = bar.querySelector(".nt-model");
  if (mb && mb.title !== name)
    mb.title = name;
  const opts = bar.querySelector(".nt-opts");
  if (opts)
    opts.style.display = native("Prompt Variables") ? "" : "none";
}
function ensureTopBar() {
  const tb = document.querySelector('[class*="_chatToolbar_"]');
  if (!tb)
    return;
  if (getComputedStyle(tb).position === "static")
    tb.style.position = "relative";
  if (!tb.querySelector(".nt-back")) {
    const back = el("button", { type: "button", class: "nt-back", "aria-label": "홈으로" }, ICON.back);
    back.addEventListener("click", () => press("Back to home"));
    tb.append(back, el("div", { class: "nt-title" }));
  }
  const names = document.querySelectorAll('[data-part="character"] [class*="_nameChar_"]');
  const title = names.length ? (names[names.length - 1].textContent ?? "").trim() : "";
  const t = tb.querySelector(".nt-title");
  if (t && t.textContent !== title)
    t.textContent = title;
}
function ensureFolds() {
  const islands = document.querySelectorAll('[data-component="BubbleMessage"] [class*="_htmlIsland_"]:not([data-nt-checked])');
  islands.forEach((node) => {
    const isl = node;
    const h = isl.scrollHeight;
    if (h < 10)
      return;
    isl.setAttribute("data-nt-checked", "1");
    if (h <= FOLD_OVER)
      return;
    if (isl.querySelector("button, input, select, textarea"))
      return;
    isl.classList.add("nt-fold");
    const btn = el("button", { type: "button", class: "nt-fold-btn", "aria-expanded": "false" }, `<span>펼치기</span>${ICON.chevron}`);
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      isl.classList.toggle("nt-fold", !open);
      btn.querySelector("span").textContent = open ? "접기" : "펼치기";
    });
    isl.after(btn);
  });
}
function install(addStyle) {
  const removeStyle = addStyle(CSS);
  let queued = false;
  const tick = () => {
    queued = false;
    try {
      ensureComposer();
      ensureTopBar();
      ensureMessageTools();
      ensureRegen();
      ensureFolds();
    } catch (e) {
      console.warn("[novel-theme]", e);
    }
  };
  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(tick);
    }
  };
  const mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-label", "title"] });
  schedule();
  const iv = setInterval(schedule, 2000);
  return () => {
    mo.disconnect();
    clearInterval(iv);
    removeStyle();
    closeMenu();
    document.querySelectorAll(".nt-row,.nt-plus,.nt-back,.nt-title,.nt-fold-btn,.nt-msg-more,.nt-regen").forEach((n) => n.remove());
    document.querySelectorAll(".nt-msg-hidden").forEach((n) => n.classList.remove("nt-msg-hidden"));
    document.querySelectorAll(".nt-fold").forEach((n) => n.classList.remove("nt-fold"));
    document.querySelectorAll("[data-nt-checked]").forEach((n) => n.removeAttribute("data-nt-checked"));
  };
}

// src/frontend.ts
function setup(ctx) {
  const remove = install((css) => ctx.dom.addStyle(css));
  return () => remove();
}
export {
  setup
};
