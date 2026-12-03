(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const P="modulepreload",R=function(o,e){return new URL(o,e).href},q={},H=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){const c=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),l=i?.nonce||i?.getAttribute("nonce");s=Promise.allSettled(t.map(n=>{if(n=R(n,a),n in q)return;q[n]=!0;const p=n.endsWith(".css"),d=p?'[rel="stylesheet"]':"";if(!!a)for(let w=c.length-1;w>=0;w--){const y=c[w];if(y.href===n&&(!p||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${n}"]${d}`))return;const x=document.createElement("link");if(x.rel=p?"stylesheet":P,p||(x.as="script"),x.crossOrigin="",x.href=n,l&&x.setAttribute("nonce",l),document.head.appendChild(x),p)return new Promise((w,y)=>{x.addEventListener("load",w),x.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${n}`)))})}))}function r(c){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=c,window.dispatchEvent(i),!i.defaultPrevented)throw c}return s.then(c=>{for(const i of c||[])i.status==="rejected"&&r(i.reason);return e().catch(r)})};async function N(){const o=await H(()=>import("./i18n-BGl0vmi9.js"),[],import.meta.url);try{const e=await fetch("./prompts.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);return{...await e.json(),labels:o.LABELS,taxonomy:o.TAXONOMY}}catch{return{prompts:[],sources:{},labels:o.LABELS,taxonomy:o.TAXONOMY}}}function B(o,e){const t=e?.prompt??o.prompt,a={...o.slots??{},...e?.slots??{}};return t.replace(/\{(\w+)\}/g,(s,r)=>a[r]??`{${r}}`)}function _(o,e){let t=o.prompts.slice();if(e.start)return t=t.filter(a=>typeof a.startN=="number"),t.sort((a,s)=>(a.startN??0)-(s.startN??0)),t;if(e.q&&e.q.trim()){const a=e.q.trim().toLowerCase();t=t.filter(s=>s.title.toLowerCase().includes(a)||s.prompt.toLowerCase().includes(a)||s.teaches.toLowerCase().includes(a))}if(e.sel){const a=e.sel,s={understand:"Understand",plan:"Plan",prototype:"Prototype",build:"Implement",test:"Test",refactor:"Refactor",review:"Review",steer:"Steer",debug:"Debug",git:"Git",release:"Release",data:"Data",automate:"Automate"};t=t.filter(r=>a in s?r.cat===s[a]:r.roles.includes(a))}return t.sort((a,s)=>{const r=a.sdlc==="operate"?0:1,c=s.sdlc==="operate"?0:1;return r-c||a.roles.length-s.roles.length}),t}function j(o){const e=new Map;for(const t of o){const a=`${t.sdlc}|${t.cat}`;e.has(a)||e.set(a,{sdlc:t.sdlc,cat:t.cat,items:[]}),e.get(a).items.push(t)}return Array.from(e.values())}const S=new Set;let L={theme:"system",q:"",sel:null,start:!0,overrides:{},prefersReducedMotion:!1,activeSection:"prompts",sidebarOpen:!1};function m(){return L}function h(o){L={...L,...o},S.forEach(e=>e())}function f(o){return S.add(o),()=>{S.delete(o)}}if(typeof globalThis.localStorage>"u"){class o{store=new Map;get length(){return this.store.size}key(t){return Array.from(this.store.keys())[t]??null}getItem(t){return this.store.get(t)??null}setItem(t,a){this.store.set(t,String(a))}removeItem(t){this.store.delete(t)}clear(){this.store.clear()}}globalThis.Storage=o,globalThis.localStorage=new o}const v="ccpw:zh:v1",T=o=>`${v}:overrides:${o}`,A=`${v}:prefs:theme`,C=new Map;function z(o){try{return localStorage.getItem(o)}catch{return null}}function I(o,e){try{localStorage.setItem(o,e)}catch{}}function O(o){try{localStorage.removeItem(o)}catch{}}function D(){const o={};try{for(let e=0;e<localStorage.length;e++){const t=localStorage.key(e);if(t&&t.startsWith(`${v}:overrides:`)){const a=z(t);if(!a)continue;try{const s=JSON.parse(a),r=t.slice(`${v}:overrides:`.length);o[r]=s}catch{}}}}catch{}for(const[e,t]of C)o[e]=t;return o}function G(o,e){C.set(o,e),I(T(o),JSON.stringify(e))}function U(o){C.delete(o),O(T(o))}function W(){C.clear();try{const o=[];for(let e=0;e<localStorage.length;e++){const t=localStorage.key(e);t&&t.startsWith(`${v}:overrides:`)&&o.push(t)}o.forEach(e=>O(e))}catch{}}function X(){const o=z(A);return o==="light"||o==="dark"||o==="system"?o:"system"}function Y(o){I(A,o)}function F(){const o=X();if(h({theme:o}),E(),f(()=>{Y(m().theme),E()}),typeof window<"u"&&window.matchMedia){const e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{m().theme==="system"&&E()};e.addEventListener("change",t)}}function E(){if(typeof document>"u")return;const{theme:o}=m();let e;o==="system"?e=window.matchMedia?.("(prefers-color-scheme: dark)").matches??!1?"dark":"light":e=o,document.documentElement.dataset.theme=e}function K(){if(typeof window>"u"||!window.matchMedia)return;const o=window.matchMedia("(prefers-reduced-motion: reduce)");h({prefersReducedMotion:o.matches}),o.addEventListener("change",e=>{h({prefersReducedMotion:e.matches})})}class V extends HTMLElement{unsub;input;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: block; }
        .wrap {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 16px; border: 1px solid var(--ccpw-border);
          border-radius: 12px; background: var(--ccpw-surface);
          transition: border-color 200ms;
        }
        .wrap:hover { border-color: var(--ccpw-accent); background: var(--ccpw-accent-bg); }
        .wrap:focus-within { border-color: var(--ccpw-accent); box-shadow: 0 0 0 3px var(--ccpw-accent-bg); }
        input { flex: 1; border: none; outline: none; background: transparent; color: var(--ccpw-text); font-size: 16px; }
        svg { flex-shrink: 0; color: var(--ccpw-text-4); }
      </style>
      <label class="wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="search" placeholder="搜索提示词…" aria-label="搜索提示词" />
      </label>
    `,this.input=e.querySelector("input"),this.input.value=m().q,this.input.addEventListener("input",t=>{const a=t.target.value,{sel:s,start:r}=m();h({q:a,start:a?!1:r,sel:a?null:s})}),this.unsub=f(()=>{this.input&&this.input.value!==m().q&&(this.input.value=m().q)})}disconnectedCallback(){this.unsub?.()}}customElements.define("ccpw-search",V);const J=["understand","plan","prototype","build","test","refactor","review","steer","debug","git","release","data","automate","pm","design","docs","marketing","security","ops"];class Q extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: block; }
        .bar { display: flex; flex-wrap: wrap; row-gap: 12px; column-gap: 8px; align-items: center; }
        button {
          padding: 6px 12px; border: 1px solid var(--ccpw-border);
          border-radius: 999px; background: var(--ccpw-bg);
          color: var(--ccpw-text-2); font-size: 14px;
          transition: all 200ms;
        }
        button:hover { background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent); }
        button.on { background: var(--ccpw-accent); border-color: var(--ccpw-accent); color: #0a0e14; font-weight: 500; }
        button.on:hover { filter: brightness(1.08); }
        button.start { color: var(--ccpw-accent); }
        button.start.on { color: #0a0e14; }
        .sep { width: 1px; height: 22px; background: var(--ccpw-border); margin: 0 4px; }
        .clear { color: var(--ccpw-text-4); font-size: 13px; }
      </style>
      <div class="bar" part="bar"></div>
    `,this.render(),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot.querySelector(".bar"),t=m(),a=window.__ccpwCatalog,s=i=>a?.taxonomy.tagLabels[i]??i,r=document.createElement("button");r.className=`start${t.start?" on":""}`,r.textContent="★ 新手入门",r.addEventListener("click",()=>h({start:!t.start,sel:null,q:""})),e.replaceChildren(r);const c=document.createElement("span");c.className="sep",e.appendChild(c);for(const i of J){const l=document.createElement("button");l.className=t.sel===i?"on":"",l.textContent=s(i),l.addEventListener("click",()=>h({sel:t.sel===i?null:i,start:!1})),e.appendChild(l)}if(t.start||t.sel||t.q){const i=document.createElement("button");i.className="clear",i.textContent="清除",i.addEventListener("click",()=>h({start:!0,sel:null,q:""})),e.appendChild(i)}}}customElements.define("ccpw-tag-bar",Q);class Z extends HTMLElement{prompt;open=!1;unsub;copied=!1;copyTimer;static get observedAttributes(){return["prompt"]}set promptData(e){this.prompt=e,this.render()}get promptData(){return this.prompt}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.prompt&&this.render(),document.addEventListener("ccpw:overrides-reset",this.handleOverridesReset)}attributeChangedCallback(){}disconnectedCallback(){this.unsub?.(),this.copyTimer&&clearTimeout(this.copyTimer),document.removeEventListener("ccpw:overrides-reset",this.handleOverridesReset)}handleOverridesReset=()=>this.render();toggle(){this.open=!this.open,this.render()}async copy(e){try{await navigator.clipboard.writeText(e)}catch{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select(),document.execCommand("copy"),document.body.removeChild(t)}this.copied=!0,this.render(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1,this.render()},1600)}onSlotChange(e,t){const a=m().overrides[this.prompt.id]??{},s={...a.slots??this.prompt.slots??{},[e]:t},r={...a,slots:s};G(this.prompt.id,r),h({overrides:{...m().overrides,[this.prompt.id]:r}})}restore(){U(this.prompt.id);const e={...m().overrides};delete e[this.prompt.id],h({overrides:e}),document.dispatchEvent(new CustomEvent("ccpw:overrides-reset"))}render(){if(!this.prompt)return;const e=m(),t=window.__ccpwCatalog,a=e.overrides[this.prompt.id],s={...this.prompt.slots??{},...a?.slots??{}},r=t?.taxonomy.sourceLabels[this.prompt.src]??this.prompt.src,c=this.shadowRoot;c.innerHTML=`
      <style>
        :host { display: block; min-width: 0; }
        .card {
          border: 1px solid var(--ccpw-border-subtle);
          border-radius: 12px;
          background: var(--ccpw-bg); overflow: hidden;
          padding: 18px 22px; transition: border-color 200ms;
          font-family: var(--ccpw-font-sans);
          min-width: 0; overflow-wrap: break-word; word-break: break-word;
        }
        .card.open { border-color: var(--ccpw-border); background: var(--ccpw-surface); }
        .head {
          display: flex; align-items: baseline; gap: 12px;
          padding: 6px 8px; margin: -6px -8px;
          border-radius: 8px; transition: background-color 150ms;
        }
        .head:hover { background: var(--ccpw-accent-bg); }
        .title { flex: 1; font-size: 17.5px; font-weight: 500; color: var(--ccpw-text); cursor: pointer; transition: color 150ms; }
        .head:hover .title { color: var(--ccpw-accent); }
        .chip { font-size: 11px; padding: 3px 9px; border-radius: 999px; background: var(--ccpw-accent-bg); color: var(--ccpw-accent); font-family: var(--ccpw-mono); }
        .preview { display: block; font-family: var(--ccpw-mono); font-size: 13.5px; color: var(--ccpw-text-3); margin-top: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .body { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--ccpw-border-subtle); }
        .label { font-size: 11.5px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ccpw-text-4); margin: 12px 0 8px; font-family: var(--ccpw-mono); }
        .prompt-box { display: flex; align-items: center; gap: 10px; padding: 14px 16px; background: #0a0e14; color: #f0eee6; border-radius: 8px; font-family: var(--ccpw-mono); font-size: 15px; flex-wrap: wrap; min-width: 0; }
        .prompt-box > span { min-width: 0; }
        .caret { color: var(--ccpw-accent); flex-shrink: 0; }
        .slot { background: rgba(132,204,22,0.15); color: #f0eee6; border: none; border-bottom: 1.5px dashed var(--ccpw-accent); border-radius: 4px 4px 0 0; padding: 2px 6px; margin: 0 1px; outline: none; min-width: 8ch; max-width: 100%; font-family: inherit; transition: background-color 150ms; }
        .slot:hover { background: rgba(132,204,22,0.24); }
        .copy { font-size: 12.5px; padding: 6px 12px; border-radius: 6px; background: var(--ccpw-accent); color: #0a0e14; border: none; font-weight: 500; transition: filter 150ms; }
        .copy:hover { filter: brightness(1.08); }
        .reset { font-size: 12.5px; padding: 6px 12px; border-radius: 6px; background: none; border: 1px solid rgba(240,238,230,0.25); color: #f0eee6; font-weight: 500; margin-left: auto; transition: background-color 150ms, border-color 150ms; }
        .reset:hover { background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent); }
        .teaches { font-size: 15.5px; color: var(--ccpw-text-2); line-height: 1.6; margin-top: 4px; }
        .next { display: flex; align-items: baseline; gap: 10px; margin: 14px 0 0; padding: 10px 12px; background: var(--ccpw-accent-bg); border-radius: 8px; font-size: 14.5px; }
        .next-label { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ccpw-accent); font-weight: 600; flex-shrink: 0; font-family: var(--ccpw-mono); }
        .src { font-size: 13px; color: var(--ccpw-text-4); margin-top: 12px; }
      </style>
      <div class="card ${this.open?"open":""} ccpw-card">
        <button type="button" class="head" style="all:unset; display:flex; align-items:baseline; gap:12px; cursor:pointer; width:100%;">
          <span class="title">${b(this.prompt.title)}</span>
          ${this.prompt.startN?`<span class="chip">新手入门 · ${this.prompt.startN}</span>`:""}
        </button>
        <code class="preview">${b(this.previewPrompt())}</code>
        ${this.open?`
          <div class="body">
            <div class="label">${this.prompt.slots?"填写并复制":"复制这条提示词"}</div>
            <div class="prompt-box">
              <span class="caret">❯</span>
              ${this.renderPromptBody(s)}
              <button type="button" class="reset">重置</button>
              <button type="button" class="copy">${this.copied?"已复制":"复制"}</button>
            </div>
            <div class="label">为什么有效</div>
            <div class="teaches">${b(this.prompt.teaches)}</div>
            ${this.prompt.next?`
              <div class="next">
                <span class="next-label">巩固记忆</span>
                <span>${b(this.prompt.next)}</span>
              </div>
            `:""}
            <div class="src">来源:${b(r)}</div>
          </div>
        `:""}
      </div>
    `,c.querySelector(".head")?.addEventListener("click",()=>this.toggle()),c.querySelector(".copy")?.addEventListener("click",()=>this.copy(this.previewPrompt())),c.querySelectorAll(".slot").forEach(p=>{p.addEventListener("input",()=>{p.size=Math.max(p.value.length,6),this.onSlotChange(p.dataset.key,p.value)}),p.addEventListener("blur",()=>this.render())}),c.querySelector(".reset")?.addEventListener("click",()=>this.restore())}previewPrompt(){return B(this.prompt,m().overrides[this.prompt.id])}renderPromptBody(e){return this.prompt.prompt.split(/(\{\w+\})/g).map(a=>{const s=a.match(/^\{(\w+)\}$/);if(!s)return`<span>${b(a)}</span>`;const r=s[1],c=e[r]??"",i=this.prompt.slots?.[r]??r,l=Math.max(c.length,i.length,6);return`<input type="text" class="slot" data-key="${r}" value="${b(c)}" placeholder="${b(i)}" size="${l}" />`}).join("")}}function b(o){return o.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-prompt-card",Z);class ee extends HTMLElement{unsub;readyUnsub;lastSignature;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host { display: block; }
      .group-h {
        font-size: 12.5px; letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--ccpw-text-4); margin: 36px 0 14px;
        font-family: var(--ccpw-mono);
      }
      .group-h:first-child { margin-top: 4px; }
      .group-h .phase { color: var(--ccpw-text-3); }
      .grid { display: grid; gap: 14px; }
    </style><div class="root"></div>`,this.render(),this.unsub=f(()=>this.render()),document.addEventListener("ccpw:catalog-ready",this.render),this.readyUnsub=()=>document.removeEventListener("ccpw:catalog-ready",this.render)}disconnectedCallback(){this.unsub?.(),this.readyUnsub?.()}render=()=>{const e=this.shadowRoot?.querySelector(".root");if(!e)return;const t=window.__ccpwCatalog;if(!t){e.innerHTML="";return}const a=m(),s=_(t,{q:a.q,sel:a.sel,start:a.start});document.dispatchEvent(new CustomEvent("ccpw:filtered-count",{detail:s.length}));const r=`${a.start}|${s.map(i=>i.id).join(",")}`;if(r===this.lastSignature)return;if(this.lastSignature=r,a.start){const i=Object.assign(document.createElement("div"),{className:"grid"});i.replaceChildren(...s.map((l,n)=>this.renderCard(l,n))),e.replaceChildren(i);return}const c=j(s);e.replaceChildren(...c.flatMap(i=>[Object.assign(document.createElement("div"),{className:"group-h",innerHTML:`<span class="phase">${t.taxonomy.phaseLabels[i.sdlc]}</span> · ${t.taxonomy.catLabels[i.cat]}`}),Object.assign(document.createElement("div"),{className:"grid"})].map((l,n)=>(n===1&&l.replaceChildren(...i.items.map((p,d)=>this.renderCard(p,d))),l))))};renderCard(e,t){const a=document.createElement("ccpw-prompt-card");return a.prompt=e,a.style.animationDelay=`${t*30}ms`,a}}customElements.define("ccpw-prompt-list",ee);const te={system:"◐",light:"☀",dark:"☾"};class ae extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: inline-block; }
        button {
          padding: 6px 12px; border: 1px solid var(--ccpw-border);
          border-radius: 6px; background: var(--ccpw-bg);
          color: var(--ccpw-text); font-family: var(--ccpw-mono);
          font-size: 14px; transition: all 200ms;
        }
        button:hover { background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent); }
      </style>
      <button type="button" aria-label="切换主题"></button>
    `,this.render(),e.querySelector("button").addEventListener("click",()=>this.cycle()),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}cycle(){const e=["system","light","dark"],t=m().theme,a=e.indexOf(t);h({theme:e[(a+1)%e.length]})}render(){const e=this.shadowRoot?.querySelector("button");if(!e)return;const t=m().theme;e.textContent=`${te[t]} ${t==="system"?"跟随系统":t==="light"?"亮色":"暗色"}`}}customElements.define("ccpw-theme-toggle",ae);class oe extends HTMLElement{unsub;count=0;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host { display: block; }
      .empty {
        padding: 32px; text-align: center; color: var(--ccpw-text-4);
        border: 1px dashed var(--ccpw-border); border-radius: 10px;
        font-family: var(--ccpw-mono);
      }
      :host([hidden]) { display: none; }
    </style><div class="empty"></div>`,document.addEventListener("ccpw:filtered-count",t=>{this.count=t.detail,this.render()}),this.unsub=f(()=>this.render()),this.render()}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot?.querySelector(".empty");if(!e)return;const t=m(),a=window.__ccpwCatalog;this.count===0&&(t.q||t.sel)&&a?(this.removeAttribute("hidden"),e.textContent=t.q?`没有匹配 “${t.q}” 的提示词`:"当前筛选下没有结果"):this.setAttribute("hidden","")}}customElements.define("ccpw-empty-state",oe);class ne extends HTMLElement{content;copiedName=null;copyTimer;set data(e){this.content=e,this.copiedName=null,this.render()}get data(){return this.content}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.content&&this.render()}disconnectedCallback(){this.copyTimer&&clearTimeout(this.copyTimer)}async copy(e,t){try{await navigator.clipboard.writeText(e)}catch{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a)}this.copiedName=t,this.render(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copiedName=null,this.render()},1600)}render(){if(!this.content)return;const e=this.content,t=this.shadowRoot;t.innerHTML=`
      <style>
        :host { display: block; }
        :host([hidden]) { display: none; }
        .head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 8px; flex-wrap: wrap; }
        h2 { font-size: 22px; font-weight: 600; color: var(--ccpw-text); }
        .repo-link {
          font-size: 13px; color: var(--ccpw-text-4); font-family: var(--ccpw-mono);
          transition: color 150ms;
        }
        .repo-link:hover { color: var(--ccpw-accent); }
        .intro {
          font-size: 15.5px; color: var(--ccpw-text-2); line-height: 1.7;
          margin-bottom: 28px;
        }
        .principle {
          display: flex; align-items: baseline; gap: 10px;
          margin: -8px 0 28px; padding: 14px 16px;
          background: var(--ccpw-accent-bg); border-radius: 8px;
          font-size: 14.5px; flex-wrap: wrap;
        }
        .principle-label {
          font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--ccpw-accent); font-weight: 600; flex-shrink: 0;
          font-family: var(--ccpw-mono);
        }
        .group-label {
          font-size: 12.5px; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ccpw-text-4); margin: 28px 0 14px;
          font-family: var(--ccpw-mono);
        }
        .group-label:first-of-type { margin-top: 0; }
        .cmd-list { display: grid; gap: 14px; }
        .cmd {
          border: 1px solid var(--ccpw-border-subtle);
          border-radius: 12px; padding: 18px 22px;
          background: var(--ccpw-bg);
          min-width: 0; overflow-wrap: break-word; word-break: break-word;
        }
        .cmd-name {
          font-family: var(--ccpw-mono); font-size: 15px; font-weight: 600;
          color: var(--ccpw-accent);
        }
        .cmd-desc {
          font-size: 14.5px; color: var(--ccpw-text-2); line-height: 1.6;
          margin-top: 6px;
        }
        .example-box {
          display: flex; align-items: center; gap: 10px;
          margin-top: 12px; padding: 12px 16px;
          background: #0a0e14; color: #f0eee6; border-radius: 8px;
          font-family: var(--ccpw-mono); font-size: 14px;
          flex-wrap: wrap; min-width: 0;
        }
        .example-text { flex: 1; min-width: 0; overflow-wrap: break-word; word-break: break-word; }
        .example-text > span { min-width: 0; }
        .slot {
          background: rgba(132,204,22,0.15); color: #f0eee6; border: none;
          border-bottom: 1.5px dashed var(--ccpw-accent); border-radius: 4px 4px 0 0;
          padding: 2px 6px; margin: 0 1px; outline: none;
          min-width: 6ch; max-width: 100%; font-family: inherit; font-size: inherit;
          transition: background-color 150ms;
        }
        .slot:hover { background: rgba(132,204,22,0.24); }
        .copy {
          font-size: 12.5px; padding: 6px 12px; border-radius: 6px;
          background: var(--ccpw-accent); color: #0a0e14; border: none;
          font-weight: 500; transition: filter 150ms; flex-shrink: 0;
        }
        .copy:hover { filter: brightness(1.08); }
        .reset {
          font-size: 12.5px; padding: 6px 12px; border-radius: 6px;
          background: none; border: 1px solid rgba(240,238,230,0.25); color: #f0eee6;
          font-weight: 500; margin-left: auto; flex-shrink: 0;
          transition: background-color 150ms, border-color 150ms;
        }
        .reset:hover { background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent); }
      </style>
      <div class="head">
        <h2>${g(e.label)}</h2>
        <a class="repo-link" href="${g(e.repoUrl)}" target="_blank" rel="noopener noreferrer">${g(e.repoUrl.replace("https://github.com/","github.com/"))}</a>
      </div>
      <p class="intro">${g(e.intro)}</p>
      ${e.principle?`<div class="principle"><span class="principle-label">核心理念</span><span>${g(e.principle)}</span></div>`:""}
      ${e.install.length?`<div class="group-label">安装命令</div><div class="cmd-list">${e.install.map(a=>this.renderCmd(a)).join("")}</div>`:""}
      ${e.skills.length?`<div class="group-label">Skill 命令</div><div class="cmd-list">${e.skills.map(a=>this.renderCmd(a)).join("")}</div>`:""}
      ${e.usage.length?`<div class="group-label">使用命令</div><div class="cmd-list">${e.usage.map(a=>this.renderCmd(a)).join("")}</div>`:""}
    `,t.querySelectorAll(".copy").forEach(a=>{a.addEventListener("click",()=>{const s=a.closest(".example-box"),r=a.dataset.name,c=a.dataset.template,i={};s.querySelectorAll(".slot").forEach(n=>{i[n.dataset.key]=n.value});const l=c.replace(/\{([\w-]+)\}/g,(n,p)=>i[p]??`{${p}}`);this.copy(l,r)})}),t.querySelectorAll(".reset").forEach(a=>{a.addEventListener("click",()=>{a.closest(".example-box").querySelectorAll(".slot").forEach(r=>{r.value=r.dataset.default??"",r.size=Math.max(r.value.length,6)})})}),t.querySelectorAll(".slot").forEach(a=>{a.addEventListener("input",()=>{a.size=Math.max(a.value.length,6)})})}renderCmd(e){const t=!!e.example&&/\{[\w-]+\}/.test(e.example);return`
      <div class="cmd">
        <div class="cmd-name">${g(e.name)}</div>
        <div class="cmd-desc">${g(e.description)}</div>
        ${e.example?`
          <div class="example-box">
            <span class="caret" style="color:var(--ccpw-accent);flex-shrink:0;">❯</span>
            <code class="example-text">${this.renderExampleBody(e)}</code>
            ${t?'<button type="button" class="reset">重置</button>':""}
            <button type="button" class="copy" data-name="${g(e.name)}" data-template="${g(e.example)}">${this.copiedName===e.name?"已复制":"复制"}</button>
          </div>
        `:""}
      </div>
    `}renderExampleBody(e){return e.example.split(/(\{[\w-]+\})/g).map(a=>{const s=a.match(/^\{([\w-]+)\}$/);if(!s)return`<span>${g(a)}</span>`;const r=s[1],c=e.slots?.[r]??"",i=Math.max(c.length,r.length,6);return`<input type="text" class="slot" data-key="${g(r)}" data-default="${g(c)}" value="${g(c)}" placeholder="${g(r)}" size="${i}" />`}).join("")}}function g(o){return o.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-section-content",ne);class re extends HTMLElement{data=null;loading=!1;loadError=null;activeLayer="";query="";stage="";source="";allExpanded=!1;copiedIndex=null;copyTimer;connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.renderShell()}disconnectedCallback(){this.copyTimer&&clearTimeout(this.copyTimer)}async ensureLoaded(){if(!(this.data||this.loading)){this.loading=!0,this.loadError=null,this.renderList();try{const e=await fetch("./engineering-prompts.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);this.data=await e.json(),this.renderShell()}catch(e){this.loadError=e instanceof Error?e.message:"加载失败",this.renderList()}finally{this.loading=!1}}}async copyPrompt(e,t){try{await navigator.clipboard.writeText(e)}catch{const a=document.createElement("textarea");a.value=e,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select(),document.execCommand("copy"),document.body.removeChild(a)}this.copiedIndex=t,this.syncCopyButtons(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copiedIndex=null,this.syncCopyButtons()},1600)}syncCopyButtons(){const e=this.shadowRoot;e&&e.querySelectorAll(".copy-btn").forEach(t=>{const a=Number(t.dataset.index),s=this.copiedIndex===a;t.textContent=s?"已复制 ✓":"复制提示词",t.classList.toggle("copied",s)})}renderShell(){const e=this.shadowRoot;if(!e)return;const t=this.data?.items.filter(n=>n.source==="x").length??74,a=this.data?.items.filter(n=>n.source==="github").length??26,s=this.data?.layers??[];e.innerHTML=`
      <style>
        :host { display: block; min-width: 0; }
        :host([hidden]) { display: none; }
        .head { margin-bottom: 18px; }
        .head-top { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; }
        h2 { font-size: 22px; font-weight: 600; color: var(--ccpw-text); margin: 0; }
        .badge-meta {
          font-size: 12px; font-family: var(--ccpw-mono); color: var(--ccpw-accent);
          background: var(--ccpw-accent-bg); padding: 2px 9px; border-radius: 999px;
        }
        .intro {
          font-size: 14.5px; color: var(--ccpw-text-2); line-height: 1.7;
          margin: 8px 0 0;
        }
        .layer-tabs {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
          margin: 18px 0 14px;
        }
        .tab {
          appearance: none;
          border: 1px solid var(--ccpw-border);
          background: var(--ccpw-surface);
          color: var(--ccpw-text);
          border-radius: 8px;
          padding: 9px 12px;
          text-align: left;
          cursor: pointer;
          font-family: inherit;
          transition: border-color 150ms, background-color 150ms;
        }
        .tab:hover { border-color: var(--ccpw-accent); }
        .tab.active {
          border-color: var(--ccpw-accent);
          background: var(--ccpw-accent-bg);
        }
        .tab-code {
          display: block; font-size: 13px; font-weight: 600;
          font-family: var(--ccpw-mono); color: var(--ccpw-accent);
        }
        .tab-sub {
          display: block; font-size: 12px; color: var(--ccpw-text-3);
          margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .controls {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr auto;
          gap: 8px;
          margin-bottom: 10px;
        }
        input[type="search"], select, .toggle-btn {
          font: inherit; font-size: 13.5px;
          background: var(--ccpw-surface); color: var(--ccpw-text);
          border: 1px solid var(--ccpw-border); border-radius: 8px;
          padding: 8px 11px; min-height: 38px;
        }
        input[type="search"]:focus, select:focus, .toggle-btn:focus-visible {
          outline: 2px solid var(--ccpw-accent); outline-offset: 1px;
        }
        .toggle-btn { cursor: pointer; white-space: nowrap; }
        .toggle-btn:hover { border-color: var(--ccpw-accent); background: var(--ccpw-accent-bg); }
        .status-row {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 8px;
          font-size: 12.5px; color: var(--ccpw-text-4);
          margin-bottom: 16px;
          font-family: var(--ccpw-mono);
        }
        .group { margin-top: 24px; }
        .group:first-child { margin-top: 0; }
        .group-head {
          padding: 12px 16px;
          border: 1px solid var(--ccpw-border);
          border-left: 3px solid var(--ccpw-accent);
          border-radius: 0 10px 10px 0;
          background: var(--ccpw-surface);
          margin-bottom: 12px;
        }
        .group-title {
          display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap;
        }
        .group-code {
          font-size: 11.5px; font-family: var(--ccpw-mono); font-weight: 600;
          color: var(--ccpw-accent); background: var(--ccpw-accent-bg);
          padding: 2px 8px; border-radius: 999px;
        }
        .group-title h3 { margin: 0; font-size: 16px; color: var(--ccpw-text); }
        .group-count {
          margin-left: auto; font-size: 12px; font-family: var(--ccpw-mono); color: var(--ccpw-text-4);
        }
        .group-desc { margin: 6px 0 0; font-size: 13.5px; color: var(--ccpw-text-2); line-height: 1.6; }
        .cards { display: grid; gap: 12px; }
        .card {
          border: 1px solid var(--ccpw-border-subtle);
          border-radius: 12px; padding: 16px 18px;
          background: var(--ccpw-surface);
          min-width: 0;
        }
        .card-top {
          display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;
        }
        .badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
        .num {
          font-family: var(--ccpw-mono); font-size: 12px; font-weight: 600; color: var(--ccpw-text-4);
        }
        .pill {
          font-size: 11.5px; padding: 2px 8px; border-radius: 999px;
          background: var(--ccpw-bg); color: var(--ccpw-text-2);
          border: 1px solid var(--ccpw-border);
        }
        .pill-layer {
          color: var(--ccpw-accent); background: var(--ccpw-accent-bg); border-color: transparent;
          font-family: var(--ccpw-mono); font-weight: 600;
        }
        .pill-github {
          color: var(--ccpw-accent-2);
        }
        .copy-btn {
          font: inherit; font-size: 12px; font-weight: 600;
          padding: 5px 11px; border-radius: 6px;
          background: var(--ccpw-accent); color: #0a0e14;
          border: none; cursor: pointer; white-space: nowrap; flex-shrink: 0;
          transition: filter 150ms;
        }
        .copy-btn:hover { filter: brightness(1.08); }
        .copy-btn.copied { filter: brightness(0.92); }
        .card-title {
          margin: 10px 0 10px; font-size: 15.5px; font-weight: 600; color: var(--ccpw-text);
          line-height: 1.45;
        }
        .prompt-box {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 12px 14px; border-radius: 8px;
          background: #0a0e14; color: #f0eee6;
          border: 1px solid rgba(240, 238, 230, 0.08);
        }
        .caret { color: var(--ccpw-accent); font-family: var(--ccpw-mono); flex-shrink: 0; line-height: 1.65; }
        .prompt-text {
          margin: 0; white-space: pre-wrap; word-break: break-word;
          font-family: var(--ccpw-font-sans); font-size: 13.8px; line-height: 1.68;
          color: #f0eee6; flex: 1; min-width: 0;
        }
        .why {
          margin: 10px 0 0; font-size: 13.5px; color: var(--ccpw-text-2); line-height: 1.6;
        }
        .why strong { color: var(--ccpw-text); font-weight: 600; }
        details.orig { margin-top: 8px; font-size: 12.5px; }
        details.orig summary {
          cursor: pointer; color: var(--ccpw-accent); user-select: none; display: inline-block;
        }
        .orig-body {
          margin-top: 8px; padding: 10px 12px; border-radius: 8px;
          background: var(--ccpw-bg); border: 1px solid var(--ccpw-border);
        }
        .orig-meta { margin: 0 0 6px; color: var(--ccpw-text-3); }
        .orig-meta a { color: var(--ccpw-accent); text-underline-offset: 2px; }
        .orig-quote {
          margin: 0; white-space: pre-wrap; word-break: break-word;
          font-family: var(--ccpw-mono); font-size: 12px; line-height: 1.55;
          color: var(--ccpw-text-2);
        }
        .empty {
          padding: 36px 20px; text-align: center;
          border: 1px dashed var(--ccpw-border); border-radius: 10px;
          color: var(--ccpw-text-3); font-size: 14px;
        }
        @media (max-width: 780px) {
          .layer-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .controls { grid-template-columns: 1fr 1fr; }
          .controls input[type="search"] { grid-column: 1 / -1; }
        }
        @media (max-width: 520px) {
          .controls { grid-template-columns: 1fr; }
        }
      </style>
      <div class="head">
        <div class="head-top">
          <h2>五层 AI 工程提示词手册</h2>
          <span class="badge-meta">Prompt → Context → Harness → Loop → Graph</span>
        </div>
        <p class="intro">面向全栈研发的 100 条高信噪比提示词与对话方式（每层 20 条），覆盖 ${t} 条 X 高赞原帖与 ${a} 条 GitHub 高星工程仓库。全部中文模板与原文摘录均已离线内置，无需访问 X 即可阅读与一键复制。</p>
      </div>
      <div class="layer-tabs" role="tablist" aria-label="按五层 Engineering 筛选">
        <button type="button" class="tab ${this.activeLayer===""?"active":""}" data-layer="">
          <span class="tab-code">全部五层</span>
          <span class="tab-sub">完整 100 条</span>
        </button>
        ${s.map(n=>`
          <button type="button" class="tab ${this.activeLayer===n.id?"active":""}" data-layer="${n.id}">
            <span class="tab-code">${u(n.code)}</span>
            <span class="tab-sub">${u(n.zh)} · 20</span>
          </button>
        `).join("")}
      </div>
      <div class="controls">
        <input type="search" id="eh-query" placeholder="搜索关键词：Playwright、Worktree、Ralph、SQL、CLAUDE.md、HITL..." value="${u(this.query)}" />
        <select id="eh-stage" aria-label="按研发环节筛选">
          <option value="">全部研发环节</option>
          ${["需求与架构","前端与交互","后端与数据","排障与重构","测试与验收","交付与编排"].map(n=>`<option value="${n}" ${this.stage===n?"selected":""}>${n}</option>`).join("")}
        </select>
        <select id="eh-source" aria-label="按来源筛选">
          <option value="">全部来源（100）</option>
          <option value="x" ${this.source==="x"?"selected":""}>仅 X 原帖（${t}）</option>
          <option value="github" ${this.source==="github"?"selected":""}>仅 GitHub（${a}）</option>
        </select>
        <button type="button" id="eh-toggle-orig" class="toggle-btn">${this.allExpanded?"收起全部原文":"展开全部原文"}</button>
      </div>
      <div class="status-row">
        <span id="eh-count">加载中...</span>
        <span>离线内置原文 · 2026-12-03 核验</span>
      </div>
      <div id="eh-list"></div>
    `,e.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{this.activeLayer=n.dataset.layer||"",e.querySelectorAll(".tab").forEach(p=>p.classList.toggle("active",p===n)),this.renderList()})});const r=e.getElementById("eh-query");r.addEventListener("input",()=>{this.query=r.value,this.renderList()});const c=e.getElementById("eh-stage");c.addEventListener("change",()=>{this.stage=c.value,this.renderList()});const i=e.getElementById("eh-source");i.addEventListener("change",()=>{this.source=i.value,this.renderList()});const l=e.getElementById("eh-toggle-orig");l.addEventListener("click",()=>{this.allExpanded=!this.allExpanded,l.textContent=this.allExpanded?"收起全部原文":"展开全部原文",e.querySelectorAll("details.orig").forEach(n=>{n.open=this.allExpanded})}),this.renderList()}renderList(){const e=this.shadowRoot;if(!e)return;const t=e.getElementById("eh-list"),a=e.getElementById("eh-count");if(!t||!a)return;if(this.loadError){a.textContent="加载失败",t.innerHTML=`<div class="empty">加载五层工程提示词失败：${u(this.loadError)}</div>`;return}if(!this.data){a.textContent="正在加载 100 条提示词...",t.innerHTML='<div class="empty">正在加载五层工程提示词数据...</div>';return}const s=this.query.trim().toLowerCase().replace(/^@/,""),r=this.data.items.filter(n=>!(this.activeLayer&&n.layer!==this.activeLayer||this.stage&&n.stage!==this.stage||this.source&&n.source!==this.source||s&&!`${n.index} ${n.layer} ${n.stage} ${n.title} ${n.prompt} ${n.why} ${n.srcBadge} ${n.original}`.toLowerCase().includes(s)));if(a.textContent=`显示 ${r.length} / ${this.data.items.length} 条`,r.length===0){t.innerHTML='<div class="empty">没有匹配的条目，请换个关键词或清空筛选条件。</div>';return}const c=new Map;for(const n of r){const p=c.get(n.layer)??[];p.push(n),c.set(n.layer,p)}const i=this.data.layers.filter(n=>c.has(n.id)).map(n=>{const p=c.get(n.id);return`
          <section class="group">
            <div class="group-head">
              <div class="group-title">
                <span class="group-code">${u(n.code)}</span>
                <h3>${u(n.name)} · ${u(n.zh)}</h3>
                <span class="group-count">${p.length} 条</span>
              </div>
              <p class="group-desc">${u(n.desc)}</p>
            </div>
            <div class="cards">
              ${p.map(d=>`
                <article class="card">
                  <div class="card-top">
                    <div class="badges">
                      <span class="num">#${String(d.index).padStart(3,"0")}</span>
                      <span class="pill pill-layer">${u(n.code)}</span>
                      <span class="pill">${u(d.stage)}</span>
                      <span class="pill ${d.source==="github"?"pill-github":""}">${u(d.srcBadge)}</span>
                    </div>
                    <button type="button" class="copy-btn ${this.copiedIndex===d.index?"copied":""}" data-index="${d.index}">${this.copiedIndex===d.index?"已复制 ✓":"复制提示词"}</button>
                  </div>
                  <h4 class="card-title">${u(d.title)}</h4>
                  <div class="prompt-box">
                    <span class="caret">❯</span>
                    <pre class="prompt-text">${u(d.prompt)}</pre>
                  </div>
                  <p class="why"><strong>工程要点：</strong>${u(d.why)}</p>
                  <details class="orig" ${this.allExpanded?"open":""}>
                    <summary>查看原文摘录与出处（离线内置）</summary>
                    <div class="orig-body">
                      <p class="orig-meta">${u(d.srcMeta)} · <a href="${u(d.srcUrl)}" target="_blank" rel="noopener noreferrer">打开原始链接 ↗</a></p>
                      <blockquote class="orig-quote">${u(d.original)}</blockquote>
                    </div>
                  </details>
                </article>
              `).join("")}
            </div>
          </section>
        `}).join("");t.innerHTML=i;const l=new Map(r.map(n=>[n.index,n]));t.querySelectorAll(".copy-btn").forEach(n=>{n.addEventListener("click",()=>{const p=Number(n.dataset.index),d=l.get(p);d&&this.copyPrompt(d.prompt,p)})})}}function u(o){return o.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-engineering-handbook",re);const M=[{label:"Claude Code",items:[{id:"prompts",label:"提示词"},{id:"engineering-100",label:"五层工程提示词"},{id:"plan-mode",label:"规划模式"}]},{label:"AI 编码最佳实践",items:[{id:"comet",label:"Comet"},{id:"openspec",label:"OpenSpec"},{id:"superpowers",label:"Superpowers"},{id:"ecc",label:"ECC"},{id:"gstack",label:"gstack"}]}];function se(o){return M.flatMap(e=>e.items).find(e=>e.id===o)}class ie extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: block; }
        nav { display: flex; flex-direction: column; gap: 20px; }
        .group-label {
          padding: 0 12px;
          margin-bottom: 4px;
          font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ccpw-text-4); font-family: var(--ccpw-mono);
        }
        .group-items { display: flex; flex-direction: column; gap: 4px; }
        button {
          display: block; width: 100%; text-align: left;
          padding: 8px 12px; border-radius: 8px;
          color: var(--ccpw-text-2); font-size: 14.5px;
          transition: background-color 150ms, color 150ms;
          background: none; border: none; cursor: pointer; font-family: inherit;
        }
        button:hover { background: var(--ccpw-accent-bg); }
        button.active {
          background: var(--ccpw-accent-bg);
          color: var(--ccpw-accent);
          font-weight: 500;
        }
        @media (max-width: 640px) {
          :host {
            position: fixed; left: 0; top: 0; height: 100%; width: 224px;
            padding: 20px 16px; background: var(--ccpw-bg);
            border-right: 1px solid var(--ccpw-border);
            transform: translateX(-100%);
            transition: transform 200ms ease, visibility 200ms ease;
            visibility: hidden;
            z-index: 50;
            overflow-y: auto;
          }
          :host(.open) { transform: translateX(0); visibility: visible; }
        }
        @media (prefers-reduced-motion: reduce) {
          :host { transition: none; }
        }
      </style>
      <nav part="nav"></nav>
    `,this.render(),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot.querySelector("nav"),t=m();this.classList.toggle("open",t.sidebarOpen),e.replaceChildren(...M.map(a=>{const s=document.createElement("div"),r=document.createElement("div");r.className="group-label",r.textContent=a.label;const c=document.createElement("div");return c.className="group-items",c.replaceChildren(...a.items.map(i=>{const l=document.createElement("button");return l.type="button",l.textContent=i.label,l.className=t.activeSection===i.id?"active":"",l.addEventListener("click",()=>{h({activeSection:i.id,sidebarOpen:!1})}),l})),s.replaceChildren(r,c),s}))}}customElements.define("ccpw-sidebar-nav",ie);const ce={id:"openspec",label:"OpenSpec",repoUrl:"https://github.com/Fission-AI/openspec",intro:'OpenSpec 是一个面向 AI 编码助手的 spec-driven development（规格驱动开发）框架，核心目标是让人类与 AI 在动手写代码之前就对"要构建什么"达成一致。它在需求和实现之间加入一层轻量的规格（spec）文档，通过 proposal、design、tasks 等制品固化共识，从而降低 AI 辅助编码中常见的方向跑偏和返工问题。框架同时提供 CLI 工具，以及一组面向 Claude Code 等受支持 AI 工具的配套斜杠命令，覆盖从探索思路、提出变更、编写规格与任务、实施代码到同步规格与归档的完整工作流。',install:[{name:"npm install -g @fission-ai/openspec@latest",description:"全局安装 OpenSpec 命令行工具，供后续在项目中运行 openspec init 等命令。",example:"npm install -g @fission-ai/openspec@latest"},{name:"openspec init",description:"在项目目录中初始化 OpenSpec，生成目录结构并为指定的 AI 工具（如 Claude、Cursor 等）配置集成。",example:"openspec init [path] [--tools <list>] [--force] [--profile <profile>]"},{name:"openspec update",description:"在 CLI 升级后刷新 AI 助手的指令文件，确保 slash 命令保持最新版本。",example:"openspec update [path] [--force]"}],skills:[{name:"/opsx:propose",description:"一步创建新的 change，并同时生成 proposal、design、tasks 等规划制品。",example:"/opsx:propose {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:explore",description:"在不创建正式 change 的前提下探索想法、权衡方案、澄清需求。",example:"/opsx:explore {topic}",slots:{topic:"移动端鉴权方案的技术选型"}},{name:"/opsx:apply",description:"按照 change 中的 tasks.md 逐项实施代码，并勾选已完成的任务。",example:"/opsx:apply {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:sync",description:"将某个 change 的 delta spec 合并进主 spec，而不归档该 change。",example:"/opsx:sync {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:archive",description:"归档已完成的 change，完成收尾并移入归档目录。",example:"/opsx:archive {change-name}",slots:{"change-name":"add-dark-mode"}}],usage:[{name:"openspec list",description:"列出当前项目中的所有 change（变更提案）或已归档的 spec（规格）。",example:"openspec list [--specs] [--changes] [--sort <order>] [--json]"},{name:"openspec show",description:"查看某个 change 或 spec 的详细内容，包括 delta（增量变更）和场景（scenarios）。",example:"openspec show {item-name} [--type <type>] [--deltas-only]",slots:{"item-name":"add-dark-mode"}},{name:"openspec validate",description:"检查 change 或 spec 文件是否存在结构性问题，可用于本地校验或 CI 流水线。",example:"openspec validate --all --strict"},{name:"openspec archive",description:"将已完成的 change 归档，把其规格变更合并进主 spec 并移动到归档目录。",example:"openspec archive {change-name} -y",slots:{"change-name":"add-dark-mode"}},{name:"openspec view",description:"打开交互式仪表盘，浏览项目中所有 change 与 spec 的整体状态。",example:"openspec view"}]},le={id:"superpowers",label:"Superpowers",repoUrl:"https://github.com/obra/superpowers",intro:"Superpowers 是一套面向编码 Agent 的完整软件开发方法论，以一组可组合的 Skill（技能）和配套的启动指令为基础构建。它解决的核心问题是：Agent 拿到需求后往往直接开始写代码，跳过澄清、设计和验证环节，导致返工和跑偏。Superpowers 让 Agent 先通过提问理清真实诉求，再分段展示设计供确认，随后拆解为可执行的实施计划，最后以测试驱动、分阶段评审的方式落地。这些 Skill 会根据上下文自动触发，无需手动调用，目前支持 Claude Code、Cursor、Codex 等多种编码 Agent 平台。",install:[{name:"/plugin install superpowers@claude-plugins-official",description:"通过 Claude Code 官方插件市场直接安装 Superpowers，该市场已预先配置，无需额外注册。",example:"/plugin install superpowers@claude-plugins-official"},{name:"/plugin marketplace add obra/superpowers-marketplace",description:"注册 Superpowers 的 GitHub 市场，作为官方市场之外的备用安装源。",example:"/plugin marketplace add obra/superpowers-marketplace"},{name:"/plugin install superpowers@superpowers-marketplace",description:"在注册 Superpowers 市场后，从该市场安装插件。",example:"/plugin install superpowers@superpowers-marketplace"}],skills:[{name:"brainstorming",description:"在写代码之前通过苏格拉底式提问打磨想法，探索多种方案并分段展示设计文档供确认。",example:"/brainstorming {request}",slots:{request:"头脑风暴一下这个功能该怎么设计，先别写代码"}},{name:"writing-plans",description:"在设计通过确认后，把工作拆解成每个 2-5 分钟即可完成的任务，每个任务包含确切文件路径和验证步骤。",example:"/writing-plans {request}",slots:{request:"设计已经确认，写一份详细的实施计划"}},{name:"using-git-worktrees",description:"为任务创建隔离的新分支工作区，执行项目初始化并确认测试基线干净。",example:"/using-git-worktrees {request}",slots:{request:"给这个任务创建一个独立的 git worktree 工作区"}},{name:"subagent-driven-development",description:'为每个任务派发全新的子 Agent 执行，并进行"规格符合性"与"代码质量"两阶段评审。',example:"/subagent-driven-development {request}",slots:{request:"这些任务分别派新的子任务去做，做完了互相检查一下再定"}},{name:"executing-plans",description:"按批次执行实施计划，并在关键节点暂停等待确认后再继续。",example:"/executing-plans {request}",slots:{request:"按计划批量执行任务，每批结束后等我确认"}},{name:"test-driven-development",description:"强制执行 RED-GREEN-REFACTOR 循环：先写失败的测试，再写最小实现使其通过，最后重构。",example:"/test-driven-development {request}",slots:{request:"用测试驱动开发的方式实现这个功能"}},{name:"systematic-debugging",description:"遇到 bug 或测试失败时，按四阶段流程定位根因，而不是凭猜测直接改代码。",example:"/systematic-debugging {request}",slots:{request:"这个测试一直失败，系统性排查根因"}},{name:"verification-before-completion",description:"在声称修复完成或功能可用之前，先运行验证命令确认实际结果，而非仅凭断言。",example:"/verification-before-completion {request}",slots:{request:"先验证这个修复是否真的生效，再确认完成"}},{name:"requesting-code-review",description:"在任务之间发起代码评审，对照计划检查实现，按严重程度上报问题，致命问题会阻塞后续进度。",example:"/requesting-code-review {request}",slots:{request:"这个任务做完了，发起一次代码评审"}},{name:"receiving-code-review",description:"收到代码评审反馈后，按规范流程逐条核实并落实修改，而不是不加甄别地全盘接受。",example:"/receiving-code-review {request}",slots:{request:"收到这些评审意见了，逐条处理"}},{name:"finishing-a-development-branch",description:"任务全部完成后确认测试通过，并给出合并、发 PR、保留或丢弃分支等选项，同时清理工作区。",example:"/finishing-a-development-branch {request}",slots:{request:"所有任务都完成了，收尾这个开发分支"}},{name:"writing-skills",description:"按照最佳实践创建或修改 Skill，包含配套的测试方法论。",example:"/writing-skills {request}",slots:{request:"帮我按最佳实践写一个新技能，包含测试"}},{name:"dispatching-parallel-agents",description:"当存在 2 个以上互不依赖、没有共享状态的独立任务时，同时派发多个子 Agent 并行处理，而不是逐个排队执行。",example:"/dispatching-parallel-agents {request}",slots:{request:"这几个模块的问题各自独立，分别开子任务并行处理"}},{name:"using-superpowers",description:"整个 Skill 体系的入口：在响应任何请求之前，先检查并调用相关的技能，而不是直接动手处理。",example:"/using-superpowers {request}",slots:{request:"开始这个任务之前，先看看有没有相关技能可以用"}}],usage:[]},pe={id:"ecc",label:"ECC",repoUrl:"https://github.com/affaan-m/ecc",intro:"ECC 是一套面向 AI 编程 agent 的 harness 性能优化系统，以 Claude Code 插件为主要发行形式，同时兼容 Cursor、OpenCode、Codex、GitHub Copilot 等多种 agent harness。它打包了 agents、skills、hooks、rules、MCP 配置和历史命令 shim，覆盖功能规划、TDD 开发、代码评审、安全扫描、持续学习（instinct）和多 agent 编排等工作流，用于提升日常 agentic 开发的效率与可靠性。项目源自作者 10 个多月的真实产品开发实践。",install:[{name:"/plugin marketplace add",description:"将 ECC 仓库添加为 Claude Code 的插件市场来源。",example:"/plugin marketplace add https://github.com/affaan-m/ECC"},{name:"/plugin install ecc@ecc",description:"从已添加的市场安装 ECC 插件，获取全部 commands、agents、skills 和 hooks。",example:"/plugin install ecc@ecc"},{name:"./install.sh --profile",description:"按 profile（minimal/core/full）用安装脚本部署 ECC 的 agents、skills、hooks 和 rules。",example:"./install.sh --profile minimal --target claude"}],skills:[{name:"/security-scan",description:"对 agent、hook、MCP、权限和密钥暴露面运行 AgentShield 扫描，输出分级修复清单，加 --fix 可自动修复标记为安全的问题。",example:"/security-scan"}],usage:[{name:"/ecc:plan",description:"在动手写代码前生成分阶段实现方案，由 planner agent 产出并等待你确认后才继续。",example:'/ecc:plan "{description}"',slots:{description:"Add user authentication with OAuth"}},{name:"/code-review",description:"由 code-reviewer agent 对本地改动或 GitHub PR 做代码质量与安全评审，CRITICAL/HIGH 问题作为阻断项。",example:"/code-review"},{name:"/build-fix",description:"由 build-error-resolver agent 自动检测构建工具，逐个用最小改动修复构建与类型错误。",example:"/build-fix"},{name:"/refactor-clean",description:"由 refactor-cleaner agent 检测死代码，逐项删除并在每次删除后跑测试验证。",example:"/refactor-clean"},{name:"/test-coverage",description:"分析测试覆盖率缺口并生成补充测试，目标覆盖率 80% 以上。",example:"/test-coverage"},{name:"/instinct-status",description:"查看项目与全局范围内已学习到的 instinct 及其置信度。",example:"/instinct-status"},{name:"/instinct-import",description:"从文件或 URL 导入他人分享的 instinct 集合。",example:"/instinct-import {file}",slots:{file:"team-instincts.yaml"}},{name:"/instinct-export",description:"将项目或全局范围内已学习到的 instinct 导出为可分享的 YAML 文件。",example:"/instinct-export"},{name:"/evolve",description:"分析 instinct 之间的关联，演化为可复用的 command、skill 或 agent。",example:"/evolve"},{name:"/skill-create",description:"分析本地 git 历史提取编码规范并生成 SKILL.md，加 --instincts 可同时生成 continuous-learning-v2 所需的 instinct。",example:"/skill-create --instincts"},{name:"npx ecc consult",description:"按关键词在 ECC 组件库中查询匹配的 profile、skill 等，返回预览与安装命令。",example:'npx ecc consult "{keyword}" --target claude',slots:{keyword:"security reviews"}},{name:"npx ecc-agentshield scan",description:"独立运行 AgentShield 安全扫描；--fix 自动修复安全问题，--opus --stream 启用 Red/Blue/Auditor 三 agent 深度分析。",example:"npx ecc-agentshield scan --fix"},{name:"node scripts/ecc.js doctor",description:"诊断本地 ECC 安装状态是否存在问题，配合 list-installed 和 repair 使用。",example:"node scripts/ecc.js doctor"},{name:"node scripts/uninstall.js",description:"卸载 ECC 管理的文件；先用 --dry-run 预览将被删除的内容，确认无误后再正式执行。",example:"node scripts/uninstall.js --dry-run"}]},de={id:"gstack",label:"gstack",repoUrl:"https://github.com/garrytan/gstack",intro:'gstack 是由 Y Combinator 总裁兼 CEO Garry Tan 开源的工具包，把 Claude Code 变成一支虚拟工程团队：CEO、设计师、工程经理、发布工程师、QA 负责人、安全官、iOS 测试员等角色，全部通过 slash 命令调用。项目宣传语称其为"23 个专职角色和 8 个强力工具"，但仓库实际收录的技能已随版本迭代增长到 45 个。它想解决的是 AI 辅助开发中常见的问题：缺乏角色结构、规划/构建/评审/测试/发布各环节工作流碎片化、AI 生成代码缺少人工把关，以及跨会话的知识丢失。其核心理念是"配备合适工具的单人开发者能比传统团队跑得更快"。',install:[{name:"git clone gstack",description:"克隆仓库到 ~/.claude/skills 并运行安装脚本，一次性完成安装。",example:"git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup"},{name:"./setup --host",description:"为 Claude Code 之外的其他 AI 编程平台安装 gstack（支持 cursor、opencode、codex 等）。",example:"./setup --host {host}",slots:{host:"cursor"}}],skills:[{name:"office-hours",description:"通过一系列逼问式问题，对产品想法进行深度质询。",example:"/office-hours"},{name:"plan-ceo-review",description:"以 CEO 视角对计划的战略范围提出挑战（支持 4 种模式）。",example:"/plan-ceo-review"},{name:"plan-eng-review",description:"对计划的架构设计、数据流和边界情况进行工程评审。",example:"/plan-eng-review"},{name:"plan-design-review",description:"按设计维度对计划进行 0-10 分的评审打分。",example:"/plan-design-review"},{name:"plan-devex-review",description:"以交互方式评审计划的开发者体验（DevEx）。",example:"/plan-devex-review"},{name:"devex-review",description:"实测开发者上手体验：走查文档、体验新手引导流程并截图报错，与 plan-devex-review 的评分做对比。",example:"/devex-review"},{name:"autoplan",description:"自动依次运行 CEO、设计、工程三项评审。",example:"/autoplan"},{name:"design-consultation",description:"从零开始生成一套完整的设计系统。",example:"/design-consultation"},{name:"design-shotgun",description:"一次性生成 4-6 个 AI 视觉稿变体供挑选。",example:"/design-shotgun"},{name:"design-html",description:"将视觉稿转换为可用于生产环境的 HTML/CSS。",example:"/design-html"},{name:"design-review",description:"对实际界面进行实时设计审查并自动修复问题。",example:"/design-review"},{name:"diagram",description:"把自然语言描述转换成可编辑的图表（mermaid/excalidraw）。",example:"/diagram"},{name:"make-pdf",description:"将 Markdown 转换为可发布质量的 PDF/DOCX/HTML 文档。",example:"/make-pdf"},{name:"review",description:"以资深工程师视角对代码进行审查。",example:"/review"},{name:"codex",description:"向 OpenAI Codex CLI 请求第二意见。",example:"/codex"},{name:"investigate",description:"对问题进行系统化的根因排查。",example:"/investigate"},{name:"spec",description:"把模糊的意图转化为可执行的规格说明。",example:"/spec"},{name:"qa",description:"打开真实浏览器查找并修复 bug，支持自动化测试。",example:"/qa {url}",slots:{url:"https://staging.myapp.com"}},{name:"qa-only",description:"仅报告 bug，不对代码做任何修改。",example:"/qa-only"},{name:"benchmark",description:"基准测量页面加载时间、Core Web Vitals 和资源体积，为每次 PR 提供前后对比。",example:"/benchmark"},{name:"canary",description:"在部署后进行持续监控的巡检循环。",example:"/canary"},{name:"ship",description:"同步主干、运行测试、审计覆盖率并开出 PR。",example:"/ship"},{name:"land-and-deploy",description:"合并 PR 并验证生产环境健康状况。",example:"/land-and-deploy"},{name:"document-release",description:"自动更新所有文档以匹配已发布的代码。",example:"/document-release"},{name:"document-generate",description:"按 Diataxis 框架生成缺失的文档。",example:"/document-generate"},{name:"browse",description:"用真实 Chromium 浏览器进行截图与点击操作（约 100ms 级响应）。",example:"/browse"},{name:"open-gstack-browser",description:"启动带有侧边栏智能体的 GStack 浏览器。",example:"/open-gstack-browser"},{name:"pair-agent",description:"通过共享浏览器实现多个 AI 智能体协同工作。",example:"/pair-agent"},{name:"setup-browser-cookies",description:"从真实 Chrome 会话导入 Cookie。",example:"/setup-browser-cookies"},{name:"learn",description:"管理跨会话积累的经验与模式。",example:"/learn"},{name:"retro",description:"生成每周工程复盘报告。",example:"/retro"},{name:"cso",description:"按 OWASP Top 10 与 STRIDE 模型进行安全审计。",example:"/cso"},{name:"setup-deploy",description:"一次性配置部署平台相关设置。",example:"/setup-deploy"},{name:"setup-gbrain",description:"从零搭建持续可用的知识库（GBrain）。",example:"/setup-gbrain"},{name:"sync-gbrain",description:"将代码库重新索引进知识库。",example:"/sync-gbrain"},{name:"gstack-upgrade",description:"将 gstack 自身更新到最新版本。",example:"/gstack-upgrade"},{name:"careful",description:"在执行 rm、DROP、force-push 等破坏性命令前发出警告。",example:"/careful"},{name:"freeze",description:"将编辑范围锁定在单个目录内。",example:"/freeze"},{name:"guard",description:"同时启用 careful 和 freeze 两种防护。",example:"/guard"},{name:"unfreeze",description:"解除 freeze 设置的目录编辑限制。",example:"/unfreeze"},{name:"ios-qa",description:"通过 USB 使用 CoreDevice 驱动真机 iPhone 进行测试。",example:"/ios-qa"},{name:"ios-fix",description:"在真机 iOS 设备上执行 bug 修复循环。",example:"/ios-fix"},{name:"ios-design-review",description:"按 Apple HIG 规范对 iOS 界面进行设计审查。",example:"/ios-design-review"},{name:"ios-clean",description:"清理 iOS 调试桥的相关状态。",example:"/ios-clean"},{name:"ios-sync",description:"重新同步 iOS 访问器（accessor）。",example:"/ios-sync"}],usage:[{name:"gstack-model-benchmark",description:"独立 CLI，用于跨模型（Claude/GPT/Gemini）性能对比。",example:"gstack-model-benchmark"},{name:"gstack-taste-update",description:"独立 CLI，用于学习并更新设计偏好。",example:"gstack-taste-update"},{name:"gstack-ios-qa-daemon",description:"独立 CLI，作为 Mac 端与 iPhone 通信的代理进程。",example:"gstack-ios-qa-daemon"},{name:"gstack-ios-qa-mint",description:"独立 CLI，用于管理 iOS 设备白名单。",example:"gstack-ios-qa-mint"},{name:"gstack-analytics",description:"独立 CLI，展示个人使用情况仪表盘。",example:"gstack-analytics"},{name:"gstack-config",description:"独立 CLI，用于读写 gstack 的配置项。",example:"gstack-config set {key} {value}",slots:{key:"checkpoint_mode",value:"continuous"}}]},me={id:"comet",label:"Comet",repoUrl:"https://github.com/rpamis/comet",intro:'Comet 是一个把 OpenSpec 与 Superpowers 整合为统一五阶段工作流的自动化开发框架（发行形式为 npm 包 @rpamis/comet），定位是"双星工作流"：OpenSpec 负责需求与规格的生命周期管理（"做什么"），Superpowers 负责技术设计与实施方法论（"怎么做"）。它把开发过程拆分为开启、深度设计、计划与构建、验证与收尾、归档五个自动衔接的阶段，通过 .comet.yaml 状态文件和 guard 脚本校验阶段过渡是否合法，支持中断后按检查点恢复，避免长上下文场景下的状态遗忘或跳过前置阶段。项目以 slash 命令和配套 CLI 提供入口，支持 30 余种 AI 编码平台，并包含可将 Design→Build 阶段交接 token 消耗降低 25%-30% 的上下文压缩（beta）能力。',install:[{name:"npm install -g @rpamis/comet",description:"全局安装 Comet 命令行工具，供后续在项目中运行 comet init 等命令。",example:"npm install -g @rpamis/comet"},{name:"npx skills add rpamis/comet",description:"为使用通用 skills CLI 的平台（如 OpenClaw、Hermes）安装 Comet 技能包。",example:"npx skills add rpamis/comet"},{name:"comet init",description:"在项目中初始化 Comet 工作流，交互式选择目标 AI 平台、安装范围（项目级或全局）、技能语言，以及是否同时安装 OpenSpec、Superpowers、CodeGraph 等依赖。",example:"comet init [path] [--yes] [--scope <scope>] [--language <lang>]"},{name:"comet update",description:"在 npm 包升级后刷新已部署的技能文件，保持 slash 命令为最新版本。",example:"comet update [path] [--scope <scope>] [--language <lang>]"}],skills:[{name:"/comet",description:"五阶段工作流的主入口，自动检测当前 change 所处阶段并分发到对应子命令；可在命令后附带一段自然语言描述表明意图（如是否为 bug 修复），辅助判断是否命中 hotfix/tweak 预设路径或创建新 change。",example:"/comet {description}",slots:{description:"修复登录页在暗色模式下提交按钮不可点击的问题"}},{name:"/comet-open",description:"阶段 1（开启）：通过 OpenSpec 提出并探索需求，创建 proposal、design、tasks 三件套。",example:"/comet-open"},{name:"/comet-design",description:"阶段 2（深度设计）：通过 Superpowers 的 brainstorming 产出 Design Doc 和 delta spec。",example:"/comet-design"},{name:"/comet-build",description:"阶段 3（计划与构建）：制定实施计划并落地代码、提交，由 Superpowers 驱动执行。",example:"/comet-build"},{name:"/comet-verify",description:"阶段 4（验证与收尾）：验证实现是否符合设计，生成验证报告并处理开发分支。",example:"/comet-verify"},{name:"/comet-archive",description:"阶段 5（归档）：按 OpenSpec delta 语义把 change 的规格变更合并进主 spec 并归档。",example:"/comet-archive"},{name:"/comet-hotfix",description:"预设路径：跳过 brainstorming，直接走 open → build → verify → archive，适用于不涉及新能力设计的 bug 修复。",example:"/comet-hotfix"},{name:"/comet-tweak",description:"预设路径：跳过 brainstorming 与完整计划，适用于文案、配置、文档等局部小改动。",example:"/comet-tweak"}],usage:[{name:"comet status",description:"查看当前项目中活跃的 change 及推荐的下一步操作。",example:"comet status [path] [--json]"},{name:"comet dashboard",description:"启动本地只读可视化仪表盘，浏览工作流状态。",example:"comet dashboard [path] [--port <port>] [--no-open]"},{name:"comet doctor",description:"诊断本地 Comet 安装是否存在问题。",example:"comet doctor [path] [--scope <scope>]"},{name:"comet uninstall",description:"安全移除 Comet 安装的技能文件、rules 和 hooks。",example:"comet uninstall [path] [--force] [--scope <scope>]"}]},ue={id:"plan-mode",label:"规划模式",repoUrl:"https://code.claude.com/docs/en/permission-modes",intro:'规划模式（Plan Mode）是 Claude Code 内置的一种权限模式：在该模式下 Claude 只能读文件、跑只读命令探索代码库，不能编辑源码或执行写入操作。分析完成后，Claude 会给出一份变更计划并停下来等你明确批准——可以选择自动执行、逐条审核编辑，或者带着反馈让它继续改计划；不批准则通过 Shift+Tab 退出规划模式即可。它把"先说清楚要怎么做，再动手"变成一条硬约束，而不是靠提示词里一句"先别改"碰运气。',principle:"用 AI 来执行你自己已经想清楚的方案，而不是让 AI 代替你思考、替你决定要做什么。规划模式的价值在于让你先确认 Claude 的方案贴合你的想法，再放行它去执行。",install:[{name:".claude/settings.json",description:"把规划模式设为项目的默认权限模式，之后每次新开会话都会先进入规划模式，而不是可直接编辑的默认模式。",example:`{
  "permissions": {
    "defaultMode": "plan"
  }
}`},{name:"claude --permission-mode plan",description:"启动会话时直接进入规划模式，无需修改 settings.json，也可临时覆盖已配置的默认模式。",example:"claude --permission-mode plan"}],skills:[{name:"Shift+Tab",description:"在 CLI 中循环切换权限模式：默认模式 → 接受编辑 → 规划模式，当前所处模式会显示在状态栏。再按一次可退出规划模式且不批准任何计划。"},{name:"/plan",description:"给单条提问临时加上规划模式的前缀，只影响这一次请求，不改变会话后续默认使用的权限模式。",example:"/plan 规划一下如何实现 {change}",slots:{change:"给列表页加分页"}},{name:"Ctrl+G",description:"Claude 展示计划后，用它在默认文本编辑器中直接打开并修改这份计划文本，再让 Claude 按你改过的版本继续执行。"}],usage:[{name:"动代码前先规划跨文件改动",description:"让 Claude 先列出会改动的文件和具体思路，明确要求先不动手，把探索和改动分成两步。",example:"规划一下如何重构 {target} 以实现 {goal}。列出你会改动的文件，但先不要动手改",slots:{target:"支付模块",goal:"支持多币种"}},{name:"按已经想好的方案来实现",description:"把自己已经决定的实现思路交给 Claude，只让它规划具体怎么落地到代码，而不是重新设计方案。",example:"按这个思路实现 {feature}：{approach}。先说明你打算怎么改每个文件，我确认后再动手",slots:{feature:"登录限流",approach:"每个 IP 每分钟最多 5 次请求，超出返回 429"}},{name:"排查问题前先确认修复方案",description:"出问题时先让 Claude 说清楚打算怎么修、会改哪些文件，而不是直接改代码试错。",example:"{issue}。先说明你打算怎么修、会改哪些文件，不要现在就动手",slots:{issue:"登录接口偶发返回 500"}}]},he={"plan-mode":ue,comet:me,openspec:ce,superpowers:le,ecc:pe,gstack:de};let k=null;async function ge(){return k||(k=(async()=>{K();const o=await N();window.__ccpwCatalog=o,h({overrides:D()}),F(),document.dispatchEvent(new CustomEvent("ccpw:catalog-ready",{detail:o}))})(),k)}class xe extends HTMLElement{unsub;connectedCallback(){this.innerHTML=`
      <div class="ccpw-shell">
        <header class="ccpw-header">
          <button class="ccpw-sidebar-toggle" type="button" aria-label="打开导航" aria-expanded="false">☰</button>
          <div class="ccpw-title-group">
            <h1>Claude Code 提示台</h1>
            <p class="ccpw-subtitle">本项目由 Claude Fable 5 + Comet 开发</p>
          </div>
          <ccpw-theme-toggle></ccpw-theme-toggle>
        </header>
        <div class="ccpw-body">
          <ccpw-sidebar-nav></ccpw-sidebar-nav>
          <div class="ccpw-content">
            <p class="ccpw-source-note">提示词内容翻译整理自 Claude Code 官方文档 <a href="https://code.claude.com/docs/en/prompt-library" target="_blank" rel="noopener noreferrer">Prompt Library</a>，并针对中文语境做了本地化优化。</p>
            <ccpw-search></ccpw-search>
            <ccpw-tag-bar></ccpw-tag-bar>
            <main>
              <ccpw-prompt-list></ccpw-prompt-list>
              <ccpw-empty-state></ccpw-empty-state>
            </main>
            <footer class="ccpw-footer">
              <button id="ccpw-reset-all" type="button">恢复全部官方默认</button>
            </footer>
          </div>
          <ccpw-section-content class="ccpw-section-content" hidden></ccpw-section-content>
          <ccpw-engineering-handbook class="ccpw-engineering-handbook" hidden></ccpw-engineering-handbook>
          <div class="ccpw-placeholder" hidden></div>
        </div>
        <footer class="ccpw-global-footer">
          <a href="https://www.xiaoming728.com" target="_blank" rel="noopener noreferrer">xiaoming728</a>
        </footer>
        <div class="ccpw-backdrop"></div>
      </div>
    `,this.querySelector("#ccpw-reset-all").addEventListener("click",()=>{W(),h({overrides:{}}),document.dispatchEvent(new CustomEvent("ccpw:overrides-reset"))});const e=this.querySelector(".ccpw-sidebar-toggle"),t=this.querySelector(".ccpw-backdrop"),a=this.querySelector(".ccpw-content"),s=this.querySelector(".ccpw-section-content"),r=this.querySelector(".ccpw-engineering-handbook"),c=this.querySelector(".ccpw-placeholder");e.addEventListener("click",()=>{h({sidebarOpen:!m().sidebarOpen})}),t.addEventListener("click",()=>{h({sidebarOpen:!1})});const i=()=>{const l=m();t.classList.toggle("open",l.sidebarOpen),e.setAttribute("aria-expanded",String(l.sidebarOpen));const n=l.activeSection==="prompts",p=l.activeSection==="engineering-100",d=he[l.activeSection];if(a.hidden=!n,s.hidden=!d,r.hidden=!p,c.hidden=n||p||!!d,d)s.data=d;else if(p)r.ensureLoaded();else if(!n){const $=se(l.activeSection)?.label??l.activeSection;c.textContent=`「${$}」板块建设中，敬请期待。`}};i(),this.unsub=f(i),ge()}disconnectedCallback(){this.unsub?.()}}customElements.define("ccpw-app",xe);
//# sourceMappingURL=index-DNhMb7fO.js.map
