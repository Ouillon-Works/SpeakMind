import { LIBRARY } from './data/library/index.js';
import { DEFAULT_DURATIONS } from './config.js';
export const spaces = [
  {
    id: 'general',
    name: '通用表达',
    desc: '日常分享、即兴演讲',
    icon: 'messages',
    color: 'green',
    template: 'prep',
    prompt: '向一位第一次听说「#」的朋友解释它，再举一个生活中的例子。',
  },
  {
    id: 'research',
    name: '科研学术',
    desc: '组会汇报、论文答辩',
    icon: 'cap',
    color: 'blue',
    template: 'weekly',
    prompt: '在组会上解释「#」如何影响你的研究判断，区分证据和推测，并提出验证计划。',
  },
  {
    id: 'work',
    name: '职场沟通',
    desc: '向上沟通、项目汇报',
    icon: 'case',
    color: 'amber',
    template: 'brief',
    prompt: '向主管说明「#」对当前项目的影响，推荐一个方案，并说清需要什么支持。',
  },
  {
    id: 'logic',
    name: '逻辑思辨',
    desc: '观点论证、批判思考',
    icon: 'scale',
    color: 'violet',
    template: 'debate',
    prompt: '围绕「#」提出一个观点，替反方提出有力质疑，再给出你的判断边界。',
  },
  {
    id: 'english',
    name: '英语表达',
    desc: '英语演讲、国际会议',
    icon: 'globe',
    color: 'cyan',
    template: 'pitch',
    prompt: 'Explain “#” to an international audience. Use one concrete example and invite a question.',
  },
  {
    id: 'custom',
    name: '自定义训练',
    desc: '自拟主题、自由练习',
    icon: 'sliders',
    color: 'rose',
    template: 'scqa',
    prompt: '围绕「#」完成一次自由陈述。先交代听众和目标，最后给出一个明确的行动建议。',
  },
];
export const frameworks = Object.fromEntries(
  [
    [
      'prep',
      'PREP 观点表达',
      '说服听众，明确立场',
      '提出一个观点|给出最重要的理由|描述具体事例|重申结论',
      '我认为…，理由是…。比如…，因此我建议…',
    ],
    [
      'weekly',
      '组会进展汇报',
      '向导师同步工作、争取指导',
      '一句话总结进展|展示证据与局限|定位当前困难|交代计划和需要的帮助',
      '这周最重要的发现是…，证据来自…，尚不能说明…。下周我会…，想请老师帮我判断…',
    ],
    [
      'brief',
      '结论先行',
      '向上沟通、争取资源',
      '明确建议|说明原因和影响|比较备选方案|提出决策请求',
      '我的建议是…。如果不调整…，另一个方案是…。请您确认…',
    ],
    [
      'debate',
      '正反论证',
      '检验观点是否经得起反驳',
      '界定命题|列出正方证据|提出最强反例|修正适用范围',
      '在…条件下，我支持…。依据是…。反方可能提出…，所以我的结论只适用于…',
    ],
    [
      'pitch',
      'Academic pitch',
      '面向跨领域听众讲研究',
      'What is the challenge?|Why does it matter?|Show the evidence|What remains open?',
      'The question is… It matters because… Our evidence suggests… One open question is…',
    ],
    [
      'scqa',
      'SCQA 问题引入',
      '开题陈述、引出问题',
      '描述背景|揭示矛盾|引出关键问题|给出回答',
      '过去我们通常…，但最近发现…。那么如何…？我建议…',
    ],
    [
      'star',
      'STAR 经历讲述',
      '面试、项目复盘',
      '交代情境|明确具体任务|解释个人行动|给出可核查的结果',
      '当时…，我负责…。我先…，再…。结果是…，我从中学到了…',
    ],
    [
      'imrad',
      'IMRaD 论文分享',
      '论文精读、答辩汇报',
      '研究问题与动机|研究方法|主要结果|解释与局限',
      '研究试图回答…，使用了…方法。主要结果为…，支持了…，但不足以证明…',
    ],
    [
      'mentor',
      '导师沟通',
      '从报告问题转向请求指导',
      '明确一个问题|说清已做尝试|比较解决方案|提出具体请求',
      '我卡在…，已经尝试…。我更倾向于…，因为…。想请老师判断…',
    ],
  ].map(([id, name, desc, steps, example]) => [
    id,
    { id, name, desc, steps: steps.split('|'), example },
  ]),
);
export const areas = [
  ...new Set(LIBRARY.filter((e) => e.mode === 'cognition').map((e) => e.discipline)),
];
export const goals = [
  '逻辑清晰',
  '语言精练',
  '说服力',
  '思考深度',
  '临场应变',
  '听众适配',
  '学术表达',
  '知识积累',
];
export const roles = [
  '自主学习者',
  '本科生',
  '硕士研究生',
  '博士研究生',
  '科研人员',
  '高校教师',
  '职场新人',
  '管理者',
  '创业者',
];
export const languages = { zh: '中文 · 附英文术语', mixed: '中英混合', en: '纯英文材料' };
export const spaceInfo = (id) => spaces.find((s) => s.id === id) || spaces[0];
function subset(raw, allowed) {
  return Array.isArray(raw) ? allowed.filter((k) => raw.includes(k)) : [];
}
export function normalize(value = {}) {
  const v = value || {};
  const enabled = subset(
    v.spaces,
    spaces.map((s) => s.id),
  );
  const selected = subset(v.goals, goals);
  const durations = Object.fromEntries(
    Object.entries(DEFAULT_DURATIONS).map(([k, d]) => {
      const n = v.durations?.[k];
      return [k, Number.isInteger(n) && n >= 30 && n <= 1800 ? n : d];
    }),
  );
  return {
    spaces: enabled.length ? enabled : spaces.map((s) => s.id),
    areas: subset(v.areas, areas),
    goals: selected.length ? selected : [goals[0]],
    role: roles.includes(v.role) ? v.role : roles[0],
    lang: Object.hasOwn(languages, v.lang) ? v.lang : 'zh',
    speech: v.speech === true,
    durations,
  };
}
export const pool = (p) =>
  LIBRARY.filter(
    (e) =>
      e.mode === 'cognition' &&
      (!p.areas.length || p.areas.includes(e.discipline)) &&
      (p.lang === 'mixed' || p.lang === e.lang),
  );
