import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { planModeContent } from '../../src/data/sections/plan-mode.js';
import { rulesContent } from '../../src/data/sections/rules.js';
import { hooksContent } from '../../src/data/sections/hooks.js';
import { skillsTopContent } from '../../src/data/sections/skills-top.js';
import { frameworkGuideContent } from '../../src/data/sections/framework-guide.js';
import { mattpocockContent } from '../../src/data/sections/mattpocock.js';
import { cometContent } from '../../src/data/sections/comet.js';
import { openspecContent } from '../../src/data/sections/openspec.js';
import { superpowersContent } from '../../src/data/sections/superpowers.js';
import { eccContent } from '../../src/data/sections/ecc.js';
import { gstackContent } from '../../src/data/sections/gstack.js';

const ALL_SECTIONS = [
  planModeContent,
  rulesContent,
  hooksContent,
  skillsTopContent,
  frameworkGuideContent,
  mattpocockContent,
  cometContent,
  openspecContent,
  superpowersContent,
  eccContent,
  gstackContent,
];

describe('sidebar nav & sections integrity', () => {
  it('导航中的所有非提示词条目均有对应的 section 数据', () => {
    const navSource = readFileSync(resolve(process.cwd(), 'src/components/ccpw-sidebar-nav.ts'), 'utf-8');
    const navIds = Array.from(navSource.matchAll(/\{\s*id:\s*'([^']+)'/g), m => m[1]!);
    expect(navIds.length).toBeGreaterThanOrEqual(13);
    expect(new Set(navIds).size).toBe(navIds.length);

    const sectionIds = new Set(ALL_SECTIONS.map(s => s.id));
    for (const id of navIds) {
      if (id === 'prompts' || id === 'engineering-100') continue;
      expect(sectionIds.has(id)).toBe(true);
    }
  });

  it('每个 section 均有标题、简介与有效仓库/文档链接', () => {
    for (const s of ALL_SECTIONS) {
      expect(s.label.trim().length).toBeGreaterThan(0);
      expect(s.intro.trim().length).toBeGreaterThan(20);
      expect(s.repoUrl).toMatch(/^https:\/\//);
      expect(s.install.length + s.skills.length + s.usage.length).toBeGreaterThan(0);
    }
  });
});
