import { it, expect } from 'vitest';
import {
  spaces,
  frameworks,
  normalize,
  pool,
  taskFor,
  daily,
  customEntry,
  historySummary,
} from '../src/practice.js';
import { LIBRARY } from '../src/data/library/index.js';
it('restores safe preferences after old or malformed storage', () => {
  for (const v of [
    null,
    {},
    'oops',
    { spaces: ['---'], areas: [1], durations: { think: -1 }, speech: 'yes' },
  ]) {
    const p = normalize(v);
    expect(p.spaces.length).toBeGreaterThan(0);
    expect(p.speech).toBe(false);
    expect(p.durations.think).toBe(180);
  }
});
it('filters by topic and language, no silent fallback', () => {
  const a = pool(normalize({ areas: ['心理学'], lang: 'en' }));
  expect(a.length).toBeGreaterThan(0);
  expect(a.every((e) => e.discipline === '心理学' && e.lang === 'en')).toBe(true);
  expect(daily([], new Date())).toBeNull();
  expect(daily(a, new Date(2026, 3, 12))).toEqual(daily(a, new Date(2026, 3, 12)));
});
it('teaches one idea to six audiences with a structure', () => {
  const t = spaces.map((s) => taskFor(LIBRARY[0], s.id, normalize()));
  expect(new Set(t.map((t) => t.prompt)).size).toBe(6);
  expect(t.every((v) => v.steps.length >= 3 && v.prompt.includes(LIBRARY[0].term))).toBe(true);
  expect(taskFor(LIBRARY[0], 'research', normalize(), 'weekly').framework).toBe(frameworks.weekly.name);
});
it('custom materials are reusable', () => {
  const c = customEntry('我的论文', '研究目标');
  expect(c.term).toBe('我的论文');
  expect(c.learn.definition).toContain('研究目标');
});
it('daily streak counts distinct local days not retakes', () => {
  const date = (d) => new Date(2026, 3, d, 12).getTime();
  expect(
    historySummary(
      [12, 12, 11, 9].map((d) => ({ at: date(d), seconds: 60 })),
      new Date(date(12)),
    ),
  ).toMatchObject({ streak: 2, count: 4, minutes: 4 });
});

it('lets a speaker keep a concept and change audience without switching languages', () => {
  const p = normalize({ lang: 'zh', role: '科研人员' });
  const task = taskFor(LIBRARY[0], 'work', p);
  expect(task.prompt).toContain('主管');
  expect(task.lang).toBe('zh');
  expect(task.framework).toBe('结论先行');
  const en = taskFor(LIBRARY[0], 'english', p);
  expect(en.lang).toBe('en');
  expect(en.prompt).toContain('Metacognition');
});
