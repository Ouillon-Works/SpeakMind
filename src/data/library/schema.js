const MODES = ['cognition', 'research', 'labmeeting', 'upward'];
const LANGS = ['zh', 'en'];

export function validateEntry(e) {
  const errs = [];
  if (!e.id) errs.push('id');
  if (!MODES.includes(e.mode)) errs.push('mode');
  if (!LANGS.includes(e.lang)) errs.push('lang');
  if (!e.term) errs.push('term');
  if (e.mode === 'cognition' && !e.discipline) errs.push('discipline');
  if (e.mode === 'cognition' && e.lang === 'zh' && !e.termEn) errs.push('termEn');
  const l = e.learn || {};
  if (!l.definition || l.definition.length < 40) errs.push('learn.definition>=40');
  if (!l.origin) errs.push('learn.origin');
  if (!Array.isArray(l.cases) || l.cases.length < 2) errs.push('learn.cases>=2');
  if (!l.misconceptions || l.misconceptions.length < 20) errs.push('learn.misconceptions');
  if (!Array.isArray(l.questions) || l.questions.length < 2 || l.questions.length > 3) errs.push('learn.questions>=2');
  if (!Array.isArray(e.scaffold) || e.scaffold.length < 2) errs.push('scaffold>=2');
  return errs;
}