export function daily(list, date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return list[day % list.length] || null;
}
export function suggestedSpace(p) {
  const target = ['硕士研究生', '博士研究生', '科研人员', '高校教师'].includes(p.role)
    ? 'research'
    : ['管理者', '创业者', '职场新人'].includes(p.role)
      ? 'work'
      : 'general';
  return p.spaces.includes(target) ? target : p.spaces[0];
}
export function taskFor(entry, space, p, template) {
  const s = spaceInfo(space),
    scenario = ['research', 'labmeeting', 'upward'].includes(entry.mode);
  const type = { research: 'imrad', labmeeting: 'weekly', upward: 'mentor' }[entry.mode];
  const f = frameworks[template] || frameworks[type || s.template];
  const en = s.id === 'english' || entry.lang === 'en';
  const title = s.id === 'english' && entry.termEn ? `${entry.termEn} (${entry.term})` : entry.term;
  const prompt = scenario ? entry.term : s.prompt.replace('#', () => title);
  return {
    entry,
    space: s.id,
    spaceName: s.name,
    prompt,
    framework: f.name,
    steps: f.steps,
    durations: p.durations,
    goal: p.goals.join('、'),
    lang: en ? 'en' : 'zh',
    speech: p.speech,
  };
}
export function customEntry(term, notes = '') {
  return {
    id: 'own',
    mode: 'custom',
    term,
    lang: 'zh',
    discipline: '自拟主题',
    learn: {
      definition: notes || term,
      origin: '自拟题目 · 请从自己的实际经验中选取材料。',
      cases: ['尝试用一件亲历的小事解释你的观点。', '换位思考：听众最关切的是什么？'],
      misconceptions: '区分观察到的事实、你的解释和仍需确认的问题。',
      questions: ['希望对方听完记住什么？', '你的证据足够吗？'],
    },
    scaffold: frameworks.scqa.steps,
  };
}
export function historySummary(items, now = new Date()) {
  const days = new Set(items.map((i) => new Date(i.at).toDateString()));
  let streak = 0;
  const d = new Date(now);
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return {
    count: items.length,
    minutes: Math.round(items.reduce((a, i) => a + i.seconds, 0) / 60),
    streak,
  };
}
