import { describe, expect, it } from 'vitest';
import { LIBRARY, LIBRARY_VERSION, getEntryById, sampleEntry } from '../src/data/library/index.js';
import { validateEntry } from '../src/data/library/schema.js';
import { psychology } from '../src/data/library/psychology.js';
import { cognition } from '../src/data/library/cognition.js';
import { economics } from '../src/data/library/economics.js';
import { sociology } from '../src/data/library/sociology.js';
import { philosophy } from '../src/data/library/philosophy.js';
import { law } from '../src/data/library/law.js';
import { scenarios } from '../src/data/library/scenarios.js';

const disciplines = [
  '统计学',
  '传播学',
  '管理学',
  '教育学',
  '人工智能',
  '历史学',
  '伦理学',
  '语言学',
  '科学哲学',
];
const original = [
  ...psychology,
  ...cognition,
  ...economics,
  ...sociology,
  ...philosophy,
  ...law,
  ...scenarios,
];
const originalIds = original.map(({ id }) => id);
const added = LIBRARY.filter(({ id }) => !originalIds.includes(id));
const han = /\p{Script=Han}/u;
const normalize = (term) =>
  term
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '');

function learningText({ term, learn, scaffold }) {
  const { definition, origin, cases, misconceptions, questions } = learn;
  return [term, definition, origin, ...cases, misconceptions, ...questions, ...scaffold];
}

describe('词库扩展', () => {
  it('保留原词条，新增 45 条认知词条并更新版本', () => {
    expect(LIBRARY.filter(({ id }) => originalIds.includes(id))).toEqual(original);
    expect(added).toHaveLength(45);
    expect(added.every(({ mode }) => mode === 'cognition')).toBe(true);
    expect(LIBRARY_VERSION).toBe('v1.1.0');
  });

  it.each(disciplines)('%s 包含 4 条带英文术语的中文词条和 1 条全英文词条', (discipline) => {
    const group = added.filter((entry) => entry.discipline === discipline);
    expect(group.map(({ lang }) => lang).sort()).toEqual(['en', 'zh', 'zh', 'zh', 'zh']);
    for (const entry of group) {
      for (const text of learningText(entry)) {
        expect(text, entry.id).toMatch(entry.lang === 'zh' ? han : /[A-Za-z]/);
        if (entry.lang === 'en') expect(text, entry.id).not.toMatch(han);
      }
      if (entry.lang === 'zh') {
        expect(entry.termEn, entry.id).toMatch(/[A-Za-z]/);
        expect(entry.termEn, entry.id).not.toMatch(han);
      }
    }
  });

  it('新增概念通过 schema 校验、内容完整，且术语不重复', () => {
    expect(added).toHaveLength(45);
    const seen = new Set(
      original.flatMap(({ term, termEn }) => [term, termEn].filter(Boolean).map(normalize)),
    );
    for (const entry of added) {
      expect(validateEntry(entry), entry.id).toEqual([]);
      for (const list of [entry.learn.cases, entry.learn.questions]) {
        expect(list, entry.id).toHaveLength(2);
        expect(new Set(list.map((text) => text.trim())).size, entry.id).toBe(2);
      }
      for (const term of [entry.term, entry.termEn].filter(Boolean)) {
        const key = normalize(term);
        expect(seen.has(key), term).toBe(false);
        seen.add(key);
      }
    }
  });

  it('可以通过既有 API 查找和抽取新增词条', () => {
    const entry = added.find(({ lang }) => lang === 'en');
    expect(entry).toBeDefined();
    expect(getEntryById(entry.id)).toBe(entry);
    expect(
      sampleEntry({
        mode: 'cognition',
        lang: 'en',
        excludeIds: LIBRARY.filter((e) => e !== entry).map(({ id }) => id),
      }),
    ).toBe(entry);
  });
});
