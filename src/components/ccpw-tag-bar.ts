import { getStore, setStore, subscribe } from '../state/store.js';
import type { PromptCatalog, Role } from '../types.js';

const TAG_ORDER: Role[] = ['understand', 'plan', 'prototype', 'build', 'test', 'refactor', 'review', 'steer', 'debug', 'git', 'release', 'data', 'automate', 'pm', 'design', 'docs', 'marketing', 'security', 'ops'];

class CCPWTagBar extends HTMLElement {
  private unsub?: () => void;

  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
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
    `;
    this.render();
    this.unsub = subscribe(() => this.render());
  }

  disconnectedCallback() { this.unsub?.(); }

  private render() {
    const bar = this.shadowRoot!.querySelector('.bar')!;
    const s = getStore();
    const catalog = (window as any).__ccpwCatalog as PromptCatalog | undefined;
    const labelOf = (k: Role) => catalog?.taxonomy.tagLabels[k] ?? k;

    const startBtn = document.createElement('button');
    startBtn.className = `start${s.start ? ' on' : ''}`;
    startBtn.textContent = `★ 新手入门`;
    startBtn.addEventListener('click', () => setStore({ start: !s.start, sel: null, q: '' }));
    bar.replaceChildren(startBtn);

    const sep = document.createElement('span'); sep.className = 'sep'; bar.appendChild(sep);

    for (const k of TAG_ORDER) {
      const btn = document.createElement('button');
      btn.className = s.sel === k ? 'on' : '';
      btn.textContent = labelOf(k);
      btn.addEventListener('click', () => setStore({ sel: s.sel === k ? null : k, start: false }));
      bar.appendChild(btn);
    }

    if (s.start || s.sel || s.q) {
      const clear = document.createElement('button');
      clear.className = 'clear';
      clear.textContent = '清除';
      clear.addEventListener('click', () => setStore({ start: true, sel: null, q: '' }));
      bar.appendChild(clear);
    }
  }
}

customElements.define('ccpw-tag-bar', CCPWTagBar);