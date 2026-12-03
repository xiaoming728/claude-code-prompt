import type { EngineeringHandbookData, EngineeringLayerId } from '../types.js';

class CCPWEngineeringHandbook extends HTMLElement {
  private data: EngineeringHandbookData | null = null;
  private loading = false;
  private loadError: string | null = null;
  private activeLayer: '' | EngineeringLayerId = '';
  private query = '';
  private stage = '';
  private source: '' | 'x' | 'github' = '';
  private allExpanded = false;
  private copiedIndex: number | null = null;
  private copyTimer?: number;
  private editedPrompts = new Map<number, string>();

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: 'open' });
    this.renderShell();
  }

  disconnectedCallback() {
    if (this.copyTimer) clearTimeout(this.copyTimer);
  }

  public async ensureLoaded() {
    if (this.data || this.loading) return;
    this.loading = true;
    this.loadError = null;
    this.renderList();
    try {
      const res = await fetch('./engineering-prompts.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.data = (await res.json()) as EngineeringHandbookData;
      this.renderShell();
    } catch (err) {
      this.loadError = err instanceof Error ? err.message : '加载失败';
      this.renderList();
    } finally {
      this.loading = false;
    }
  }

  private async copyPrompt(text: string, index: number) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.copiedIndex = index;
    this.syncCopyButtons();
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copiedIndex = null;
      this.syncCopyButtons();
    }, 1600);
  }

  private syncCopyButtons() {
    const shadow = this.shadowRoot;
    if (!shadow) return;
    shadow.querySelectorAll<HTMLButtonElement>('.copy-btn').forEach(btn => {
      const idx = Number(btn.dataset.index);
      const copied = this.copiedIndex === idx;
      btn.textContent = copied ? '已复制 ✓' : '复制提示词';
      btn.classList.toggle('copied', copied);
    });
  }

  private renderShell() {
    const shadow = this.shadowRoot;
    if (!shadow) return;
    const xCount = this.data?.items.filter(i => i.source === 'x').length ?? 74;
    const ghCount = this.data?.items.filter(i => i.source === 'github').length ?? 26;
    const layers = this.data?.layers ?? [];

    shadow.innerHTML = `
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
        <p class="intro">面向全栈研发的 100 条高信噪比提示词与对话方式（每层 20 条），覆盖 ${xCount} 条 X 高赞原帖与 ${ghCount} 条 GitHub 高星工程仓库。全部中文模板与原文摘录均已离线内置，无需访问 X 即可阅读与一键复制。</p>
      </div>
      <div class="layer-tabs" role="tablist" aria-label="按五层 Engineering 筛选">
        <button type="button" class="tab ${this.activeLayer === '' ? 'active' : ''}" data-layer="">
          <span class="tab-code">全部五层</span>
          <span class="tab-sub">完整 100 条</span>
        </button>
        ${layers.map(l => `
          <button type="button" class="tab ${this.activeLayer === l.id ? 'active' : ''}" data-layer="${l.id}">
            <span class="tab-code">${escapeHtml(l.code)}</span>
            <span class="tab-sub">${escapeHtml(l.zh)} · 20</span>
          </button>
        `).join('')}
      </div>
      <div class="controls">
        <input type="search" id="eh-query" placeholder="搜索关键词：Playwright、Worktree、Ralph、SQL、CLAUDE.md、HITL..." value="${escapeHtml(this.query)}" />
        <select id="eh-stage" aria-label="按研发环节筛选">
          <option value="">全部研发环节</option>
          ${['需求与架构', '前端与交互', '后端与数据', '排障与重构', '测试与验收', '交付与编排']
            .map(s => `<option value="${s}" ${this.stage === s ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <select id="eh-source" aria-label="按来源筛选">
          <option value="">全部来源（100）</option>
          <option value="x" ${this.source === 'x' ? 'selected' : ''}>仅 X 原帖（${xCount}）</option>
          <option value="github" ${this.source === 'github' ? 'selected' : ''}>仅 GitHub（${ghCount}）</option>
        </select>
        <button type="button" id="eh-toggle-orig" class="toggle-btn">${this.allExpanded ? '收起全部原文' : '展开全部原文'}</button>
      </div>
      <div class="status-row">
        <span id="eh-count">加载中...</span>
        <span>离线内置原文 · 2026-12-03 核验</span>
      </div>
      <div id="eh-list"></div>
    `;

    shadow.querySelectorAll<HTMLButtonElement>('.tab').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeLayer = (btn.dataset.layer || '') as '' | EngineeringLayerId;
        shadow.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === btn));
        this.renderList();
      });
    });

    const queryEl = shadow.getElementById('eh-query') as HTMLInputElement;
    queryEl.addEventListener('input', () => {
      this.query = queryEl.value;
      this.renderList();
    });

    const stageEl = shadow.getElementById('eh-stage') as HTMLSelectElement;
    stageEl.addEventListener('change', () => {
      this.stage = stageEl.value;
      this.renderList();
    });

    const sourceEl = shadow.getElementById('eh-source') as HTMLSelectElement;
    sourceEl.addEventListener('change', () => {
      this.source = sourceEl.value as '' | 'x' | 'github';
      this.renderList();
    });

    const toggleEl = shadow.getElementById('eh-toggle-orig') as HTMLButtonElement;
    toggleEl.addEventListener('click', () => {
      this.allExpanded = !this.allExpanded;
      toggleEl.textContent = this.allExpanded ? '收起全部原文' : '展开全部原文';
      shadow.querySelectorAll<HTMLDetailsElement>('details.orig').forEach(d => {
        d.open = this.allExpanded;
      });
    });

    this.renderList();
  }

  private renderList() {
    const shadow = this.shadowRoot;
    if (!shadow) return;
    const listEl = shadow.getElementById('eh-list');
    const countEl = shadow.getElementById('eh-count');
    if (!listEl || !countEl) return;

    if (this.loadError) {
      countEl.textContent = '加载失败';
      listEl.innerHTML = `<div class="empty">加载五层工程提示词失败：${escapeHtml(this.loadError)}</div>`;
      return;
    }
    if (!this.data) {
      countEl.textContent = '正在加载 100 条提示词...';
      listEl.innerHTML = `<div class="empty">正在加载五层工程提示词数据...</div>`;
      return;
    }

    const term = this.query.trim().toLowerCase().replace(/^@/, '');
    const filtered = this.data.items.filter(it => {
      if (this.activeLayer && it.layer !== this.activeLayer) return false;
      if (this.stage && it.stage !== this.stage) return false;
      if (this.source && it.source !== this.source) return false;
      if (term) {
        const hay = `${it.index} ${it.layer} ${it.stage} ${it.title} ${it.prompt} ${it.why} ${it.srcBadge} ${it.original}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    countEl.textContent = `显示 ${filtered.length} / ${this.data.items.length} 条`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty">没有匹配的条目，请换个关键词或清空筛选条件。</div>`;
      return;
    }

    const byLayer = new Map<EngineeringLayerId, typeof filtered>();
    for (const item of filtered) {
      const arr = byLayer.get(item.layer) ?? [];
      arr.push(item);
      byLayer.set(item.layer, arr);
    }

    const groupsHtml = this.data.layers
      .filter(l => byLayer.has(l.id))
      .map(l => {
        const items = byLayer.get(l.id)!;
        return `
          <section class="group">
            <div class="group-head">
              <div class="group-title">
                <span class="group-code">${escapeHtml(l.code)}</span>
                <h3>${escapeHtml(l.name)} · ${escapeHtml(l.zh)}</h3>
                <span class="group-count">${items.length} 条</span>
              </div>
              <p class="group-desc">${escapeHtml(l.desc)}</p>
            </div>
            <div class="cards">
              ${items.map(it => `
                <article class="card">
                  <div class="card-top">
                    <div class="badges">
                      <span class="num">#${String(it.index).padStart(3, '0')}</span>
                      <span class="pill pill-layer">${escapeHtml(l.code)}</span>
                      <span class="pill">${escapeHtml(it.stage)}</span>
                      <span class="pill ${it.source === 'github' ? 'pill-github' : ''}">${escapeHtml(it.srcBadge)}</span>
                    </div>
                    <div class="card-actions">
                      <button type="button" class="reset-btn" data-index="${it.index}">重置</button>
                      <button type="button" class="copy-btn ${this.copiedIndex === it.index ? 'copied' : ''}" data-index="${it.index}">${this.copiedIndex === it.index ? '已复制 ✓' : '复制提示词'}</button>
                    </div>
                  </div>
                  <h4 class="card-title">${escapeHtml(it.title)}</h4>
                  <div class="prompt-box">
                    <span class="caret">❯</span>
                    <div class="prompt-text" contenteditable="plaintext-only" spellcheck="false" data-index="${it.index}">${this.renderEditablePrompt(it.index, it.prompt)}</div>
                  </div>
                  <p class="why"><strong>工程要点：</strong>${escapeHtml(it.why)}</p>
                  <details class="orig" ${this.allExpanded ? 'open' : ''}>
                    <summary>查看原文摘录与出处（离线内置）</summary>
                    <div class="orig-body">
                      <p class="orig-meta">${escapeHtml(it.srcMeta)} · <a href="${escapeHtml(it.srcUrl)}" target="_blank" rel="noopener noreferrer">打开原始链接 ↗</a></p>
                      <blockquote class="orig-quote">${escapeHtml(it.original)}</blockquote>
                    </div>
                  </details>
                </article>
              `).join('')}
            </div>
          </section>
        `;
      }).join('');

    listEl.innerHTML = groupsHtml;

    const itemByIndex = new Map(filtered.map(i => [i.index, i]));
    listEl.querySelectorAll<HTMLElement>('.prompt-text').forEach(el => {
      el.addEventListener('input', () => {
        const idx = Number(el.dataset.index);
        this.editedPrompts.set(idx, el.innerText);
      });
    });
    listEl.querySelectorAll<HTMLButtonElement>('.reset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        const item = itemByIndex.get(idx);
        if (!item) return;
        this.editedPrompts.delete(idx);
        const card = btn.closest('.card');
        const promptEl = card?.querySelector<HTMLElement>('.prompt-text');
        if (promptEl) promptEl.innerHTML = this.renderEditablePrompt(idx, item.prompt);
      });
    });
    listEl.querySelectorAll<HTMLButtonElement>('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        const card = btn.closest('.card');
        const promptEl = card?.querySelector<HTMLElement>('.prompt-text');
        const text = promptEl ? promptEl.innerText : (itemByIndex.get(idx)?.prompt ?? '');
        if (text) this.copyPrompt(text, idx);
      });
    });
  }

  private renderEditablePrompt(index: number, raw: string): string {
    const edited = this.editedPrompts.get(index);
    if (edited !== undefined) return escapeHtml(edited);
    return raw.split(/(\[[^\]\n]{1,40}\])/g).map(part => {
      const m = part.match(/^\[([^\]\n]{1,40})\]$/);
      if (!m) return escapeHtml(part);
      const inner = m[1]!;
      return `<span class="slot" data-placeholder="${escapeHtml(inner)}">${escapeHtml(inner)}</span>`;
    }).join('');
  }
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));
}

customElements.define('ccpw-engineering-handbook', CCPWEngineeringHandbook);
