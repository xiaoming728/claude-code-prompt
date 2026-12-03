import type { SectionCommand, SectionContent } from '../types.js';

class CCPWSectionContent extends HTMLElement {
  private content?: SectionContent;
  private copiedName: string | null = null;
  private copyTimer?: number;

  set data(c: SectionContent) {
    this.content = c;
    this.copiedName = null;
    this.render();
  }

  get data(): SectionContent | undefined {
    return this.content;
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    if (this.content) this.render();
  }

  disconnectedCallback() {
    if (this.copyTimer) clearTimeout(this.copyTimer);
  }

  private async copy(text: string, name: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.copiedName = name;
    this.render();
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => { this.copiedName = null; this.render(); }, 1600);
  }

  private render() {
    if (!this.content) return;
    const c = this.content;
    const shadow = this.shadowRoot!;
    shadow.innerHTML = `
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
          font-family: var(--ccpw-mono); font-size: 13.5px; line-height: 1.62;
          flex-wrap: wrap; min-width: 0;
          border: 1px solid var(--ccpw-code-border);
        }
        .example-text {
          flex: 1; min-width: 0;
          white-space: pre-wrap; overflow-wrap: break-word; word-break: break-word;
        }
        .example-text > span { min-width: 0; }
        .caret { color: var(--ccpw-code-accent); flex-shrink: 0; }
        .slot {
          background: rgba(74,222,128,0.14); color: var(--ccpw-code-fg); border: none;
          border-bottom: 1.5px dashed var(--ccpw-code-accent); border-radius: 4px 4px 0 0;
          padding: 2px 6px; margin: 0 1px; outline: none;
          min-width: 6ch; max-width: 100%; font-family: inherit; font-size: inherit;
          transition: background-color 150ms;
        }
        .slot:hover { background: rgba(74,222,128,0.22); }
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
        <h2>${escapeHtml(c.label)}</h2>
        <a class="repo-link" href="${escapeHtml(c.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.repoUrl.replace('https://github.com/', 'github.com/'))}</a>
      </div>
      <p class="intro">${escapeHtml(c.intro)}</p>
      ${c.principle ? `<div class="principle"><span class="principle-label">核心理念</span><span>${escapeHtml(c.principle)}</span></div>` : ''}
      ${c.install.length ? `<div class="group-label">${escapeHtml(c.groupLabels?.install ?? '安装命令')}</div><div class="cmd-list">${c.install.map(cmd => this.renderCmd(cmd)).join('')}</div>` : ''}
      ${c.skills.length ? `<div class="group-label">${escapeHtml(c.groupLabels?.skills ?? 'Skill 命令')}</div><div class="cmd-list">${c.skills.map(cmd => this.renderCmd(cmd)).join('')}</div>` : ''}
      ${c.usage.length ? `<div class="group-label">${escapeHtml(c.groupLabels?.usage ?? '使用命令')}</div><div class="cmd-list">${c.usage.map(cmd => this.renderCmd(cmd)).join('')}</div>` : ''}
    `;
    shadow.querySelectorAll<HTMLButtonElement>('.copy').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.example-box') as HTMLElement;
        const name = btn.dataset.name!;
        const template = btn.dataset.template!;
        const values: Record<string, string> = {};
        box.querySelectorAll<HTMLInputElement>('.slot').forEach(input => {
          values[input.dataset.key!] = input.value;
        });
        const text = template.replace(/\{([\w-]+)\}/g, (_, k) => values[k] ?? `{${k}}`);
        this.copy(text, name);
      });
    });
    shadow.querySelectorAll<HTMLButtonElement>('.reset').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.example-box') as HTMLElement;
        box.querySelectorAll<HTMLInputElement>('.slot').forEach(input => {
          input.value = input.dataset.default ?? '';
          input.size = Math.max(input.value.length, 6);
        });
      });
    });
    shadow.querySelectorAll<HTMLInputElement>('.slot').forEach(input => {
      // 输入框宽度跟着内容动态调整,避免长文本被固定宽度截断/隐藏
      input.addEventListener('input', () => {
        input.size = Math.max(input.value.length, 6);
      });
    });
  }

  private renderCmd(cmd: SectionCommand): string {
    const hasSlots = !!cmd.example && /\{[\w-]+\}/.test(cmd.example);
    return `
      <div class="cmd">
        <div class="cmd-name">${escapeHtml(cmd.name)}</div>
        <div class="cmd-desc">${escapeHtml(cmd.description)}</div>
        ${cmd.example ? `
          <div class="example-box">
            <span class="caret" style="color:var(--ccpw-accent);flex-shrink:0;">❯</span>
            <code class="example-text">${this.renderExampleBody(cmd)}</code>
            ${hasSlots ? `<button type="button" class="reset">重置</button>` : ''}
            <button type="button" class="copy" data-name="${escapeHtml(cmd.name)}" data-template="${escapeHtml(cmd.example)}">${this.copiedName === cmd.name ? '已复制' : '复制'}</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  private renderExampleBody(cmd: SectionCommand): string {
    const tmpl = cmd.example!;
    return tmpl.split(/(\{[\w-]+\})/g).map(part => {
      const m = part.match(/^\{([\w-]+)\}$/);
      if (!m) return `<span>${escapeHtml(part)}</span>`;
      const key = m[1]!;
      const val = cmd.slots?.[key] ?? '';
      const size = Math.max(val.length, key.length, 6);
      return `<input type="text" class="slot" data-key="${escapeHtml(key)}" data-default="${escapeHtml(val)}" value="${escapeHtml(val)}" placeholder="${escapeHtml(key)}" size="${size}" />`;
    }).join('');
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

customElements.define('ccpw-section-content', CCPWSectionContent);
