import{o as e}from"./routes-CEFIIzSY.js";var t=[`week`,`cash`,`energy`,`stress`,`time`],n={bgTop:`#2a4670`,bgBottom:`#1b3358`,edge:`#0f2140`,frame:`#5d82b6`,separator:`#4a6c9c`,text:`#ffffff`,overdraft:`#ffa3a3`,track:`#0e1f3a`,energyHi:`#ffe066`,energyLo:`#f0b429`,stressHi:`#ff6b6b`,stressLo:`#d63031`},r={week:`שבוע`,cash:`מזומן:`,overdraft:`(אוברדרפט!)`,energy:`אנרגיה`,stress:`לחץ`,time:`זמן נותר:`,bar:`סרגל מצב`},i=t=>e(`hud.${t}`,r[t]);function a(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):0}function o(e){let t=Math.round(Number.isFinite(e)?e:0);return`${t<0?`-`:``}₪${Math.abs(t).toLocaleString(`en-US`)}`}function s(e){let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function c(e,t=10){let n=a(e);return n===0?0:Math.min(t,Math.max(1,Math.round(n/100*t)))}function l(e){let t=a(e);return t<40?`calm`:t<70?`tense`:`angry`}var u=e=>Math.round(e)<0;function d(e){let n=a(e.energy),r=a(e.stress),d={week:{id:`week`,label:i(`week`),value:String(Math.max(1,Math.floor(e.week||1)))},cash:{id:`cash`,label:i(`cash`),value:o(e.cash),overdraft:u(e.cash)},energy:{id:`energy`,label:i(`energy`),value:String(n),percent:n,filled:c(n)},stress:{id:`stress`,label:i(`stress`),value:String(r),percent:r,filled:c(r),mood:l(r)},time:{id:`time`,label:i(`time`),value:s(e.timeLeftMinutes)}};return t.map(e=>d[e])}function f(e){return typeof e.getHudProps==`function`&&typeof e.subscribe==`function`}var p=`#10213b`,m=e=>`<svg viewBox="0 0 24 24" width="100%" height="100%" focusable="false" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${e}</svg>`,h=m(`<rect x="3" y="4.5" width="18" height="16.5" rx="2" fill="#f4f6fb" stroke="${p}" stroke-width="1.6"/><path d="M3 6.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V9H3z" fill="#e5484d" stroke="${p}" stroke-width="1.6"/><path d="M8 2.8v3.6M16 2.8v3.6" stroke="${p}" stroke-width="1.8"/><g fill="#8a99b3"><rect x="6" y="11.5" width="2.6" height="2.2"/><rect x="10.7" y="11.5" width="2.6" height="2.2"/><rect x="15.4" y="11.5" width="2.6" height="2.2"/><rect x="6" y="15.8" width="2.6" height="2.2"/><rect x="10.7" y="15.8" width="2.6" height="2.2"/></g>`),g=m(`<rect x="2" y="9" width="17" height="10" rx="1.2" fill="#3f9d4a" stroke="${p}" stroke-width="1.5" transform="rotate(-12 10 14)"/><rect x="5" y="8" width="17" height="10" rx="1.2" fill="#5cc164" stroke="${p}" stroke-width="1.5"/><circle cx="13.5" cy="13" r="2.6" fill="#9be39f" stroke="${p}" stroke-width="1.2"/><path d="M7 10h2M18 16h2" stroke="#2c7a35" stroke-width="1.4"/>`),_=m(`<circle cx="12" cy="12" r="9.5" fill="#f4f6fb" stroke="${p}" stroke-width="1.8"/><circle cx="12" cy="12" r="7.4" fill="none" stroke="#c4cfdf" stroke-width="1"/><path d="M12 6.5V12l3.6 2.2" fill="none" stroke="${p}" stroke-width="1.8"/><circle cx="12" cy="12" r="1.1" fill="${p}"/>`);function v(e){let t=13*a(e)/100,n=e<=25?`#f0b429`:`#5cc164`;return m(`<rect x="9" y="1.8" width="6" height="2.6" rx="0.8" fill="#c4cfdf" stroke="${p}" stroke-width="1.3"/><rect x="5.5" y="4" width="13" height="18" rx="2.2" fill="#24344f" stroke="${p}" stroke-width="1.6"/><rect x="7.5" y="${(20-t).toFixed(2)}" width="9" height="${t.toFixed(2)}" rx="1" fill="${n}"/><path d="M13 7.5l-3.2 5.6h2.6l-1.4 5 4-6.3h-2.7z" fill="#ffe066" stroke="${p}" stroke-width="0.9"/>`)}function y(e){return m(`<circle cx="12" cy="13" r="8.8" fill="${{calm:`#ffd166`,tense:`#ffa94d`,angry:`#ef4b4b`}[e]}" stroke="${p}" stroke-width="1.7"/>${e===`angry`?`<path d="M7 9.2l3.2 1.6M17 9.2l-3.2 1.6" stroke="${p}" stroke-width="1.6"/><circle cx="9" cy="12" r="1.1" fill="${p}"/><circle cx="15" cy="12" r="1.1" fill="${p}"/>`:`<circle cx="9" cy="11" r="1.2" fill="${p}"/><circle cx="15" cy="11" r="1.2" fill="${p}"/>`}${{calm:`<path d="M8.5 15.2q3.5 3 7 0" fill="none" stroke="${p}" stroke-width="1.6"/>`,tense:`<path d="M8.5 16.4h7" stroke="${p}" stroke-width="1.6"/>`,angry:`<path d="M8.3 17.6q3.7-3.2 7.4 0" fill="none" stroke="${p}" stroke-width="1.6"/>`}[e]}${e===`angry`?`<path d="M3.2 4.5l2 2.2M20.8 4.5l-2 2.2M12 1.2v2.4" stroke="#ff6b6b" stroke-width="1.6"/>`:``}`)}var b=`ph-hud-styles`,x=n,S=`
.ph-hud {
  --ph-hud-bg-top: var(--hud-bg-top, ${x.bgTop});
  --ph-hud-bg-bottom: var(--hud-bg-bottom, ${x.bgBottom});
  --ph-hud-edge: var(--hud-edge, ${x.edge});
  --ph-hud-frame: var(--hud-frame, ${x.frame});
  --ph-hud-sep: var(--hud-separator, ${x.separator});
  --ph-hud-text: var(--hud-text, ${x.text});
  --ph-hud-overdraft: var(--hud-overdraft, ${x.overdraft});
  --ph-hud-track: var(--hud-track, ${x.track});
  --ph-hud-font: var(--font-ui, var(--font, 'Rubik', 'Heebo', 'Segoe UI', Arial, sans-serif));
  --ph-hud-icon: 26px;
  --ph-hud-bar-w: 68px;
  direction: rtl;
  align-self: stretch;
  flex: 0 0 auto;
  margin: -10px -10px 0;
  min-height: 46px;
  padding: 4px 6px;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(var(--ph-hud-bg-top), var(--ph-hud-bg-bottom));
  border-bottom: 3px solid var(--ph-hud-edge);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 0 -2px 0 var(--ph-hud-frame), 0 3px 8px rgba(0, 0, 0, 0.35);
  color: var(--ph-hud-text);
  font-family: var(--ph-hud-font);
  font-size: 16px;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  user-select: none;
}
.ph-hud-item {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  padding: 0 8px;
  border-inline-start: 2px solid var(--ph-hud-sep);
}
.ph-hud-item--week { border-inline-start: 0; }
.ph-hud-icon { display: inline-block; flex: 0 0 auto; width: var(--ph-hud-icon); height: var(--ph-hud-icon); filter: drop-shadow(0 1px 0 rgba(0, 0, 0, 0.35)); }
.ph-hud-icon svg { display: block; }
.ph-hud-label, .ph-hud-num, .ph-hud-overdraft { font-weight: 700; text-shadow: 0 1px 0 rgba(0, 0, 0, 0.45); }
.ph-hud-num { font-size: 1.08em; direction: ltr; unicode-bidi: isolate; }
/* Number runs are LTR-isolated so "-₪2,450" keeps its order inside the RTL bar; the inner text inherits RTL
   (unicode-bidi: normal, so it opens no embedding of its own). */
.ph-hud-num-text { direction: rtl; unicode-bidi: normal; }
.ph-hud-pct .ph-hud-num-text::after { content: '%'; }
.ph-hud-item--cash.is-overdraft .ph-hud-num, .ph-hud-overdraft { color: var(--ph-hud-overdraft); }
.ph-hud-overdraft[hidden] { display: none; }
.ph-hud-bar {
  direction: ltr;
  display: flex;
  gap: 2px;
  flex: 0 1 var(--ph-hud-bar-w);
  width: var(--ph-hud-bar-w);
  min-width: 36px;
  height: 16px;
  padding: 2px;
  background: var(--ph-hud-track);
  border: 2px solid var(--ph-hud-frame);
  border-radius: 5px;
  box-shadow: inset 0 2px 2px rgba(0, 0, 0, 0.5);
}
.ph-hud-seg { flex: 1 1 0; border-radius: 2px; background: rgba(255, 255, 255, 0.07); }
.ph-hud-item--energy .ph-hud-seg.is-on { background: linear-gradient(var(--hud-energy-hi, ${x.energyHi}), var(--hud-energy-lo, ${x.energyLo})); }
.ph-hud-item--stress .ph-hud-seg.is-on { background: linear-gradient(var(--hud-stress-hi, ${x.stressHi}), var(--hud-stress-lo, ${x.stressLo})); }
.ph-hud-break { display: none; }

@media (orientation: portrait), (max-width: 600px) {
  .ph-hud {
    --ph-hud-icon: 19px;
    --ph-hud-bar-w: 100px;
    flex-wrap: wrap;
    row-gap: 3px;
    min-height: 0;
    padding: 3px 2px 4px;
    font-size: 13px;
  }
  .ph-hud-item { gap: 4px; padding: 0 6px; }
  .ph-hud-item--week { order: 1; }
  .ph-hud-item--cash { order: 2; }
  .ph-hud-item--time { order: 3; }
  .ph-hud-break { display: block; order: 4; flex: 0 0 100%; height: 0; }
  .ph-hud-item--energy { order: 5; border-inline-start: 0; }
  .ph-hud-item--stress { order: 6; }
  .ph-hud-item--energy, .ph-hud-item--stress { flex: 1 1 0; }
  .ph-hud-item--energy .ph-hud-bar, .ph-hud-item--stress .ph-hud-bar { flex: 1 1 auto; height: 14px; }
}
`;function C(e=document){if(e.getElementById(b))return;let t=e.createElement(`style`);t.id=b,t.textContent=S,e.head.append(t)}function w(e,t){let n=document.createElement(`span`);return n.className=e,t!==void 0&&(n.textContent=t),n}function T(e=``){let t=w(`ph-hud-num ${e}`.trim()),n=w(`ph-hud-num-text`);return t.append(n),{wrap:t,text:n}}function E(e,n=document){C(n);let r=n.createElement(`header`);r.className=`ph-hud`,r.dir=`rtl`,r.setAttribute(`role`,`status`),r.setAttribute(`aria-label`,i(`bar`));let a={},o={},s={},c={},l={},u=null;for(let e of t){let t=n.createElement(`div`);t.className=`ph-hud-item ph-hud-item--${e}`,t.dataset.hudItem=e;let d=w(`ph-hud-icon`);if(d.setAttribute(`aria-hidden`,`true`),e===`week`&&(d.innerHTML=h),e===`cash`&&(d.innerHTML=g),e===`time`&&(d.innerHTML=_),o[e]=d,t.append(d,w(`ph-hud-label`,i(e))),e===`energy`||e===`stress`){let n=w(`ph-hud-bar`);n.setAttribute(`role`,`meter`),n.setAttribute(`aria-valuemin`,`0`),n.setAttribute(`aria-valuemax`,`100`),n.setAttribute(`aria-label`,i(e)),c[e]=Array.from({length:10},()=>n.appendChild(w(`ph-hud-seg`))),l[e]=n;let{wrap:r,text:a}=T(`ph-hud-pct`);s[e]=a,t.append(n,r)}else{let{wrap:n,text:r}=T();s[e]=r,t.append(n),e===`cash`&&(u=w(`ph-hud-overdraft`,i(`overdraft`)),u.hidden=!0,t.append(u))}if(a[e]=t,r.append(t),e===`stress`){let e=w(`ph-hud-break`);e.setAttribute(`aria-hidden`,`true`),r.append(e)}}let p=null,m=-1,b=e=>{for(let t of d(e))s[t.id].textContent=t.value,t.percent!==void 0&&(l[t.id].setAttribute(`aria-valuenow`,String(t.percent)),l[t.id].setAttribute(`aria-valuetext`,`${t.percent}%`),c[t.id].forEach((e,n)=>e.classList.toggle(`is-on`,n<(t.filled??0)))),t.id===`cash`&&(a.cash.classList.toggle(`is-overdraft`,!!t.overdraft),u&&(u.hidden=!t.overdraft)),t.id===`energy`&&t.percent!==m&&(m=t.percent??0,o.energy.innerHTML=v(m)),t.id===`stress`&&t.mood&&t.mood!==p&&(p=t.mood,o.stress.innerHTML=y(t.mood),a.stress.dataset.mood=t.mood)},x=null;return f(e)?(b(e.getHudProps()),x=e.subscribe(()=>b(e.getHudProps()))):b(e),{el:r,update:b,destroy(){x?.(),r.remove()}}}function D(e,t){let n=E(t,e.ownerDocument);return e.prepend(n.el),n}export{D as t};