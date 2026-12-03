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
        const codeEl = box.querySelector<HTMLElement>('.example-text')!;
        const text = codeEl.innerText;
        this.copy(text, name);
      });
    });
    shadow.querySelectorAll<HTMLButtonElement>('.reset').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.example-box') as HTMLElement;
        const slots = box.querySelectorAll<HTMLElement>('.slot');
        if (slots.length > 0) {
          slots.forEach(s => { s.textContent = s.dataset.default ?? ''; });
        } else {
          const codeEl = box.querySelector<HTMLElement>('.example-text');
          if (codeEl) codeEl.textContent = codeEl.dataset.default ?? '';
        }
      });
    });
    shadow.querySelectorAll<HTMLElement>('.slot').forEach(slotEl => {
      slotEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') e.preventDefault();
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
            <span class="caret">❯</span>
            <code class="example-text" ${hasSlots ? '' : `contenteditable="plaintext-only" spellcheck="false" data-default="${escapeHtml(cmd.example)}"`}>${this.renderExampleBody(cmd)}</code>
            <div class="example-actions">
              <button type="button" class="reset">重置</button>
              <button type="button" class="copy" data-name="${escapeHtml(cmd.name)}">${this.copiedName === cmd.name ? '已复制' : '复制'}</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  private renderExampleBody(cmd: SectionCommand): string {
    const tmpl = cmd.example!;
    return tmpl.split(/(\{[\w-]+\})/g).map(part => {
      const m = part.match(/^\{([\w-]+)\}$/);
      if (!m) return escapeHtml(part);
      const key = m[1]!;
      const val = cmd.slots?.[key] ?? '';
      return `<span class="slot" contenteditable="plaintext-only" role="textbox" spellcheck="false" data-key="${escapeHtml(key)}" data-default="${escapeHtml(val)}" data-placeholder="${escapeHtml(key)}">${escapeHtml(val)}</span>`;
    }).join('');
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

customElements.define('ccpw-section-content', CCPWSectionContent);
