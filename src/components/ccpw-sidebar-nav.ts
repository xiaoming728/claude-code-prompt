import { getStore, setStore, subscribe } from '../state/store.js';

export interface NavItem { id: string; label: string; }
export interface NavGroup { label: string; items: NavItem[]; }

export const NAV_GROUPS: NavGroup[] = [
  {
    label: '核心提示与模式',
    items: [
      { id: 'prompts', label: '官方 52 提示词' },
      { id: 'engineering-100', label: '五层工程 100 问' },
      { id: 'plan-mode', label: '规划与自主模式' },
    ],
  },
  {
    label: '工程实战配置',
    items: [
      { id: 'rules', label: '精选 Rules (L2)' },
      { id: 'hooks', label: '确定性 Hooks (L3)' },
      { id: 'skills-top', label: '高频 Skills 精选' },
    ],
  },
  {
    label: '开源框架选型',
    items: [
      { id: 'framework-guide', label: '框架选型对比' },
      { id: 'mattpocock', label: 'Matt Pocock Skills' },
      { id: 'comet', label: 'Comet' },
      { id: 'superpowers', label: 'Superpowers' },
      { id: 'openspec', label: 'OpenSpec' },
      { id: 'ecc', label: 'ECC' },
      { id: 'gstack', label: 'gstack' },
    ],
  },
];

export function findNavItem(id: string): NavItem | undefined {
  return NAV_GROUPS.flatMap(g => g.items).find(item => item.id === id);
}

class CCPWSidebarNav extends HTMLElement {
  private unsub?: () => void;

  connectedCallback() {
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `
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
    `;
    this.render();
    this.unsub = subscribe(() => this.render());
  }

  disconnectedCallback() {
    this.unsub?.();
  }

  private render() {
    const nav = this.shadowRoot!.querySelector('nav')!;
    const s = getStore();
    this.classList.toggle('open', s.sidebarOpen);
    nav.replaceChildren(...NAV_GROUPS.map(group => {
      const section = document.createElement('div');
      const label = document.createElement('div');
      label.className = 'group-label';
      label.textContent = group.label;
      const items = document.createElement('div');
      items.className = 'group-items';
      items.replaceChildren(...group.items.map(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = item.label;
        btn.className = s.activeSection === item.id ? 'active' : '';
        btn.addEventListener('click', () => {
          setStore({ activeSection: item.id, sidebarOpen: false });
        });
        return btn;
      }));
      section.replaceChildren(label, items);
      return section;
    }));
  }
}

customElements.define('ccpw-sidebar-nav', CCPWSidebarNav);
