(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&o(i)}).observe(document,{childList:!0,subtree:!0});function t(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(n){if(n.ep)return;n.ep=!0;const s=t(n);fetch(n.href,s)}})();const M="modulepreload",R=function(r,e){return new URL(r,e).href},T={},z=function(e,t,o){let n=Promise.resolve();if(t&&t.length>0){const i=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),p=c?.nonce||c?.getAttribute("nonce");n=Promise.allSettled(t.map(a=>{if(a=R(a,o),a in T)return;T[a]=!0;const d=a.endsWith(".css"),l=d?'[rel="stylesheet"]':"";if(!!o)for(let v=i.length-1;v>=0;v--){const k=i[v];if(k.href===a&&(!d||k.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${a}"]${l}`))return;const x=document.createElement("link");if(x.rel=d?"stylesheet":M,d||(x.as="script"),x.crossOrigin="",x.href=a,p&&x.setAttribute("nonce",p),document.head.appendChild(x),d)return new Promise((v,k)=>{x.addEventListener("load",v),x.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${a}`)))})}))}function s(i){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=i,window.dispatchEvent(c),!c.defaultPrevented)throw i}return n.then(i=>{for(const c of i||[])c.status==="rejected"&&s(c.reason);return e().catch(s)})};async function D(){const r=await z(()=>import("./i18n-BGl0vmi9.js"),[],import.meta.url);try{const e=await fetch("./prompts.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);return{...await e.json(),labels:r.LABELS,taxonomy:r.TAXONOMY}}catch{return{prompts:[],sources:{},labels:r.LABELS,taxonomy:r.TAXONOMY}}}function B(r,e){const t=e?.prompt??r.prompt,o={...r.slots??{},...e?.slots??{}};return t.replace(/\{(\w+)\}/g,(n,s)=>o[s]??`{${s}}`)}function N(r,e){let t=r.prompts.slice();if(e.start)return t=t.filter(o=>typeof o.startN=="number"),t.sort((o,n)=>(o.startN??0)-(n.startN??0)),t;if(e.q&&e.q.trim()){const o=e.q.trim().toLowerCase();t=t.filter(n=>n.title.toLowerCase().includes(o)||n.prompt.toLowerCase().includes(o)||n.teaches.toLowerCase().includes(o))}if(e.sel){const o=e.sel,n={understand:"Understand",plan:"Plan",prototype:"Prototype",build:"Implement",test:"Test",refactor:"Refactor",review:"Review",steer:"Steer",debug:"Debug",git:"Git",release:"Release",data:"Data",automate:"Automate"};t=t.filter(s=>o in n?s.cat===n[o]:s.roles.includes(o))}return t.sort((o,n)=>{const s=o.sdlc==="operate"?0:1,i=n.sdlc==="operate"?0:1;return s-i||o.roles.length-n.roles.length}),t}function U(r){const e=new Map;for(const t of r){const o=`${t.sdlc}|${t.cat}`;e.has(o)||e.set(o,{sdlc:t.sdlc,cat:t.cat,items:[]}),e.get(o).items.push(t)}return Array.from(e.values())}const L=new Set;let $={theme:"system",q:"",sel:null,start:!0,overrides:{},prefersReducedMotion:!1,activeSection:"prompts",sidebarOpen:!1};function u(){return $}function g(r){$={...$,...r},L.forEach(e=>e())}function f(r){return L.add(r),()=>{L.delete(r)}}if(typeof globalThis.localStorage>"u"){class r{store=new Map;get length(){return this.store.size}key(t){return Array.from(this.store.keys())[t]??null}getItem(t){return this.store.get(t)??null}setItem(t,o){this.store.set(t,String(o))}removeItem(t){this.store.delete(t)}clear(){this.store.clear()}}globalThis.Storage=r,globalThis.localStorage=new r}const y="ccpw:zh:v1",q=r=>`${y}:overrides:${r}`,A=`${y}:prefs:theme`,E=new Map;function P(r){try{return localStorage.getItem(r)}catch{return null}}function H(r,e){try{localStorage.setItem(r,e)}catch{}}function O(r){try{localStorage.removeItem(r)}catch{}}function G(){const r={};try{for(let e=0;e<localStorage.length;e++){const t=localStorage.key(e);if(t&&t.startsWith(`${y}:overrides:`)){const o=P(t);if(!o)continue;try{const n=JSON.parse(o),s=t.slice(`${y}:overrides:`.length);r[s]=n}catch{}}}}catch{}for(const[e,t]of E)r[e]=t;return r}function _(r,e){E.set(r,e),H(q(r),JSON.stringify(e))}function j(r){E.delete(r),O(q(r))}function W(){E.clear();try{const r=[];for(let e=0;e<localStorage.length;e++){const t=localStorage.key(e);t&&t.startsWith(`${y}:overrides:`)&&r.push(t)}r.forEach(e=>O(e))}catch{}}function F(){const r=P(A);return r==="light"||r==="dark"||r==="system"?r:"system"}function V(r){H(A,r)}function X(){const r=F();if(g({theme:r}),S(),f(()=>{V(u().theme),S()}),typeof window<"u"&&window.matchMedia){const e=window.matchMedia("(prefers-color-scheme: dark)"),t=()=>{u().theme==="system"&&S()};e.addEventListener("change",t)}}function S(){if(typeof document>"u")return;const{theme:r}=u();let e;r==="system"?e=window.matchMedia?.("(prefers-color-scheme: dark)").matches??!1?"dark":"light":e=r,document.documentElement.dataset.theme=e}function K(){if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia("(prefers-reduced-motion: reduce)");g({prefersReducedMotion:r.matches}),r.addEventListener("change",e=>{g({prefersReducedMotion:e.matches})})}class Y extends HTMLElement{unsub;input;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: block; }
        .wrap {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 15px; border: 1px solid var(--ccpw-border);
          border-radius: 10px; background: var(--ccpw-surface);
          box-shadow: var(--ccpw-shadow-sm);
          transition: border-color 180ms, box-shadow 180ms;
        }
        .wrap:hover { border-color: var(--ccpw-accent-border); }
        .wrap:focus-within { border-color: var(--ccpw-accent); box-shadow: 0 0 0 3px var(--ccpw-accent-bg); }
        input { flex: 1; border: none; outline: none; background: transparent; color: var(--ccpw-text); font-size: 14.5px; }
        input::placeholder { color: var(--ccpw-text-4); }
        svg { flex-shrink: 0; color: var(--ccpw-text-4); }
      </style>
      <label class="wrap">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="search" placeholder="搜索提示词…" aria-label="搜索提示词" />
      </label>
    `,this.input=e.querySelector("input"),this.input.value=u().q,this.input.addEventListener("input",t=>{const o=t.target.value,{sel:n,start:s}=u();g({q:o,start:o?!1:s,sel:o?null:n})}),this.unsub=f(()=>{this.input&&this.input.value!==u().q&&(this.input.value=u().q)})}disconnectedCallback(){this.unsub?.()}}customElements.define("ccpw-search",Y);const J=["understand","plan","prototype","build","test","refactor","review","steer","debug","git","release","data","automate","pm","design","docs","marketing","security","ops"];class Q extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host { display: block; }
        .bar { display: flex; flex-wrap: wrap; row-gap: 8px; column-gap: 6px; align-items: center; }
        button {
          padding: 5px 11px; border: 1px solid var(--ccpw-border);
          border-radius: 999px; background: var(--ccpw-surface);
          color: var(--ccpw-text-2); font-size: 12.8px;
          transition: all 160ms;
        }
        button:hover { background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent-border); color: var(--ccpw-accent); }
        button.on { background: var(--ccpw-accent); border-color: var(--ccpw-accent); color: var(--ccpw-accent-ink); font-weight: 600; }
        button.on:hover { filter: brightness(1.06); color: var(--ccpw-accent-ink); }
        button.start { color: var(--ccpw-accent); border-color: var(--ccpw-accent-border); }
        button.start.on { color: var(--ccpw-accent-ink); }
        .sep { width: 1px; height: 18px; background: var(--ccpw-border); margin: 0 4px; }
        .clear { color: var(--ccpw-text-3); font-size: 12.5px; border-style: dashed; }
      </style>
      <div class="bar" part="bar"></div>
    `,this.render(),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot.querySelector(".bar"),t=u(),o=window.__ccpwCatalog,n=c=>o?.taxonomy.tagLabels[c]??c,s=document.createElement("button");s.className=`start${t.start?" on":""}`,s.textContent="★ 新手入门",s.addEventListener("click",()=>g({start:!t.start,sel:null,q:""})),e.replaceChildren(s);const i=document.createElement("span");i.className="sep",e.appendChild(i);for(const c of J){const p=document.createElement("button");p.className=t.sel===c?"on":"",p.textContent=n(c),p.addEventListener("click",()=>g({sel:t.sel===c?null:c,start:!1})),e.appendChild(p)}if(t.start||t.sel||t.q){const c=document.createElement("button");c.className="clear",c.textContent="清除",c.addEventListener("click",()=>g({start:!0,sel:null,q:""})),e.appendChild(c)}}}customElements.define("ccpw-tag-bar",Q);class Z extends HTMLElement{prompt;open=!1;unsub;copied=!1;copyTimer;static get observedAttributes(){return["prompt"]}set promptData(e){this.prompt=e,this.render()}get promptData(){return this.prompt}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.prompt&&this.render(),document.addEventListener("ccpw:overrides-reset",this.handleOverridesReset)}attributeChangedCallback(){}disconnectedCallback(){this.unsub?.(),this.copyTimer&&clearTimeout(this.copyTimer),document.removeEventListener("ccpw:overrides-reset",this.handleOverridesReset)}handleOverridesReset=()=>this.render();toggle(){this.open=!this.open,this.render()}async copy(e){try{await navigator.clipboard.writeText(e)}catch{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select(),document.execCommand("copy"),document.body.removeChild(t)}this.copied=!0,this.render(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copied=!1,this.render()},1600)}onSlotChange(e,t){const o=u().overrides[this.prompt.id]??{},n={...o.slots??this.prompt.slots??{},[e]:t},s={...o,slots:n};_(this.prompt.id,s),g({overrides:{...u().overrides,[this.prompt.id]:s}})}restore(){j(this.prompt.id);const e={...u().overrides};delete e[this.prompt.id],g({overrides:e}),document.dispatchEvent(new CustomEvent("ccpw:overrides-reset"))}render(){if(!this.prompt)return;const e=u(),t=window.__ccpwCatalog,o=e.overrides[this.prompt.id],n={...this.prompt.slots??{},...o?.slots??{}},s=t?.taxonomy.sourceLabels[this.prompt.src]??this.prompt.src,i=this.shadowRoot;i.innerHTML=`
      <style>
        :host { display: block; min-width: 0; }
        .card {
          border: 1px solid var(--ccpw-border);
          border-radius: 12px;
          background: var(--ccpw-surface); overflow: hidden;
          padding: 18px 20px;
          box-shadow: var(--ccpw-shadow-sm);
          transition: border-color 180ms, box-shadow 180ms;
          font-family: var(--ccpw-font-sans);
          min-width: 0; overflow-wrap: break-word; word-break: break-word;
        }
        .card:hover { border-color: var(--ccpw-accent-border); box-shadow: var(--ccpw-shadow-md); }
        .card.open { border-color: var(--ccpw-accent-border); box-shadow: var(--ccpw-shadow-md); }
        .head {
          display: flex; align-items: baseline; gap: 12px;
          padding: 4px 6px; margin: -4px -6px;
          border-radius: 8px; transition: background-color 150ms;
        }
        .head:hover { background: var(--ccpw-accent-bg); }
        .title { flex: 1; font-size: 16.5px; font-weight: 600; color: var(--ccpw-text); cursor: pointer; transition: color 150ms; }
        .head:hover .title { color: var(--ccpw-accent); }
        .chip { font-size: 11px; font-weight: 600; padding: 2px 9px; border-radius: 999px; background: var(--ccpw-accent-bg); color: var(--ccpw-accent); border: 1px solid var(--ccpw-accent-border); font-family: var(--ccpw-mono); }
        .preview { display: block; font-family: var(--ccpw-mono); font-size: 13px; color: var(--ccpw-text-3); margin-top: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .body { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--ccpw-border-subtle); }
        .label { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--ccpw-text-4); margin: 12px 0 8px; font-family: var(--ccpw-mono); }
        .prompt-box { display: flex; align-items: flex-start; gap: 10px; padding: 14px 16px; background: var(--ccpw-code-bg); color: var(--ccpw-code-fg); border: 1px solid var(--ccpw-code-border); border-radius: 9px; font-family: var(--ccpw-mono); font-size: 14px; line-height: 1.7; min-width: 0; }
        .prompt-body { flex: 1; min-width: 0; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere; }
        .prompt-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; margin-left: auto; }
        .caret { color: var(--ccpw-code-accent); flex-shrink: 0; line-height: 1.7; }
        .slot {
          display: inline;
          background: rgba(74,222,128,0.16); color: var(--ccpw-code-fg);
          border-bottom: 1.5px dashed var(--ccpw-code-accent); border-radius: 4px 4px 0 0;
          padding: 1px 6px; margin: 0 2px; outline: none;
          font-family: inherit; font-size: inherit;
          white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;
          cursor: text;
          -webkit-box-decoration-break: clone; box-decoration-break: clone;
          transition: background-color 150ms;
        }
        .slot:empty::before { content: attr(data-placeholder); opacity: 0.48; }
        .slot:hover { background: rgba(74,222,128,0.24); }
        .slot:focus { background: rgba(74,222,128,0.30); border-bottom-style: solid; }
        .copy { font-size: 12.5px; padding: 5px 12px; border-radius: 6px; background: var(--ccpw-accent); color: var(--ccpw-accent-ink); border: none; font-weight: 600; transition: filter 150ms; white-space: nowrap; }
        .copy:hover { filter: brightness(1.08); }
        .reset { font-size: 12.5px; padding: 5px 11px; border-radius: 6px; background: none; border: 1px solid rgba(240,244,248,0.22); color: var(--ccpw-code-fg); font-weight: 500; transition: background-color 150ms, border-color 150ms; white-space: nowrap; }
        .reset:hover { background: rgba(255,255,255,0.08); border-color: var(--ccpw-code-accent); }
        .teaches { font-size: 14.5px; color: var(--ccpw-text-2); line-height: 1.65; margin-top: 4px; }
        .next { display: flex; align-items: baseline; gap: 10px; margin: 14px 0 0; padding: 11px 14px; background: var(--ccpw-accent-bg); border: 1px solid var(--ccpw-accent-border); border-radius: 8px; font-size: 14px; color: var(--ccpw-text); }
        .next-label { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ccpw-accent); font-weight: 700; flex-shrink: 0; font-family: var(--ccpw-mono); }
        .src { font-size: 12.5px; color: var(--ccpw-text-4); margin-top: 12px; }
      </style>
      <div class="card ${this.open?"open":""} ccpw-card">
        <button type="button" class="head" style="all:unset; display:flex; align-items:baseline; gap:12px; cursor:pointer; width:100%;">
          <span class="title">${w(this.prompt.title)}</span>
          ${this.prompt.startN?`<span class="chip">新手入门 · ${this.prompt.startN}</span>`:""}
        </button>
        <code class="preview">${w(this.previewPrompt())}</code>
        ${this.open?`
          <div class="body">
            <div class="label">${this.prompt.slots?"填写并复制":"复制这条提示词"}</div>
            <div class="prompt-box">
              <span class="caret">❯</span>
              <div class="prompt-body">${this.renderPromptBody(n)}</div>
              <div class="prompt-actions">
                <button type="button" class="reset">重置</button>
                <button type="button" class="copy">${this.copied?"已复制":"复制"}</button>
              </div>
            </div>
            <div class="label">为什么有效</div>
            <div class="teaches">${w(this.prompt.teaches)}</div>
            ${this.prompt.next?`
              <div class="next">
                <span class="next-label">巩固记忆</span>
                <span>${w(this.prompt.next)}</span>
              </div>
            `:""}
            <div class="src">来源:${w(s)}</div>
          </div>
        `:""}
      </div>
    `,i.querySelector(".head")?.addEventListener("click",()=>this.toggle()),i.querySelector(".copy")?.addEventListener("click",()=>this.copy(this.previewPrompt()));const a=i.querySelector(".preview");i.querySelectorAll(".slot").forEach(l=>{l.addEventListener("input",()=>{const b=(l.textContent??"").replace(/\r?\n/g," ");this.onSlotChange(l.dataset.key,b),a&&(a.textContent=this.previewPrompt())}),l.addEventListener("keydown",b=>{b.key==="Enter"&&b.preventDefault()})}),i.querySelector(".reset")?.addEventListener("click",()=>this.restore())}previewPrompt(){return B(this.prompt,u().overrides[this.prompt.id])}renderPromptBody(e){return this.prompt.prompt.split(/(\{\w+\})/g).map(o=>{const n=o.match(/^\{(\w+)\}$/);if(!n)return w(o);const s=n[1],i=e[s]??"",c=this.prompt.slots?.[s]??s;return`<span class="slot" contenteditable="plaintext-only" role="textbox" spellcheck="false" data-key="${s}" data-placeholder="${w(c)}">${w(i)}</span>`}).join("")}}function w(r){return r.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-prompt-card",Z);class ee extends HTMLElement{unsub;readyUnsub;lastSignature;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host { display: block; }
      .group-h {
        font-size: 12.5px; letter-spacing: 0.08em; text-transform: uppercase;
        color: var(--ccpw-text-4); margin: 36px 0 14px;
        font-family: var(--ccpw-mono);
      }
      .group-h:first-child { margin-top: 4px; }
      .group-h .phase { color: var(--ccpw-text-3); }
      .grid { display: grid; gap: 14px; }
    </style><div class="root"></div>`,this.render(),this.unsub=f(()=>this.render()),document.addEventListener("ccpw:catalog-ready",this.render),this.readyUnsub=()=>document.removeEventListener("ccpw:catalog-ready",this.render)}disconnectedCallback(){this.unsub?.(),this.readyUnsub?.()}render=()=>{const e=this.shadowRoot?.querySelector(".root");if(!e)return;const t=window.__ccpwCatalog;if(!t){e.innerHTML="";return}const o=u(),n=N(t,{q:o.q,sel:o.sel,start:o.start});document.dispatchEvent(new CustomEvent("ccpw:filtered-count",{detail:n.length}));const s=`${o.start}|${n.map(c=>c.id).join(",")}`;if(s===this.lastSignature)return;if(this.lastSignature=s,o.start){const c=Object.assign(document.createElement("div"),{className:"grid"});c.replaceChildren(...n.map((p,a)=>this.renderCard(p,a))),e.replaceChildren(c);return}const i=U(n);e.replaceChildren(...i.flatMap(c=>[Object.assign(document.createElement("div"),{className:"group-h",innerHTML:`<span class="phase">${t.taxonomy.phaseLabels[c.sdlc]}</span> · ${t.taxonomy.catLabels[c.cat]}`}),Object.assign(document.createElement("div"),{className:"grid"})].map((p,a)=>(a===1&&p.replaceChildren(...c.items.map((d,l)=>this.renderCard(d,l))),p))))};renderCard(e,t){const o=document.createElement("ccpw-prompt-card");return o.prompt=e,o.style.animationDelay=`${t*30}ms`,o}}customElements.define("ccpw-prompt-list",ee);const te={system:"◐",light:"☀",dark:"☾"};class oe extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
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
    `,this.render(),e.querySelector("button").addEventListener("click",()=>this.cycle()),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}cycle(){const e=["system","light","dark"],t=u().theme,o=e.indexOf(t);g({theme:e[(o+1)%e.length]})}render(){const e=this.shadowRoot?.querySelector("button");if(!e)return;const t=u().theme;e.textContent=`${te[t]} ${t==="system"?"跟随系统":t==="light"?"亮色":"暗色"}`}}customElements.define("ccpw-theme-toggle",oe);class re extends HTMLElement{unsub;count=0;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host { display: block; }
      .empty {
        padding: 32px; text-align: center; color: var(--ccpw-text-4);
        border: 1px dashed var(--ccpw-border); border-radius: 10px;
        font-family: var(--ccpw-mono);
      }
      :host([hidden]) { display: none; }
    </style><div class="empty"></div>`,document.addEventListener("ccpw:filtered-count",t=>{this.count=t.detail,this.render()}),this.unsub=f(()=>this.render()),this.render()}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot?.querySelector(".empty");if(!e)return;const t=u(),o=window.__ccpwCatalog;this.count===0&&(t.q||t.sel)&&o?(this.removeAttribute("hidden"),e.textContent=t.q?`没有匹配 “${t.q}” 的提示词`:"当前筛选下没有结果"):this.setAttribute("hidden","")}}customElements.define("ccpw-empty-state",re);class ae extends HTMLElement{content;copiedName=null;copyTimer;set data(e){this.content=e,this.copiedName=null,this.render()}get data(){return this.content}connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.content&&this.render()}disconnectedCallback(){this.copyTimer&&clearTimeout(this.copyTimer)}async copy(e,t){try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}this.copiedName=t,this.render(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copiedName=null,this.render()},1600)}render(){if(!this.content)return;const e=this.content,t=this.shadowRoot;t.innerHTML=`
      <style>
        :host { display: block; }
        :host([hidden]) { display: none; }
        .head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 10px; flex-wrap: wrap; }
        h2 { font-size: 24px; font-weight: 650; letter-spacing: -0.02em; color: var(--ccpw-text); margin: 0; }
        .repo-link {
          font-size: 12.5px; color: var(--ccpw-text-3); font-family: var(--ccpw-mono);
          padding: 2px 9px; border-radius: 999px;
          background: var(--ccpw-surface); border: 1px solid var(--ccpw-border);
          text-decoration: none; transition: color 150ms, border-color 150ms;
        }
        .repo-link:hover { color: var(--ccpw-accent); border-color: var(--ccpw-accent-border); }
        .intro {
          font-size: 15px; color: var(--ccpw-text-2); line-height: 1.72;
          margin: 0 0 22px;
        }
        .principle {
          display: flex; align-items: baseline; gap: 10px;
          margin: -4px 0 26px; padding: 14px 16px;
          background: var(--ccpw-accent-bg);
          border: 1px solid var(--ccpw-accent-border);
          border-radius: 10px;
          font-size: 14px; color: var(--ccpw-text); line-height: 1.65; flex-wrap: wrap;
        }
        .principle-label {
          font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase;
          color: var(--ccpw-accent); font-weight: 700; flex-shrink: 0;
          font-family: var(--ccpw-mono);
        }
        .group-label {
          font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ccpw-text-3); margin: 28px 0 12px;
          font-family: var(--ccpw-mono);
        }
        .group-label:first-of-type { margin-top: 0; }
        .cmd-list { display: grid; gap: 12px; }
        .cmd {
          border: 1px solid var(--ccpw-border);
          border-radius: 12px; padding: 18px 20px;
          background: var(--ccpw-surface);
          box-shadow: var(--ccpw-shadow-sm);
          transition: border-color 180ms, box-shadow 180ms;
          min-width: 0; overflow-wrap: break-word; word-break: break-word;
        }
        .cmd:hover { border-color: var(--ccpw-accent-border); box-shadow: var(--ccpw-shadow-md); }
        .cmd-name {
          font-family: var(--ccpw-mono); font-size: 14.5px; font-weight: 650;
          color: var(--ccpw-accent);
        }
        .cmd-desc {
          font-size: 14.2px; color: var(--ccpw-text-2); line-height: 1.65;
          margin-top: 6px;
        }
        .example-box {
          display: flex; align-items: flex-start; gap: 10px;
          margin-top: 12px; padding: 13px 16px;
          background: var(--ccpw-code-bg); color: var(--ccpw-code-fg); border-radius: 9px;
          font-family: var(--ccpw-mono); font-size: 13.5px; line-height: 1.7;
          min-width: 0;
          border: 1px solid var(--ccpw-code-border);
        }
        .example-text {
          flex: 1; min-width: 0;
          white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word;
          outline: none;
        }
        .example-text[contenteditable]:focus {
          box-shadow: inset 0 -1px 0 var(--ccpw-code-accent);
        }
        .example-actions {
          display: flex; align-items: center; gap: 6px; flex-shrink: 0; margin-left: auto;
        }
        .caret { color: var(--ccpw-code-accent); flex-shrink: 0; line-height: 1.7; }
        .slot {
          display: inline;
          background: rgba(74,222,128,0.16); color: var(--ccpw-code-fg);
          border-bottom: 1.5px dashed var(--ccpw-code-accent); border-radius: 4px 4px 0 0;
          padding: 1px 6px; margin: 0 2px; outline: none;
          font-family: inherit; font-size: inherit;
          white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;
          cursor: text;
          -webkit-box-decoration-break: clone; box-decoration-break: clone;
          transition: background-color 150ms;
        }
        .slot:empty::before { content: attr(data-placeholder); opacity: 0.48; }
        .slot:hover { background: rgba(74,222,128,0.24); }
        .slot:focus { background: rgba(74,222,128,0.30); border-bottom-style: solid; }
        .copy {
          font-size: 12px; padding: 5px 12px; border-radius: 6px;
          background: var(--ccpw-accent); color: var(--ccpw-accent-ink); border: none;
          font-weight: 600; transition: filter 150ms; flex-shrink: 0; cursor: pointer;
        }
        .copy:hover { filter: brightness(1.08); }
        .reset {
          font-size: 12px; padding: 5px 11px; border-radius: 6px;
          background: none; border: 1px solid rgba(240,244,248,0.22); color: var(--ccpw-code-fg);
          font-weight: 500; margin-left: auto; flex-shrink: 0; cursor: pointer;
          transition: background-color 150ms, border-color 150ms;
        }
        .reset:hover { background: rgba(255,255,255,0.08); border-color: var(--ccpw-code-accent); }
      </style>
      <div class="head">
        <h2>${h(e.label)}</h2>
        <a class="repo-link" href="${h(e.repoUrl)}" target="_blank" rel="noopener noreferrer">${h(e.repoUrl.replace("https://github.com/","github.com/"))}</a>
      </div>
      <p class="intro">${h(e.intro)}</p>
      ${e.principle?`<div class="principle"><span class="principle-label">核心理念</span><span>${h(e.principle)}</span></div>`:""}
      ${e.install.length?`<div class="group-label">${h(e.groupLabels?.install??"安装命令")}</div><div class="cmd-list">${e.install.map(o=>this.renderCmd(o)).join("")}</div>`:""}
      ${e.skills.length?`<div class="group-label">${h(e.groupLabels?.skills??"Skill 命令")}</div><div class="cmd-list">${e.skills.map(o=>this.renderCmd(o)).join("")}</div>`:""}
      ${e.usage.length?`<div class="group-label">${h(e.groupLabels?.usage??"使用命令")}</div><div class="cmd-list">${e.usage.map(o=>this.renderCmd(o)).join("")}</div>`:""}
    `,t.querySelectorAll(".copy").forEach(o=>{o.addEventListener("click",()=>{const n=o.closest(".example-box"),s=o.dataset.name,c=n.querySelector(".example-text").innerText;this.copy(c,s)})}),t.querySelectorAll(".reset").forEach(o=>{o.addEventListener("click",()=>{const n=o.closest(".example-box"),s=n.querySelectorAll(".slot");if(s.length>0)s.forEach(i=>{i.textContent=i.dataset.default??""});else{const i=n.querySelector(".example-text");i&&(i.textContent=i.dataset.default??"")}})}),t.querySelectorAll(".slot").forEach(o=>{o.addEventListener("keydown",n=>{n.key==="Enter"&&n.preventDefault()})})}renderCmd(e){const t=!!e.example&&/\{[\w-]+\}/.test(e.example);return`
      <div class="cmd">
        <div class="cmd-name">${h(e.name)}</div>
        <div class="cmd-desc">${h(e.description)}</div>
        ${e.example?`
          <div class="example-box">
            <span class="caret">❯</span>
            <code class="example-text" ${t?"":`contenteditable="plaintext-only" spellcheck="false" data-default="${h(e.example)}"`}>${this.renderExampleBody(e)}</code>
            <div class="example-actions">
              <button type="button" class="reset">重置</button>
              <button type="button" class="copy" data-name="${h(e.name)}">${this.copiedName===e.name?"已复制":"复制"}</button>
            </div>
          </div>
        `:""}
      </div>
    `}renderExampleBody(e){return e.example.split(/(\{[\w-]+\})/g).map(o=>{const n=o.match(/^\{([\w-]+)\}$/);if(!n)return h(o);const s=n[1],i=e.slots?.[s]??"";return`<span class="slot" contenteditable="plaintext-only" role="textbox" spellcheck="false" data-key="${h(s)}" data-default="${h(i)}" data-placeholder="${h(s)}">${h(i)}</span>`}).join("")}}function h(r){return r.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-section-content",ae);class ne extends HTMLElement{data=null;loading=!1;loadError=null;activeLayer="";query="";stage="";source="";allExpanded=!1;copiedIndex=null;copyTimer;editedPrompts=new Map;connectedCallback(){this.shadowRoot||this.attachShadow({mode:"open"}),this.renderShell()}disconnectedCallback(){this.copyTimer&&clearTimeout(this.copyTimer)}async ensureLoaded(){if(!(this.data||this.loading)){this.loading=!0,this.loadError=null,this.renderList();try{const e=await fetch("./engineering-prompts.json");if(!e.ok)throw new Error(`HTTP ${e.status}`);this.data=await e.json(),this.renderShell()}catch(e){this.loadError=e instanceof Error?e.message:"加载失败",this.renderList()}finally{this.loading=!1}}}async copyPrompt(e,t){try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.style.position="fixed",o.style.opacity="0",document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}this.copiedIndex=t,this.syncCopyButtons(),this.copyTimer&&clearTimeout(this.copyTimer),this.copyTimer=window.setTimeout(()=>{this.copiedIndex=null,this.syncCopyButtons()},1600)}syncCopyButtons(){const e=this.shadowRoot;e&&e.querySelectorAll(".copy-btn").forEach(t=>{const o=Number(t.dataset.index),n=this.copiedIndex===o;t.textContent=n?"已复制 ✓":"复制提示词",t.classList.toggle("copied",n)})}renderShell(){const e=this.shadowRoot;if(!e)return;const t=this.data?.items.filter(a=>a.source==="x").length??74,o=this.data?.items.filter(a=>a.source==="github").length??26,n=this.data?.layers??[];e.innerHTML=`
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
          border: 1px solid var(--ccpw-border);
          border-radius: 12px; padding: 18px 20px;
          background: var(--ccpw-surface);
          box-shadow: var(--ccpw-shadow-sm);
          transition: border-color 180ms, box-shadow 180ms;
          min-width: 0;
        }
        .card:hover { border-color: var(--ccpw-accent-border); box-shadow: var(--ccpw-shadow-md); }
        .card-top {
          display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;
        }
        .badges { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
        .num {
          font-family: var(--ccpw-mono); font-size: 12px; font-weight: 600; color: var(--ccpw-text-4);
        }
        .pill {
          font-size: 11.5px; padding: 2px 8px; border-radius: 999px;
          background: var(--ccpw-surface-2); color: var(--ccpw-text-2);
          border: 1px solid var(--ccpw-border);
        }
        .pill-layer {
          color: var(--ccpw-accent); background: var(--ccpw-accent-bg); border-color: var(--ccpw-accent-border);
          font-family: var(--ccpw-mono); font-weight: 600;
        }
        .pill-github {
          color: var(--ccpw-accent-2);
        }
        .card-actions {
          display: flex; align-items: center; gap: 6px; flex-shrink: 0;
        }
        .reset-btn {
          font: inherit; font-size: 12px; font-weight: 500;
          padding: 4px 10px; border-radius: 6px;
          background: transparent; color: var(--ccpw-text-3);
          border: 1px solid var(--ccpw-border); cursor: pointer; white-space: nowrap;
          transition: color 150ms, border-color 150ms, background-color 150ms;
        }
        .reset-btn:hover { color: var(--ccpw-accent); border-color: var(--ccpw-accent-border); background: var(--ccpw-accent-bg); }
        .copy-btn {
          font: inherit; font-size: 12px; font-weight: 600;
          padding: 5px 12px; border-radius: 6px;
          background: var(--ccpw-accent); color: var(--ccpw-accent-ink);
          border: none; cursor: pointer; white-space: nowrap; flex-shrink: 0;
          transition: filter 150ms;
        }
        .copy-btn:hover { filter: brightness(1.08); }
        .copy-btn.copied { filter: brightness(0.92); }
        .card-title {
          margin: 10px 0 10px; font-size: 15.8px; font-weight: 600; color: var(--ccpw-text);
          line-height: 1.45;
        }
        .prompt-box {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 13px 15px; border-radius: 9px;
          background: var(--ccpw-code-bg); color: var(--ccpw-code-fg);
          border: 1px solid var(--ccpw-code-border);
        }
        .caret { color: var(--ccpw-code-accent); font-family: var(--ccpw-mono); flex-shrink: 0; line-height: 1.72; }
        .prompt-text {
          margin: 0; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;
          font-family: var(--ccpw-font-sans); font-size: 13.8px; line-height: 1.72;
          color: var(--ccpw-code-fg); flex: 1; min-width: 0;
          outline: none;
        }
        .prompt-text:focus { box-shadow: inset 0 -1px 0 var(--ccpw-code-accent); }
        .slot {
          display: inline;
          background: rgba(74, 222, 128, 0.16); color: var(--ccpw-code-fg);
          border-bottom: 1.5px dashed var(--ccpw-code-accent); border-radius: 4px 4px 0 0;
          padding: 1px 6px; margin: 0 2px; outline: none;
          white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;
          cursor: text;
          -webkit-box-decoration-break: clone; box-decoration-break: clone;
          transition: background-color 150ms;
        }
        .slot:empty::before { content: attr(data-placeholder); opacity: 0.48; }
        .slot:hover { background: rgba(74, 222, 128, 0.24); }
        .slot:focus { background: rgba(74, 222, 128, 0.30); border-bottom-style: solid; }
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
        <p class="intro">面向全栈研发的 100 条高信噪比提示词与对话方式（每层 20 条），覆盖 ${t} 条 X 高赞原帖与 ${o} 条 GitHub 高星工程仓库。全部中文模板与原文摘录均已离线内置，无需访问 X 即可阅读与一键复制。</p>
      </div>
      <div class="layer-tabs" role="tablist" aria-label="按五层 Engineering 筛选">
        <button type="button" class="tab ${this.activeLayer===""?"active":""}" data-layer="">
          <span class="tab-code">全部五层</span>
          <span class="tab-sub">完整 100 条</span>
        </button>
        ${n.map(a=>`
          <button type="button" class="tab ${this.activeLayer===a.id?"active":""}" data-layer="${a.id}">
            <span class="tab-code">${m(a.code)}</span>
            <span class="tab-sub">${m(a.zh)} · 20</span>
          </button>
        `).join("")}
      </div>
      <div class="controls">
        <input type="search" id="eh-query" placeholder="搜索关键词：Playwright、Worktree、Ralph、SQL、CLAUDE.md、HITL..." value="${m(this.query)}" />
        <select id="eh-stage" aria-label="按研发环节筛选">
          <option value="">全部研发环节</option>
          ${["需求与架构","前端与交互","后端与数据","排障与重构","测试与验收","交付与编排"].map(a=>`<option value="${a}" ${this.stage===a?"selected":""}>${a}</option>`).join("")}
        </select>
        <select id="eh-source" aria-label="按来源筛选">
          <option value="">全部来源（100）</option>
          <option value="x" ${this.source==="x"?"selected":""}>仅 X 原帖（${t}）</option>
          <option value="github" ${this.source==="github"?"selected":""}>仅 GitHub（${o}）</option>
        </select>
        <button type="button" id="eh-toggle-orig" class="toggle-btn">${this.allExpanded?"收起全部原文":"展开全部原文"}</button>
      </div>
      <div class="status-row">
        <span id="eh-count">加载中...</span>
        <span>离线内置原文 · 2026-12-03 核验</span>
      </div>
      <div id="eh-list"></div>
    `,e.querySelectorAll(".tab").forEach(a=>{a.addEventListener("click",()=>{this.activeLayer=a.dataset.layer||"",e.querySelectorAll(".tab").forEach(d=>d.classList.toggle("active",d===a)),this.renderList()})});const s=e.getElementById("eh-query");s.addEventListener("input",()=>{this.query=s.value,this.renderList()});const i=e.getElementById("eh-stage");i.addEventListener("change",()=>{this.stage=i.value,this.renderList()});const c=e.getElementById("eh-source");c.addEventListener("change",()=>{this.source=c.value,this.renderList()});const p=e.getElementById("eh-toggle-orig");p.addEventListener("click",()=>{this.allExpanded=!this.allExpanded,p.textContent=this.allExpanded?"收起全部原文":"展开全部原文",e.querySelectorAll("details.orig").forEach(a=>{a.open=this.allExpanded})}),this.renderList()}renderList(){const e=this.shadowRoot;if(!e)return;const t=e.getElementById("eh-list"),o=e.getElementById("eh-count");if(!t||!o)return;if(this.loadError){o.textContent="加载失败",t.innerHTML=`<div class="empty">加载五层工程提示词失败：${m(this.loadError)}</div>`;return}if(!this.data){o.textContent="正在加载 100 条提示词...",t.innerHTML='<div class="empty">正在加载五层工程提示词数据...</div>';return}const n=this.query.trim().toLowerCase().replace(/^@/,""),s=this.data.items.filter(a=>!(this.activeLayer&&a.layer!==this.activeLayer||this.stage&&a.stage!==this.stage||this.source&&a.source!==this.source||n&&!`${a.index} ${a.layer} ${a.stage} ${a.title} ${a.prompt} ${a.why} ${a.srcBadge} ${a.original}`.toLowerCase().includes(n)));if(o.textContent=`显示 ${s.length} / ${this.data.items.length} 条`,s.length===0){t.innerHTML='<div class="empty">没有匹配的条目，请换个关键词或清空筛选条件。</div>';return}const i=new Map;for(const a of s){const d=i.get(a.layer)??[];d.push(a),i.set(a.layer,d)}const c=this.data.layers.filter(a=>i.has(a.id)).map(a=>{const d=i.get(a.id);return`
          <section class="group">
            <div class="group-head">
              <div class="group-title">
                <span class="group-code">${m(a.code)}</span>
                <h3>${m(a.name)} · ${m(a.zh)}</h3>
                <span class="group-count">${d.length} 条</span>
              </div>
              <p class="group-desc">${m(a.desc)}</p>
            </div>
            <div class="cards">
              ${d.map(l=>`
                <article class="card">
                  <div class="card-top">
                    <div class="badges">
                      <span class="num">#${String(l.index).padStart(3,"0")}</span>
                      <span class="pill pill-layer">${m(a.code)}</span>
                      <span class="pill">${m(l.stage)}</span>
                      <span class="pill ${l.source==="github"?"pill-github":""}">${m(l.srcBadge)}</span>
                    </div>
                    <div class="card-actions">
                      <button type="button" class="reset-btn" data-index="${l.index}">重置</button>
                      <button type="button" class="copy-btn ${this.copiedIndex===l.index?"copied":""}" data-index="${l.index}">${this.copiedIndex===l.index?"已复制 ✓":"复制提示词"}</button>
                    </div>
                  </div>
                  <h4 class="card-title">${m(l.title)}</h4>
                  <div class="prompt-box">
                    <span class="caret">❯</span>
                    <div class="prompt-text" contenteditable="plaintext-only" spellcheck="false" data-index="${l.index}">${this.renderEditablePrompt(l.index,l.prompt)}</div>
                  </div>
                  <p class="why"><strong>工程要点：</strong>${m(l.why)}</p>
                  <details class="orig" ${this.allExpanded?"open":""}>
                    <summary>查看原文摘录与出处（离线内置）</summary>
                    <div class="orig-body">
                      <p class="orig-meta">${m(l.srcMeta)} · <a href="${m(l.srcUrl)}" target="_blank" rel="noopener noreferrer">打开原始链接 ↗</a></p>
                      <blockquote class="orig-quote">${m(l.original)}</blockquote>
                    </div>
                  </details>
                </article>
              `).join("")}
            </div>
          </section>
        `}).join("");t.innerHTML=c;const p=new Map(s.map(a=>[a.index,a]));t.querySelectorAll(".prompt-text").forEach(a=>{a.addEventListener("input",()=>{const d=Number(a.dataset.index);this.editedPrompts.set(d,a.innerText)})}),t.querySelectorAll(".reset-btn").forEach(a=>{a.addEventListener("click",()=>{const d=Number(a.dataset.index),l=p.get(d);if(!l)return;this.editedPrompts.delete(d);const x=a.closest(".card")?.querySelector(".prompt-text");x&&(x.innerHTML=this.renderEditablePrompt(d,l.prompt))})}),t.querySelectorAll(".copy-btn").forEach(a=>{a.addEventListener("click",()=>{const d=Number(a.dataset.index),b=a.closest(".card")?.querySelector(".prompt-text"),x=b?b.innerText:p.get(d)?.prompt??"";x&&this.copyPrompt(x,d)})})}renderEditablePrompt(e,t){const o=this.editedPrompts.get(e);return o!==void 0?m(o):t.split(/(\[[^\]\n]{1,40}\])/g).map(n=>{const s=n.match(/^\[([^\]\n]{1,40})\]$/);if(!s)return m(n);const i=s[1];return`<span class="slot" data-placeholder="${m(i)}">${m(i)}</span>`}).join("")}}function m(r){return r.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}customElements.define("ccpw-engineering-handbook",ne);const I=[{label:"核心提示与模式",items:[{id:"prompts",label:"官方 52 提示词"},{id:"engineering-100",label:"五层工程 100 问"},{id:"plan-mode",label:"规划与自主模式"}]},{label:"工程实战配置",items:[{id:"rules",label:"精选 Rules (L2)"},{id:"hooks",label:"确定性 Hooks (L3)"},{id:"skills-top",label:"高频 Skills 精选"}]},{label:"开源框架选型",items:[{id:"framework-guide",label:"框架选型对比"},{id:"mattpocock",label:"Matt Pocock Skills"},{id:"comet",label:"Comet"},{id:"superpowers",label:"Superpowers"},{id:"openspec",label:"OpenSpec"},{id:"ecc",label:"ECC"},{id:"gstack",label:"gstack"}]}];function se(r){return I.flatMap(e=>e.items).find(e=>e.id===r)}class ie extends HTMLElement{unsub;connectedCallback(){const e=this.attachShadow({mode:"open"});e.innerHTML=`
      <style>
        :host {
          display: block;
          position: sticky;
          top: 84px;
          max-height: calc(100vh - 104px);
          overflow-y: auto;
          padding-right: 16px;
          border-right: 1px solid var(--ccpw-border-subtle);
        }
        nav { display: flex; flex-direction: column; gap: 22px; }
        .group-label {
          padding: 0 10px;
          margin-bottom: 6px;
          font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          color: var(--ccpw-text-4); font-family: var(--ccpw-mono);
        }
        .group-items { display: flex; flex-direction: column; gap: 2px; }
        button {
          position: relative;
          display: block; width: 100%; text-align: left;
          padding: 8px 12px; border-radius: 8px;
          color: var(--ccpw-text-2); font-size: 13.8px;
          transition: background-color 150ms, color 150ms;
          background: none; border: none; cursor: pointer; font-family: inherit;
        }
        button:hover { background: var(--ccpw-surface-2); color: var(--ccpw-text); }
        button.active {
          background: var(--ccpw-accent-bg);
          color: var(--ccpw-accent);
          font-weight: 600;
        }
        button.active::before {
          content: '';
          position: absolute;
          left: 0; top: 7px; bottom: 7px; width: 3px;
          border-radius: 2px;
          background: var(--ccpw-accent);
        }
        @media (max-width: 820px) {
          :host {
            position: fixed; left: 0; top: 0; height: 100%; max-height: 100vh; width: 256px;
            padding: 20px 16px; background: var(--ccpw-surface);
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
    `,this.render(),this.unsub=f(()=>this.render())}disconnectedCallback(){this.unsub?.()}render(){const e=this.shadowRoot.querySelector("nav"),t=u();this.classList.toggle("open",t.sidebarOpen),e.replaceChildren(...I.map(o=>{const n=document.createElement("div"),s=document.createElement("div");s.className="group-label",s.textContent=o.label;const i=document.createElement("div");return i.className="group-items",i.replaceChildren(...o.items.map(c=>{const p=document.createElement("button");return p.type="button",p.textContent=c.label,p.className=t.activeSection===c.id?"active":"",p.addEventListener("click",()=>{g({activeSection:c.id,sidebarOpen:!1})}),p})),n.replaceChildren(s,i),n}))}}customElements.define("ccpw-sidebar-nav",ie);const ce={id:"openspec",label:"OpenSpec",repoUrl:"https://github.com/Fission-AI/openspec",intro:'OpenSpec 是一个面向 AI 编码助手的 spec-driven development（规格驱动开发）框架，核心目标是让人类与 AI 在动手写代码之前就对"要构建什么"达成一致。它在需求和实现之间加入一层轻量的规格（spec）文档，通过 proposal、design、tasks 等制品固化共识，从而降低 AI 辅助编码中常见的方向跑偏和返工问题。框架同时提供 CLI 工具，以及一组面向 Claude Code 等受支持 AI 工具的配套斜杠命令，覆盖从探索思路、提出变更、编写规格与任务、实施代码到同步规格与归档的完整工作流。',install:[{name:"npm install -g @fission-ai/openspec@latest",description:"全局安装 OpenSpec 命令行工具，供后续在项目中运行 openspec init 等命令。",example:"npm install -g @fission-ai/openspec@latest"},{name:"openspec init",description:"在项目目录中初始化 OpenSpec，生成目录结构并为指定的 AI 工具（如 Claude、Cursor 等）配置集成。",example:"openspec init [path] [--tools <list>] [--force] [--profile <profile>]"},{name:"openspec update",description:"在 CLI 升级后刷新 AI 助手的指令文件，确保 slash 命令保持最新版本。",example:"openspec update [path] [--force]"}],skills:[{name:"/opsx:propose",description:"一步创建新的 change，并同时生成 proposal、design、tasks 等规划制品。",example:"/opsx:propose {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:explore",description:"在不创建正式 change 的前提下探索想法、权衡方案、澄清需求。",example:"/opsx:explore {topic}",slots:{topic:"移动端鉴权方案的技术选型"}},{name:"/opsx:apply",description:"按照 change 中的 tasks.md 逐项实施代码，并勾选已完成的任务。",example:"/opsx:apply {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:sync",description:"将某个 change 的 delta spec 合并进主 spec，而不归档该 change。",example:"/opsx:sync {change-name}",slots:{"change-name":"add-dark-mode"}},{name:"/opsx:archive",description:"归档已完成的 change，完成收尾并移入归档目录。",example:"/opsx:archive {change-name}",slots:{"change-name":"add-dark-mode"}}],usage:[{name:"openspec list",description:"列出当前项目中的所有 change（变更提案）或已归档的 spec（规格）。",example:"openspec list [--specs] [--changes] [--sort <order>] [--json]"},{name:"openspec show",description:"查看某个 change 或 spec 的详细内容，包括 delta（增量变更）和场景（scenarios）。",example:"openspec show {item-name} [--type <type>] [--deltas-only]",slots:{"item-name":"add-dark-mode"}},{name:"openspec validate",description:"检查 change 或 spec 文件是否存在结构性问题，可用于本地校验或 CI 流水线。",example:"openspec validate --all --strict"},{name:"openspec archive",description:"将已完成的 change 归档，把其规格变更合并进主 spec 并移动到归档目录。",example:"openspec archive {change-name} -y",slots:{"change-name":"add-dark-mode"}},{name:"openspec view",description:"打开交互式仪表盘，浏览项目中所有 change 与 spec 的整体状态。",example:"openspec view"}]},le={id:"superpowers",label:"Superpowers",repoUrl:"https://github.com/obra/superpowers",intro:"Superpowers 是一套面向编码 Agent 的完整软件开发方法论，以一组可组合的 Skill（技能）和配套的启动指令为基础构建。它解决的核心问题是：Agent 拿到需求后往往直接开始写代码，跳过澄清、设计和验证环节，导致返工和跑偏。Superpowers 让 Agent 先通过提问理清真实诉求，再分段展示设计供确认，随后拆解为可执行的实施计划，最后以测试驱动、分阶段评审的方式落地。这些 Skill 会根据上下文自动触发，无需手动调用，目前支持 Claude Code、Cursor、Codex 等多种编码 Agent 平台。",install:[{name:"/plugin install superpowers@claude-plugins-official",description:"通过 Claude Code 官方插件市场直接安装 Superpowers，该市场已预先配置，无需额外注册。",example:"/plugin install superpowers@claude-plugins-official"},{name:"/plugin marketplace add obra/superpowers-marketplace",description:"注册 Superpowers 的 GitHub 市场，作为官方市场之外的备用安装源。",example:"/plugin marketplace add obra/superpowers-marketplace"},{name:"/plugin install superpowers@superpowers-marketplace",description:"在注册 Superpowers 市场后，从该市场安装插件。",example:"/plugin install superpowers@superpowers-marketplace"}],skills:[{name:"brainstorming",description:"在写代码之前通过苏格拉底式提问打磨想法，探索多种方案并分段展示设计文档供确认。",example:"/brainstorming {request}",slots:{request:"头脑风暴一下这个功能该怎么设计，先别写代码"}},{name:"writing-plans",description:"在设计通过确认后，把工作拆解成每个 2-5 分钟即可完成的任务，每个任务包含确切文件路径和验证步骤。",example:"/writing-plans {request}",slots:{request:"设计已经确认，写一份详细的实施计划"}},{name:"using-git-worktrees",description:"为任务创建隔离的新分支工作区，执行项目初始化并确认测试基线干净。",example:"/using-git-worktrees {request}",slots:{request:"给这个任务创建一个独立的 git worktree 工作区"}},{name:"subagent-driven-development",description:'为每个任务派发全新的子 Agent 执行，并进行"规格符合性"与"代码质量"两阶段评审。',example:"/subagent-driven-development {request}",slots:{request:"这些任务分别派新的子任务去做，做完了互相检查一下再定"}},{name:"executing-plans",description:"按批次执行实施计划，并在关键节点暂停等待确认后再继续。",example:"/executing-plans {request}",slots:{request:"按计划批量执行任务，每批结束后等我确认"}},{name:"test-driven-development",description:"强制执行 RED-GREEN-REFACTOR 循环：先写失败的测试，再写最小实现使其通过，最后重构。",example:"/test-driven-development {request}",slots:{request:"用测试驱动开发的方式实现这个功能"}},{name:"systematic-debugging",description:"遇到 bug 或测试失败时，按四阶段流程定位根因，而不是凭猜测直接改代码。",example:"/systematic-debugging {request}",slots:{request:"这个测试一直失败，系统性排查根因"}},{name:"verification-before-completion",description:"在声称修复完成或功能可用之前，先运行验证命令确认实际结果，而非仅凭断言。",example:"/verification-before-completion {request}",slots:{request:"先验证这个修复是否真的生效，再确认完成"}},{name:"requesting-code-review",description:"在任务之间发起代码评审，对照计划检查实现，按严重程度上报问题，致命问题会阻塞后续进度。",example:"/requesting-code-review {request}",slots:{request:"这个任务做完了，发起一次代码评审"}},{name:"receiving-code-review",description:"收到代码评审反馈后，按规范流程逐条核实并落实修改，而不是不加甄别地全盘接受。",example:"/receiving-code-review {request}",slots:{request:"收到这些评审意见了，逐条处理"}},{name:"finishing-a-development-branch",description:"任务全部完成后确认测试通过，并给出合并、发 PR、保留或丢弃分支等选项，同时清理工作区。",example:"/finishing-a-development-branch {request}",slots:{request:"所有任务都完成了，收尾这个开发分支"}},{name:"writing-skills",description:"按照最佳实践创建或修改 Skill，包含配套的测试方法论。",example:"/writing-skills {request}",slots:{request:"帮我按最佳实践写一个新技能，包含测试"}},{name:"dispatching-parallel-agents",description:"当存在 2 个以上互不依赖、没有共享状态的独立任务时，同时派发多个子 Agent 并行处理，而不是逐个排队执行。",example:"/dispatching-parallel-agents {request}",slots:{request:"这几个模块的问题各自独立，分别开子任务并行处理"}},{name:"using-superpowers",description:"整个 Skill 体系的入口：在响应任何请求之前，先检查并调用相关的技能，而不是直接动手处理。",example:"/using-superpowers {request}",slots:{request:"开始这个任务之前，先看看有没有相关技能可以用"}}],usage:[]},pe={id:"ecc",label:"ECC",repoUrl:"https://github.com/affaan-m/ecc",intro:"ECC 是一套面向 AI 编程 agent 的 harness 性能优化系统，以 Claude Code 插件为主要发行形式，同时兼容 Cursor、OpenCode、Codex、GitHub Copilot 等多种 agent harness。它打包了 agents、skills、hooks、rules、MCP 配置和历史命令 shim，覆盖功能规划、TDD 开发、代码评审、安全扫描、持续学习（instinct）和多 agent 编排等工作流，用于提升日常 agentic 开发的效率与可靠性。项目源自作者 10 个多月的真实产品开发实践。",install:[{name:"/plugin marketplace add",description:"将 ECC 仓库添加为 Claude Code 的插件市场来源。",example:"/plugin marketplace add https://github.com/affaan-m/ECC"},{name:"/plugin install ecc@ecc",description:"从已添加的市场安装 ECC 插件，获取全部 commands、agents、skills 和 hooks。",example:"/plugin install ecc@ecc"},{name:"./install.sh --profile",description:"按 profile（minimal/core/full）用安装脚本部署 ECC 的 agents、skills、hooks 和 rules。",example:"./install.sh --profile minimal --target claude"}],skills:[{name:"/security-scan",description:"对 agent、hook、MCP、权限和密钥暴露面运行 AgentShield 扫描，输出分级修复清单，加 --fix 可自动修复标记为安全的问题。",example:"/security-scan"}],usage:[{name:"/ecc:plan",description:"在动手写代码前生成分阶段实现方案，由 planner agent 产出并等待你确认后才继续。",example:'/ecc:plan "{description}"',slots:{description:"Add user authentication with OAuth"}},{name:"/code-review",description:"由 code-reviewer agent 对本地改动或 GitHub PR 做代码质量与安全评审，CRITICAL/HIGH 问题作为阻断项。",example:"/code-review"},{name:"/build-fix",description:"由 build-error-resolver agent 自动检测构建工具，逐个用最小改动修复构建与类型错误。",example:"/build-fix"},{name:"/refactor-clean",description:"由 refactor-cleaner agent 检测死代码，逐项删除并在每次删除后跑测试验证。",example:"/refactor-clean"},{name:"/test-coverage",description:"分析测试覆盖率缺口并生成补充测试，目标覆盖率 80% 以上。",example:"/test-coverage"},{name:"/instinct-status",description:"查看项目与全局范围内已学习到的 instinct 及其置信度。",example:"/instinct-status"},{name:"/instinct-import",description:"从文件或 URL 导入他人分享的 instinct 集合。",example:"/instinct-import {file}",slots:{file:"team-instincts.yaml"}},{name:"/instinct-export",description:"将项目或全局范围内已学习到的 instinct 导出为可分享的 YAML 文件。",example:"/instinct-export"},{name:"/evolve",description:"分析 instinct 之间的关联，演化为可复用的 command、skill 或 agent。",example:"/evolve"},{name:"/skill-create",description:"分析本地 git 历史提取编码规范并生成 SKILL.md，加 --instincts 可同时生成 continuous-learning-v2 所需的 instinct。",example:"/skill-create --instincts"},{name:"npx ecc consult",description:"按关键词在 ECC 组件库中查询匹配的 profile、skill 等，返回预览与安装命令。",example:'npx ecc consult "{keyword}" --target claude',slots:{keyword:"security reviews"}},{name:"npx ecc-agentshield scan",description:"独立运行 AgentShield 安全扫描；--fix 自动修复安全问题，--opus --stream 启用 Red/Blue/Auditor 三 agent 深度分析。",example:"npx ecc-agentshield scan --fix"},{name:"node scripts/ecc.js doctor",description:"诊断本地 ECC 安装状态是否存在问题，配合 list-installed 和 repair 使用。",example:"node scripts/ecc.js doctor"},{name:"node scripts/uninstall.js",description:"卸载 ECC 管理的文件；先用 --dry-run 预览将被删除的内容，确认无误后再正式执行。",example:"node scripts/uninstall.js --dry-run"}]},de={id:"gstack",label:"gstack",repoUrl:"https://github.com/garrytan/gstack",intro:'gstack 是由 Y Combinator 总裁兼 CEO Garry Tan 开源的工具包，把 Claude Code 变成一支虚拟工程团队：CEO、设计师、工程经理、发布工程师、QA 负责人、安全官、iOS 测试员等角色，全部通过 slash 命令调用。项目宣传语称其为"23 个专职角色和 8 个强力工具"，但仓库实际收录的技能已随版本迭代增长到 45 个。它想解决的是 AI 辅助开发中常见的问题：缺乏角色结构、规划/构建/评审/测试/发布各环节工作流碎片化、AI 生成代码缺少人工把关，以及跨会话的知识丢失。其核心理念是"配备合适工具的单人开发者能比传统团队跑得更快"。',install:[{name:"git clone gstack",description:"克隆仓库到 ~/.claude/skills 并运行安装脚本，一次性完成安装。",example:"git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup"},{name:"./setup --host",description:"为 Claude Code 之外的其他 AI 编程平台安装 gstack（支持 cursor、opencode、codex 等）。",example:"./setup --host {host}",slots:{host:"cursor"}}],skills:[{name:"office-hours",description:"通过一系列逼问式问题，对产品想法进行深度质询。",example:"/office-hours"},{name:"plan-ceo-review",description:"以 CEO 视角对计划的战略范围提出挑战（支持 4 种模式）。",example:"/plan-ceo-review"},{name:"plan-eng-review",description:"对计划的架构设计、数据流和边界情况进行工程评审。",example:"/plan-eng-review"},{name:"plan-design-review",description:"按设计维度对计划进行 0-10 分的评审打分。",example:"/plan-design-review"},{name:"plan-devex-review",description:"以交互方式评审计划的开发者体验（DevEx）。",example:"/plan-devex-review"},{name:"devex-review",description:"实测开发者上手体验：走查文档、体验新手引导流程并截图报错，与 plan-devex-review 的评分做对比。",example:"/devex-review"},{name:"autoplan",description:"自动依次运行 CEO、设计、工程三项评审。",example:"/autoplan"},{name:"design-consultation",description:"从零开始生成一套完整的设计系统。",example:"/design-consultation"},{name:"design-shotgun",description:"一次性生成 4-6 个 AI 视觉稿变体供挑选。",example:"/design-shotgun"},{name:"design-html",description:"将视觉稿转换为可用于生产环境的 HTML/CSS。",example:"/design-html"},{name:"design-review",description:"对实际界面进行实时设计审查并自动修复问题。",example:"/design-review"},{name:"diagram",description:"把自然语言描述转换成可编辑的图表（mermaid/excalidraw）。",example:"/diagram"},{name:"make-pdf",description:"将 Markdown 转换为可发布质量的 PDF/DOCX/HTML 文档。",example:"/make-pdf"},{name:"review",description:"以资深工程师视角对代码进行审查。",example:"/review"},{name:"codex",description:"向 OpenAI Codex CLI 请求第二意见。",example:"/codex"},{name:"investigate",description:"对问题进行系统化的根因排查。",example:"/investigate"},{name:"spec",description:"把模糊的意图转化为可执行的规格说明。",example:"/spec"},{name:"qa",description:"打开真实浏览器查找并修复 bug，支持自动化测试。",example:"/qa {url}",slots:{url:"https://staging.myapp.com"}},{name:"qa-only",description:"仅报告 bug，不对代码做任何修改。",example:"/qa-only"},{name:"benchmark",description:"基准测量页面加载时间、Core Web Vitals 和资源体积，为每次 PR 提供前后对比。",example:"/benchmark"},{name:"canary",description:"在部署后进行持续监控的巡检循环。",example:"/canary"},{name:"ship",description:"同步主干、运行测试、审计覆盖率并开出 PR。",example:"/ship"},{name:"land-and-deploy",description:"合并 PR 并验证生产环境健康状况。",example:"/land-and-deploy"},{name:"document-release",description:"自动更新所有文档以匹配已发布的代码。",example:"/document-release"},{name:"document-generate",description:"按 Diataxis 框架生成缺失的文档。",example:"/document-generate"},{name:"browse",description:"用真实 Chromium 浏览器进行截图与点击操作（约 100ms 级响应）。",example:"/browse"},{name:"open-gstack-browser",description:"启动带有侧边栏智能体的 GStack 浏览器。",example:"/open-gstack-browser"},{name:"pair-agent",description:"通过共享浏览器实现多个 AI 智能体协同工作。",example:"/pair-agent"},{name:"setup-browser-cookies",description:"从真实 Chrome 会话导入 Cookie。",example:"/setup-browser-cookies"},{name:"learn",description:"管理跨会话积累的经验与模式。",example:"/learn"},{name:"retro",description:"生成每周工程复盘报告。",example:"/retro"},{name:"cso",description:"按 OWASP Top 10 与 STRIDE 模型进行安全审计。",example:"/cso"},{name:"setup-deploy",description:"一次性配置部署平台相关设置。",example:"/setup-deploy"},{name:"setup-gbrain",description:"从零搭建持续可用的知识库（GBrain）。",example:"/setup-gbrain"},{name:"sync-gbrain",description:"将代码库重新索引进知识库。",example:"/sync-gbrain"},{name:"gstack-upgrade",description:"将 gstack 自身更新到最新版本。",example:"/gstack-upgrade"},{name:"careful",description:"在执行 rm、DROP、force-push 等破坏性命令前发出警告。",example:"/careful"},{name:"freeze",description:"将编辑范围锁定在单个目录内。",example:"/freeze"},{name:"guard",description:"同时启用 careful 和 freeze 两种防护。",example:"/guard"},{name:"unfreeze",description:"解除 freeze 设置的目录编辑限制。",example:"/unfreeze"},{name:"ios-qa",description:"通过 USB 使用 CoreDevice 驱动真机 iPhone 进行测试。",example:"/ios-qa"},{name:"ios-fix",description:"在真机 iOS 设备上执行 bug 修复循环。",example:"/ios-fix"},{name:"ios-design-review",description:"按 Apple HIG 规范对 iOS 界面进行设计审查。",example:"/ios-design-review"},{name:"ios-clean",description:"清理 iOS 调试桥的相关状态。",example:"/ios-clean"},{name:"ios-sync",description:"重新同步 iOS 访问器（accessor）。",example:"/ios-sync"}],usage:[{name:"gstack-model-benchmark",description:"独立 CLI，用于跨模型（Claude/GPT/Gemini）性能对比。",example:"gstack-model-benchmark"},{name:"gstack-taste-update",description:"独立 CLI，用于学习并更新设计偏好。",example:"gstack-taste-update"},{name:"gstack-ios-qa-daemon",description:"独立 CLI，作为 Mac 端与 iPhone 通信的代理进程。",example:"gstack-ios-qa-daemon"},{name:"gstack-ios-qa-mint",description:"独立 CLI，用于管理 iOS 设备白名单。",example:"gstack-ios-qa-mint"},{name:"gstack-analytics",description:"独立 CLI，展示个人使用情况仪表盘。",example:"gstack-analytics"},{name:"gstack-config",description:"独立 CLI，用于读写 gstack 的配置项。",example:"gstack-config set {key} {value}",slots:{key:"checkpoint_mode",value:"continuous"}}]},me={id:"comet",label:"Comet",repoUrl:"https://github.com/rpamis/comet",intro:"Comet（@rpamis/comet）是一套面向复杂工程需求的强状态机工作流框架，现支持 Native（Shape → Build → Verify → Archive）与 Classic（Open → Design → Build → Verify → Archive）双轨流程。它通过统一的 Hook Router 在非 Build 阶段硬性拦截代码写入，保证规格对齐、独立只读验收与断点可恢复，并内置 `comet task` 上下文按需投递与项目记忆（`comet knowledge` / `comet memory`）能力，避免长上下文漂移与跳过门禁。",principle:"一个需求只由一个 workflow/change 管理，非 Build 阶段由 Hook Router 确定性拦截普通实现写入；验收与实施严格隔离，发现问题必须先回到 Build 再改代码。",install:[{name:"npm install -g @rpamis/comet",description:"全局安装 Comet 命令行工具，供后续在项目中运行 comet init 等命令。",example:"npm install -g @rpamis/comet"},{name:"npx skills add rpamis/comet",description:"为使用通用 skills CLI 的平台（如 OpenClaw、Hermes）安装 Comet 技能包。",example:"npx skills add rpamis/comet"},{name:"comet init",description:"在项目中初始化 Comet 工作流，交互式选择目标 AI 平台、安装范围（项目级或全局）、技能语言，以及是否同时安装 OpenSpec、Superpowers、CodeGraph 等依赖。",example:"comet init [path] [--yes] [--scope <scope>] [--language <lang>]"},{name:"comet update",description:"在 npm 包升级后刷新已部署的技能文件，保持 slash 命令为最新版本。",example:"comet update [path] [--scope <scope>] [--language <lang>]"}],skills:[{name:"/comet",description:"五阶段工作流的主入口，自动检测当前 change 所处阶段并分发到对应子命令；可在命令后附带一段自然语言描述表明意图（如是否为 bug 修复），辅助判断是否命中 hotfix/tweak 预设路径或创建新 change。",example:"/comet {description}",slots:{description:"修复登录页在暗色模式下提交按钮不可点击的问题"}},{name:"/comet-open",description:"阶段 1（开启）：通过 OpenSpec 提出并探索需求，创建 proposal、design、tasks 三件套。",example:"/comet-open"},{name:"/comet-design",description:"阶段 2（深度设计）：通过 Superpowers 的 brainstorming 产出 Design Doc 和 delta spec。",example:"/comet-design"},{name:"/comet-build",description:"阶段 3（计划与构建）：制定实施计划并落地代码、提交，由 Superpowers 驱动执行。",example:"/comet-build"},{name:"/comet-verify",description:"阶段 4（验证与收尾）：验证实现是否符合设计，生成验证报告并处理开发分支。",example:"/comet-verify"},{name:"/comet-archive",description:"阶段 5（归档）：按 OpenSpec delta 语义把 change 的规格变更合并进主 spec 并归档。",example:"/comet-archive"},{name:"/comet-hotfix",description:"预设路径：跳过 brainstorming，直接走 open → build → verify → archive，适用于不涉及新能力设计的 bug 修复。",example:"/comet-hotfix"},{name:"/comet-tweak",description:"预设路径：跳过 brainstorming 与完整计划，适用于文案、配置、文档等局部小改动。",example:"/comet-tweak"}],usage:[{name:"comet status",description:"查看当前项目中活跃的 change 及推荐的下一步操作。",example:"comet status [path] [--json]"},{name:"comet dashboard",description:"启动本地只读可视化仪表盘，浏览工作流状态。",example:"comet dashboard [path] [--port <port>] [--no-open]"},{name:"comet doctor",description:"诊断本地 Comet 安装是否存在问题。",example:"comet doctor [path] [--scope <scope>]"},{name:"comet uninstall",description:"安全移除 Comet 安装的技能文件、rules 和 hooks。",example:"comet uninstall [path] [--force] [--scope <scope>]"}]},ue={id:"plan-mode",label:"规划与自主模式",repoUrl:"https://code.claude.com/docs/en/permission-modes",intro:"从「只读规划（Plan Mode）」到「长任务自主循环（/goal、/loop、/batch）」，这是 Claude Code 最核心的四大运行模式。Plan Mode 把“先对齐方案再动手”变成权限级硬约束；/goal、/loop 与 /batch 则把验证循环和并行代码迁移变成内置原语。",principle:"先在只读模式把方案和验收标准定死，再放行自主执行：小改用默认模式，跨文件改动先 /plan，有明确验收条件的长任务交给 /goal 或 /batch 并行推进。",install:[{name:".claude/settings.json（默认先规划）",description:"把规划模式设为项目默认权限模式，每次新开会话先只读探索、出计划，经你批准再放行写入。",example:`{
  "permissions": {
    "defaultMode": "plan"
  }
}`},{name:"claude --permission-mode plan",description:"单次启动直接进入只读规划模式，无需修改项目配置。",example:"claude --permission-mode plan"}],skills:[{name:"Shift+Tab / /plan（规划模式）",description:"循环切换默认模式 → 接受编辑 → 规划模式；或用 /plan 为单条提问临时开启只读探索与方案审批。",example:"/plan 规划一下如何实现 {change}，列出改动文件与验收标准，先不要动手",slots:{change:"给列表页加服务端分页与排序"}},{name:"/goal（长任务目标自主循环）",description:"定义清晰结果、范围与可机检的验收条件，Agent 每轮执行后自检条件是否满足，直到达标或触及停止条件才停机。",example:"/goal 完成 {target}，验收标准：{criteria}；全部通过前持续迭代修复",slots:{target:"全仓 ESLint 9 升级",criteria:"npm run typecheck && npm test && npm run build 全绿"}},{name:"/loop（周期巡检与持续闭环）",description:"按固定间隔重复运行检查与修复任务（如盯 CI、盯部署日志、周期性回归巡检），替代人肉刷屏催办。",example:"/loop 5m 检查当前 PR 的 CI 状态，如出现失败则拉日志定位并修复"},{name:"/batch（多 Worktree 并行迁移）",description:"先交互式制定分片计划，再自动拉起多个隔离 Git Worktree 子代理并行执行机械迁移，各自验证通过后汇总。",example:"/batch 把全仓 {old} 迁移为 {new}，每个模块独立跑单测验证",slots:{old:"旧版 fetch 封装",new:"强类型 lib/api.ts 客户端"}},{name:"Ctrl+G（在编辑器中直接修改计划）",description:"Claude 输出计划后，用 Ctrl+G 在本地编辑器里直接删改计划文本，再让它严格按你改好的版本落地。"}],usage:[{name:"跨文件重构标准起手式",description:"先在只读模式下摸清影响面并确认边界，避免 Agent 直接改乱十几个文件。",example:"规划一下如何重构 {target} 以实现 {goal}。列出改动文件、潜在回归点与回滚方式，我确认后再动手。",slots:{target:"支付模块",goal:"支持多币种与幂等回调"}},{name:"排查疑难 Bug 前先锁根因再改代码",description:"用只读模式先拿证据与最小复现，确认根因后再切编辑模式动手。",example:"{issue}。先只读排查并给出带文件行号的根因证据和最小修复方案，不要现在就改代码。",slots:{issue:"登录接口偶发返回 500"}}]},he={id:"mattpocock",label:"Matt Pocock Skills",repoUrl:"https://github.com/mattpocock/skills",intro:"Matt Pocock（Total TypeScript 作者）开源的「Skills For Real Engineers」（338k+ Stars）。与接管全流程的重型框架不同，它主打小而可组合的工程技能包，把软件工程基本功（需求拷问、领域建模、深模块设计、TDD、系统排障、双轴代码审查）封装为可独立调用的 Skill，把架构控制权牢牢留在工程师手里。支持 Claude Code、Codex、GitHub Copilot、Gemini CLI 与 Cursor。",principle:"不让重型流程框架夺走你的控制权：通过「User-invoked 编排技能 + Model-invoked 纪律技能」两层拆分，解决 AI 编码四大失效模式——理解偏差、术语啰嗦、缺少反馈循环、代码库熵增。",install:[{name:"Claude Code 插件安装（自动更新）",description:"通过官方插件市场安装，默认随上游仓库自动更新，开箱即用全部工程与效率技能。",example:"claude plugin install mattpocock-skills@claude-plugins-official"},{name:"Codex 插件安装",description:"添加 mattpocock/skills 市场并启用插件，启动时自动同步最新版本。",example:"codex plugin marketplace add mattpocock/skills && codex plugin add mattpocock-skills@mattpocock"},{name:"通用 skills.sh 安装（可本地魔改）",description:"将可编辑的 SKILL.md 副本安装到指定 Agent（cursor / opencode / windsurf 等），适合按团队习惯二次定制。",example:"npx skills@latest add mattpocock/skills -a {agent}",slots:{agent:"cursor"}},{name:"仓库一次性初始化",description:"每个仓库首次接入时运行一次，配置 Issue Tracker、Triage 标签与领域文档存放位置。",example:"/setup-matt-pocock-skills"}],skills:[{name:"/grill-me 与 /grill-with-docs",description:"最核心的需求拷问技能：沿设计树逐支追问直到消灭所有模糊假设；with-docs 版还会同步提炼领域词汇表（GLOSSARY.md）与架构决策记录（ADR）。",example:"/grill-with-docs {topic}",slots:{topic:"重构订单状态机并支持部分退款"}},{name:"/to-spec 与 /to-tickets",description:"把已对齐的对话零损耗沉淀为规格文档，再拆成带阻塞依赖边（blocking edges）的垂直切片任务卡（tracer-bullet tickets）。",example:"/to-spec"},{name:"/implement 与 /implement-spec",description:"按规格或任务图落地代码：在预设接缝处自动驱动 /tdd，并在提交前以 /code-review 收口；implement-spec 支持多子代理并发推进就绪任务。",example:"/implement-spec {spec}",slots:{spec:"specs/refund-flow.md"}},{name:"/diagnosing-bugs",description:"面向疑难 Bug 与性能回退的纪律化排障循环：先建必红复现回路 → 最小化 → 提假设 → 插桩取证 → 修复 → 固化回归测试。",example:"/diagnosing-bugs {symptom}",slots:{symptom:"并发提交偶发重复扣款"}},{name:"/code-review",description:"并行双轴代码审查：子代理 A 查编码规范与代码坏味道（Standards），子代理 B 逐条核对是否忠实满足原始需求规格（Spec），互不污染。",example:"/code-review {base}",slots:{base:"origin/main"}},{name:"/improve-codebase-architecture",description:"定期巡检代码库寻找“深模块（deep modules）”重构机会，生成可视化 HTML 报告并对选定候选做深度拷问。",example:"/improve-codebase-architecture"},{name:"/wayfinder",description:"面对单会话装不下的超大/方向模糊任务，在 Issue Tracker 上绘制决策地图，逐个解决决策 Ticket，只规划不盲写。",example:"/wayfinder {initiative}",slots:{initiative:"多租户权限体系迁移"}},{name:"/tdd · /prototype · /research · /handoff",description:"四大高频模型自动调用技能：红绿重构垂直切片（tdd）、一次性原型验证（prototype）、一手源后台调研（research）与跨会话无损交接（handoff）。",example:"/ask-matt 我现在卡在 {situation}，该用哪个技能？",slots:{situation:"需求还模糊但要先验证交互"}}],usage:[{name:"中等需求标准四连招",description:"需求澄清与领域对齐 → 沉淀规格 → TDD 实施 → 双轴代码审查，兼顾速度与架构质量。",example:"/grill-with-docs {feature} → /to-spec → /implement → /code-review",slots:{feature:"新增团队角色权限管理"}},{name:"会话结束反向体检开发环境",description:"用 /retro 复盘本次会话中的摩擦点，按严重度给出导航、自动化检查、CLAUDE.md 与工具链改进建议。",example:"/retro"}]},ge={id:"rules",label:"精选 Rules",repoUrl:"https://code.claude.com/docs/en/memory",intro:"属于 L2 Context Engineering（上下文工程）。这里收录经过 5 个月跨项目实战筛选、已完全脱敏的 5 条高杠杆规则片段，可直接粘贴到全局 `~/.claude/CLAUDE.md` 或仓库 `AGENTS.md` 中。原则是“宁缺毋滥”：只写反复踩坑且模型真的会遵守的硬约束。",principle:"规则不是写得越多越好——过长的 CLAUDE.md 会稀释注意力。每条规则必须回答“什么场景触发 + 明确禁令/动作 + 如何验证”，过期即删。",groupLabels:{install:"分层放置位置",skills:"精选通用规则（一键复制）",usage:"日常维护方式"},install:[{name:"分层放置位置约定",description:"通用工作流与红线放全局用户目录；技术栈与构建命令放仓库根目录；模块特有规矩下沉到子目录 CLAUDE.md 按需加载。",example:`~/.claude/CLAUDE.md          # 全局通用规则（跨项目）
<repo>/CLAUDE.md             # 仓库构建、测试、目录地图
<repo>/frontend/CLAUDE.md    # 模块局部约束（按需加载）`}],skills:[{name:"Rule 1 · 交付契约（先取证再下结论）",description:"根治 AI “凭记忆编造”和“只跑单测就宣称修好”的通病，强制所有结论带文件行号或真实命令输出。",example:`## 交付契约
- 先取证再下结论：结论指到 \`文件:行\`、命令输出或来源链接；未核实的标"未验证"，不编造。
- 动手前用一句话明确"最终产物 + 完成标准"；理解偏差返工代价高时先澄清再动手。
- 停止条件：完成标准必须在真实路径上验证过（UI 在真实浏览器测、部署看真实日志/接口）；只做了 typecheck/单测/无头截图时，必须写明"替代验证通过，未在真实路径验证"。
- 同一问题第二次被报告时，停止补丁式修改，先定位根因。`},{name:"Rule 2 · 按任务规模选流程（防过度工程）",description:"防止小改也走重流程、大改又直接裸写，把开发节奏分层固化。",example:`## 按任务规模选流程
- 简单（配置、问答、一次性脚本、小改动）：直接做。
- 中等（目标清楚、范围有限的功能或修复）：先 /grill-me 澄清边界 → 实现 → 对照结论审 diff 并跑测试。
- 复杂（跨模块、多轮迭代、需严格验收）：先出规格与计划 → 隔离 worktree 实施 → 独立会话验收。
- 超大/方向模糊：先画决策地图逐个收敛，只做规划不做实现。`},{name:"Rule 3 · 思维快捷键（自动触发高质量思考）",description:"点名方法论 + 触发条件即可激活模型的严谨推理，无需写长篇分步废话。",example:`## 思维快捷键
- 第一性原理：要求"继续优化现有方案"时，先回到真实目标和最小必要解。
- 奥卡姆剃刀：交付前删掉所有非必要抽象；效果相近时选复杂度更低的。
- 对抗性审查：做 review 时优先找能推翻核心假设的反例，而不是为方案找理由。
- 根因分析（5 Whys）：修 bug 必须追到根因，只能修症状时明确说明。
- 契约优先：测试预期值必须来自需求/业务契约，不能拿系统当前返回值当正确答案。`},{name:"Rule 4 · Git 主分支与发版红线",description:"不可逆操作（单向门）的硬约束，防止 Agent 误把未验证改动直接推上生产分支。",example:"## Git 分支与发版红线\n- 禁止自主提交或推送 `master` 分支：任何对 `master` 的 commit / merge / rebase / push 必须先获明确确认。\n- 确认前先用 `git ls-remote --symref origin HEAD` 核实远端默认分支（main vs master），不凭猜测操作。\n- 合入发版分支前必须完成变更核对、构建/测试验证与回滚检查。"},{name:"Rule 5 · Worktree 与临时目录规范",description:"防止并行开发和临时脚本把工作区上级目录弄脏，任务结束顺手清理。",example:"## Worktree 与临时目录位置\n- 手工 `git worktree add`、临时运行日志与构建暂存一律放在当前仓库的 `.worktrees/` 下，并确认已被 `.gitignore` 或 `.git/info/exclude` 忽略。\n- 不在仓库上级目录新建同级临时文件夹；任务结束后删掉自己建的 worktree 和临时目录。"}],usage:[{name:"纠正即设防（Compounding Rule 更新）",description:"每次纠正 Agent 犯错后，顺手让它把防呆规则沉淀进对应目录的 CLAUDE.md，并定期清理冗余条目。",example:"你刚才犯了「{mistake}」，请把一条精炼、可执行的防呆约束追加到 {file}，不超过 3 行。",slots:{mistake:"修改接口未同步更新前端类型",file:"CLAUDE.md"}}]},xe={id:"hooks",label:"确定性 Hooks",repoUrl:"https://code.claude.com/docs/en/hooks",intro:"属于 L3 Harness Engineering（运行环境与脚手架工程）。Rules 靠模型自觉遵守，总会偶发漏网；Hooks 是运行在工具调用前后的确定性脚本，100% 拦截高危操作与低级失误。这里精选 5 个最实用、跨项目可复用的门禁配方。",principle:"能用确定性脚本守住的红线，绝不只靠提示词祈祷。Hook 的退出码 `2` 会阻断工具执行并把 stderr 错误原因直接喂回给模型自行修正。",groupLabels:{install:"配置文件位置",skills:"确定性门禁配方（一键复制）",usage:"生效验证"},install:[{name:"Claude Code Hook 配置文件位置",description:"个人全局门禁放在 `~/.claude/settings.json`，团队仓库门禁放在 `.claude/settings.json` 并提交到 Git。",example:`~/.claude/settings.json        # 全局 Hook（所有项目生效）
.claude/settings.json          # 项目级 Hook（随仓库共享）`}],skills:[{name:"Hook 1 · 拦截危险 Git 命令（PreToolUse）",description:"在 Bash 工具执行前拦截 `git push --force`、`git reset --hard`、`git clean -fd`、`git branch -D`，防止不可逆丢代码。",example:`{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const c=d.tool_input?.command||'';if(/git\\s+(push\\s+.*(-f|--force)|reset\\s+--hard|clean\\s+-[a-z]*f|branch\\s+-D)/.test(c)){console.error('BLOCKED: 危险 Git 命令需人工确认');process.exit(2);}\\""
          }
        ]
      }
    ]
  }
}`},{name:"Hook 2 · 编辑 TS/TSX 后自动触发类型检查（PostToolUse）",description:"每次 Write/Edit 修改 TypeScript 文件后自动跑 `tsc --noEmit`，把类型错误立刻反馈给 Agent，消灭“最后一起爆红”。",example:`{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const p=d.tool_input?.file_path||'';if(/\\.tsx?$/.test(p)){require('child_process').execSync('npm run typecheck',{stdio:'inherit'});}\\""
          }
        ]
      }
    ]
  }
}`},{name:"Hook 3 · 提交前密钥防泄露扫描（Git pre-commit + gitleaks）",description:"用 gitleaks 拦截误提交的 API Key、私钥、数据库密码，是公开仓库与团队协作的底线护栏。",example:`# .git/hooks/pre-commit (或接入 husky / lint-staged)
#!/usr/bin/env sh
gitleaks protect --staged --redact --verbose`},{name:"Hook 4 · 保护敏感文件禁止 Agent 直接覆盖（PreToolUse）",description:"阻止 Agent 误改 `.env`、生产配置或锁文件，避免凭据损坏或依赖漂移。",example:`{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "node -e \\"const d=JSON.parse(require('fs').readFileSync(0,'utf8'));const p=d.tool_input?.file_path||'';if(/(^|[\\\\/])\\.env(\\.|$)/.test(p)){console.error('BLOCKED: 禁止直接修改 .env 文件');process.exit(2);}\\""
          }
        ]
      }
    ]
  }
}`},{name:"Hook 5 · Husky + lint-staged 提交门禁（格式 / 类型 / 测试）",description:"把 Prettier、typecheck 与单元测试绑定到 Git commit 阶段，无论人类还是 Agent 提交都过同一道安检。",example:`# package.json
{
  "lint-staged": {
    "*.{ts,tsx}": ["prettier --write", "bash -c 'npm run typecheck'"]
  }
}`}],usage:[{name:"快速验证 Hook 是否真正拦截",description:"配置完 Hook 后不要只看 JSON 语法，必须用一次无害的触发测试确认它真的能返回退出码 2 并阻断执行。",example:`echo '{"tool_input":{"command":"git reset --hard HEAD"}}' | node -e "const d=JSON.parse(require('fs').readFileSync(0,'utf8'));console.log(/reset\\s+--hard/.test(d.tool_input.command))"`}]},be={id:"skills-top",label:"高频 Skills 精选",repoUrl:"https://github.com/obra/superpowers",intro:"装 100 个 Skill 只会撑爆上下文并互相冲突。这里是从 5 个月真实研发记录中筛选出的 Top 10 通用工程 Skill（跨越 L1–L5 五层），覆盖澄清、调研、排障、TDD、防过度设计、代码审查与交付验收，全部跨技术栈复用。",principle:"宁可用熟 10 个高杠杆通用 Skill，也不要囤积 100 个从不触发的装饰技能。每个 Skill 应该解决一个高频且代价高昂的工程失败模式。",groupLabels:{install:"获取方式",skills:"Top 10 高频通用 Skill",usage:"定期瘦身"},install:[{name:"核心组合来源",description:"Top 10 精选主要来自 Superpowers（331k★）、Matt Pocock Skills（338k★）与 Ponytail（反过度工程）三大高口碑开源库。",example:`claude plugin install mattpocock-skills@claude-plugins-official
# Superpowers 与其他按需通过 npx skills add 单独拉取`}],skills:[{name:"1. /grill-me（L1 Prompt · 需求拷问）",description:"中等及以上需求动手前必跑：让 Agent 沿设计树逐项追问，直到剩余问题不再改变架构方向或验收结果。",example:"/grill-me 我打算实现 {goal}，请逐个拷问我把边界和风险理清",slots:{goal:"多端配置同步机制"}},{name:"2. /grill-with-docs（L2 Context · 领域建模）",description:"在需求拷问的同时沉淀共享术语表（GLOSSARY.md）和 ADR，让后续所有会话用统一业务语言沟通。",example:"/grill-with-docs {domain}",slots:{domain:"计费与订阅状态机"}},{name:"3. /research（L2 Context · 一手源调研）",description:"派发后台只读子代理查官方文档、源码与一手规范，把带引用的调研结论写入仓库 Markdown，不污染主会话上下文。",example:"/research 调研 {topic}，只引用官方文档与源码，输出带引用的结论文件",slots:{topic:"Vite 6 与 Playwright 组件测试最佳实践"}},{name:"4. /ponytail（L1/L2 · 反过度工程）",description:"懒惰资深工程师模式：强制用最小改动完整解决问题，交付前删掉一切“为了未来可能用到”的冗余抽象。",example:"/ponytail 用最简单、改动最小且不引入新依赖的方案解决 {task}",slots:{task:"表单草稿本地防丢失"}},{name:"5. /tdd（L3 Harness · 红绿重构）",description:"强制先写失败测试并亲眼看到红灯，再写刚好变绿的最小实现，最后重构，杜绝 AI 写出永远为真的假测试。",example:"/tdd 按垂直切片实现 {feature}",slots:{feature:"优惠券叠加计算引擎"}},{name:"6. /verification-before-completion（L3 Harness · 完成前取证）",description:"禁止凭记忆宣称“已修复/测试通过”，要求在最后一次编辑后重新运行真实命令并核对退出码。",example:"宣称完成前先执行 verification-before-completion：重跑 typecheck、测试与构建并贴出真实输出。"},{name:"7. /diagnosing-bugs（L4 Loop · 纪律排障循环）",description:"面对疑难 Bug 或性能回退时，严格走「必红复现 → 最小化 → 提假设 → 插桩取证 → 修复 → 回归测试」闭环。",example:"/diagnosing-bugs 排查 {bug}",slots:{bug:"生产环境偶发 WebSocket 断连不重连"}},{name:"8. /code-review（L5 Graph · 双轴并行审查）",description:"并行派发两个子代理分别从「代码规范/安全」与「需求规格符合度」双轴审查分支 diff，避免自我合理化。",example:"/code-review {base}",slots:{base:"origin/main"}},{name:"9. /wayfinder（L5 Graph · 超大任务决策地图）",description:"单会话装不下、方向还模糊的大重构或新平台，先画决策地图逐个消除未知数，再分批落回常规开发流。",example:"/wayfinder {project}",slots:{project:"单体应用拆分为前后端独立部署"}},{name:"10. /handoff（L2 Context · 无损会话交接）",description:"长对话即将压缩或切换工具/机器前，把当前状态、已排除假设与下一步精确命令压缩成交接文档。",example:"/handoff 生成交接文档，方便我在全新会话或另一台机器继续推进"}],usage:[{name:"定期做 Skill 体检瘦身",description:"每月盘点一次已安装的 Skills，删掉超过 30 天没触发过或职责重叠的技能，保持工具描述清爽。",example:"列出我当前全局与项目级已安装的全部 Skills 及其行数，标出职责重叠和长期未用的条目供我清理。"}]},we={id:"framework-guide",label:"框架选型对比",repoUrl:"https://github.com/xiaoming728/claude-code-prompt",intro:"开源社区的 AI 编码框架（Matt Pocock Skills、Comet、Superpowers、OpenSpec、ECC、gstack）看似都在做“规划、编码、审查、测试”，但各自的设计哲学与适用边界截然不同。不要全部叠在一起用——按你的项目复杂度选一套主力即可。",principle:"选型铁律：小改动直接对话；中等需求用轻组合（Matt Pocock / Superpowers）；跨模块强门禁交付上状态机（Comet）；缺安全与钩子脚手架看 ECC；一人公司缺全职能角色看 gstack。",groupLabels:{skills:"六大框架定位对比",usage:"推荐黄金组合"},install:[],skills:[{name:"Matt Pocock Skills（338k★ · 轻组合 / 工程师控盘）",description:"最适合日常中大型编码：小而锋利的独立技能（/grill-with-docs、/tdd、/diagnosing-bugs、/code-review），不接管流程、随时可插拔，强烈推荐作为全栈工程师常驻底座。",example:"适用：日常功能开发、疑难排障、代码架构深化、不想被重流程绑架的资深开发者"},{name:"Superpowers（331k★ · 强纪律方法论）",description:"把头脑风暴、写计划、Git Worktree 隔离、子代理双段审查（规格+质量）和完成前取证固化成严格工作流，适合需要“防 AI 偷懒”的团队。",example:"适用：希望 Agent 严格按 Brainstorm → Plan → Subagent → Verify 走完闭环"},{name:"Comet（Native + Classic · 强状态机与 Hook 门禁）",description:"融合规格管理与阶段守门（Shape → Build → Verify → Archive），用 Hook Router 在非 Build 阶段硬性拦截代码写入，并内置项目记忆与上下文按需投递。",example:"适用：跨模块复杂需求、多轮迭代、需要严格验收隔离与断点恢复的工程团队"},{name:"OpenSpec（规格驱动 SDD）",description:"专注“做什么”的生命周期管理（proposal / design / delta spec / archive），把变更意图清晰留在 Git 里，适合多人协作需要留痕的项目。",example:"适用：已有固定开发习惯，只想补齐「规格先于代码」文档契约的团队"},{name:"ECC（Harness 性能与安全脚手架）",description:"打包了 agents、hooks、rules、安全扫描（AgentShield）与持续学习机制，主打开箱即用的运行环境优化。",example:"适用：想快速参考成熟的 Hook / 安全扫描 / Profile 分层配置"},{name:"gstack（虚拟工程团队角色集）",description:"把 CEO 战略评审、设计评审、QA 真实浏览器巡检、性能基准与发布串成 40+ 个角色命令，主打“一人跑出完整团队产出”。",example:"适用：独立开发者、创业团队需要补齐产品/设计/QA/安全多视角评审"}],usage:[{name:"推荐的黄金组合（不冲突、低噪音）",description:"日常主力用 Matt Pocock Skills（负责思考、排障、TDD、双轴审查）；跨模块大需求切到 Comet（负责强阶段门禁与独立验收）；全局配 3–5 条自己的 Rules + 危险命令 Hooks 托底。",example:`小改动：直接对话
中等需求：/grill-me → /tdd → /code-review
复杂需求：/grill-with-docs → /comet（Shape → Build → Verify → Archive）`}]},fe={"plan-mode":ue,rules:ge,hooks:xe,"skills-top":be,"framework-guide":we,mattpocock:he,comet:me,openspec:ce,superpowers:le,ecc:pe,gstack:de};let C=null;async function ve(){return C||(C=(async()=>{K();const r=await D();window.__ccpwCatalog=r,g({overrides:G()}),X(),document.dispatchEvent(new CustomEvent("ccpw:catalog-ready",{detail:r}))})(),C)}class ye extends HTMLElement{unsub;connectedCallback(){this.innerHTML=`
      <header class="ccpw-topbar">
        <div class="ccpw-topbar-inner">
          <button class="ccpw-sidebar-toggle" type="button" aria-label="打开导航" aria-expanded="false">☰</button>
          <div class="ccpw-brand">
            <span class="ccpw-logo" aria-hidden="true">❯</span>
            <div class="ccpw-title-group">
              <div class="ccpw-title-row">
                <h1>AI 工程提示台</h1>
                <span class="ccpw-version-pill">5-Layer Engineering</span>
              </div>
              <p class="ccpw-subtitle">Prompt → Context → Harness → Loop → Graph · 全栈实战工作台</p>
            </div>
          </div>
          <ccpw-theme-toggle></ccpw-theme-toggle>
        </div>
      </header>
      <div class="ccpw-shell">
        <div class="ccpw-body">
          <ccpw-sidebar-nav></ccpw-sidebar-nav>
          <div class="ccpw-content">
            <p class="ccpw-source-note">官方 52 条提示词整理自 Claude Code <a href="https://code.claude.com/docs/en/prompt-library" target="_blank" rel="noopener noreferrer">Prompt Library</a>，支持内联填槽、一键复制与本地持久化。</p>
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
          <a href="https://www.xiaoming728.com" target="_blank" rel="noopener noreferrer">xiaoming728</a> · AI Engineering Workbench
        </footer>
        <div class="ccpw-backdrop"></div>
      </div>
    `,this.querySelector("#ccpw-reset-all").addEventListener("click",()=>{W(),g({overrides:{}}),document.dispatchEvent(new CustomEvent("ccpw:overrides-reset"))});const e=this.querySelector(".ccpw-sidebar-toggle"),t=this.querySelector(".ccpw-backdrop"),o=this.querySelector(".ccpw-content"),n=this.querySelector(".ccpw-section-content"),s=this.querySelector(".ccpw-engineering-handbook"),i=this.querySelector(".ccpw-placeholder");e.addEventListener("click",()=>{g({sidebarOpen:!u().sidebarOpen})}),t.addEventListener("click",()=>{g({sidebarOpen:!1})});const c=()=>{const p=u();t.classList.toggle("open",p.sidebarOpen),e.setAttribute("aria-expanded",String(p.sidebarOpen));const a=p.activeSection==="prompts",d=p.activeSection==="engineering-100",l=fe[p.activeSection];if(o.hidden=!a,n.hidden=!l,s.hidden=!d,i.hidden=a||d||!!l,l)n.data=l;else if(d)s.ensureLoaded();else if(!a){const b=se(p.activeSection)?.label??p.activeSection;i.textContent=`「${b}」板块建设中，敬请期待。`}};c(),this.unsub=f(c),ve()}disconnectedCallback(){this.unsub?.()}}customElements.define("ccpw-app",ye);
//# sourceMappingURL=index-BQnRvLFz.js.map
