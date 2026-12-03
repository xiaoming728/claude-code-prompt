import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { EngineeringHandbookData, EngineeringLayerId } from '../../src/types.js';

describe('engineering-prompts.json', () => {
  const filePath = resolve(process.cwd(), 'public/engineering-prompts.json');
  const data = JSON.parse(readFileSync(filePath, 'utf-8')) as EngineeringHandbookData;

  it('包含 5 层 Engineering 与 100 条去重提示词（每层 20 条）', () => {
    expect(data.layers).toHaveLength(5);
    expect(data.layers.map(l => l.id)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5']);
    expect(data.items).toHaveLength(100);

    const counts: Record<EngineeringLayerId, number> = { L1: 0, L2: 0, L3: 0, L4: 0, L5: 0 };
    const titles = new Set<string>();
    const indices = new Set<number>();

    for (const item of data.items) {
      counts[item.layer]++;
      expect(titles.has(item.title)).toBe(false);
      titles.add(item.title);
      expect(indices.has(item.index)).toBe(false);
      indices.add(item.index);
      expect(item.prompt.trim().length).toBeGreaterThan(10);
      expect(item.why.trim().length).toBeGreaterThan(5);
      expect(item.original.trim().length).toBeGreaterThan(10);
      expect(item.srcUrl).toMatch(/^https:\/\/(x\.com|github\.com)\//);
    }

    expect(counts).toEqual({ L1: 20, L2: 20, L3: 20, L4: 20, L5: 20 });
  });
});
