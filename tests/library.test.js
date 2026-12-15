import { describe, it, expect } from 'vitest';
import { LIBRARY, LIBRARY_VERSION, getEntryById, sampleEntry } from '../src/data/library/index.js';
import { validateEntry } from '../src/data/library/schema.js';

const DISCIPLINES = ['心理学', '认知科学', '经济学', '社会学', '哲学', '法学'];

describe('library 覆盖验收', () => {
  it('词条全部通过 schema 校验', () => {
    const bad = LIBRARY.map((e) => [e.id, validateEntry(e)]).filter(([, errs]) => errs.length > 0);
    expect(bad).toEqual([]);
  });
  it('id 全局唯一', () => {
    const ids = LIBRARY.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('总量 >= 85', () => {
    expect(LIBRARY.length).toBeGreaterThanOrEqual(85);
  });
  it('cognition 词条覆盖六大学科且各学科 >= 8 条', () => {
    const cog = LIBRARY.filter((e) => e.mode === 'cognition');
    for (const d of DISCIPLINES) {
      const n = cog.filter((e) => e.discipline === d).length;
      expect(n, d).toBeGreaterThanOrEqual(8);
    }
  });
  it('cognition 英文词条占比 15%~30%', () => {
    const cog = LIBRARY.filter((e) => e.mode === 'cognition');
    const en = cog.filter((e) => e.lang === 'en').length;
    const ratio = en / cog.length;
    expect(ratio).toBeGreaterThanOrEqual(0.15);
    expect(ratio).toBeLessThanOrEqual(0.3);
  });
  it('scenario 各模式 >= 10 条', () => {
    for (const m of ['research', 'labmeeting', 'upward']) {
      const n = LIBRARY.filter((e) => e.mode === m).length;
      expect(n, m).toBeGreaterThanOrEqual(10);
    }
  });
  it('getEntryById 与 sampleEntry 工作', () => {
    const first = LIBRARY[0];
    expect(getEntryById(first.id).id).toBe(first.id);
    const got = sampleEntry({ mode: first.mode, excludeIds: LIBRARY.map((e) => e.id) });
    expect(got).toBeNull();
  });
  it('LIBRARY_VERSION 是 v 开头的字符串', () => {
    expect(LIBRARY_VERSION).toMatch(/^v\d+\.\d+\.\d+$/);
  });
});
