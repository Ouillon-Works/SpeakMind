import { describe, it, expect } from 'vitest';
import { validateEntry } from '../src/data/library/schema.js';

const good = {
  id: 'psy-metacognition',
  mode: 'cognition',
  lang: 'zh',
  discipline: '心理学',
  term: '元认知',
  termEn: 'Metacognition',
  learn: {
    definition:
      '元认知是对自己认知过程的认知，即"思考自己的思考"的能力，它包括元认知知识、元认知体验和元认知监控三个组成部分。',
    origin: '由美国心理学家弗拉维尔于1976年提出。',
    cases: ['复习时判断自己是否真的掌握了知识点。', '演讲前预判听众会卡在哪里。'],
    misconceptions: '元认知不等于聪明，它是一种可以通过练习提升的监控能力。',
    questions: ['你上一次意识到自己理解错误是什么时候？', '如何用元认知改进你的复习方法？'],
  },
  scaffold: ['我对这个概念的理解是……', '它让我想到……', '应用到我自己的场景……'],
};

describe('validateEntry', () => {
  it('合法词条返回空数组', () => {
    expect(validateEntry(good)).toEqual([]);
  });
  it('缺字段时报出字段名', () => {
    const bad = { ...good, id: '', learn: { ...good.learn, questions: ['只有一条'] }, scaffold: [] };
    const errs = validateEntry(bad);
    expect(errs).toContain('id');
    expect(errs).toContain('learn.questions>=2');
    expect(errs).toContain('scaffold>=2');
  });
  it('cognition 模式必须有 discipline 和 termEn', () => {
    const bad = { ...good, discipline: undefined, termEn: undefined };
    const errs = validateEntry(bad);
    expect(errs).toContain('discipline');
    expect(errs).toContain('termEn');
  });
  it('scenario 模式不要求 discipline/termEn', () => {
    const s = { ...good, mode: 'research', discipline: undefined, termEn: undefined };
    expect(validateEntry(s)).toEqual([]);
  });
  it('cognition 英文词条允许 termEn 为空字符串，中文词条不允许', () => {
    const en = { ...good, lang: 'en', termEn: '' };
    expect(validateEntry(en)).toEqual([]);
    const zh = { ...good, lang: 'zh', termEn: '' };
    expect(validateEntry(zh)).toContain('termEn');
  });
  it('questions 超过 3 条时报错', () => {
    const bad = { ...good, learn: { ...good.learn, questions: ['一', '二', '三', '四'] } };
    expect(validateEntry(bad)).toContain('learn.questions>=2');
  });
});
