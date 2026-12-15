import { LIBRARY, getEntryById } from '../data/library/index.js';
import {
  spaces,
  spaceInfo,
  areas,
  taskFor,
  frameworks,
  suggestedSpace,
  customEntry,
} from '../practice.js';
import { escapeHtml as h } from '../utils/html.js';
import { icon as i } from '../icons.js';
import {
  title,
  q,
  all,
  saveMark,
  options,
  option,
  notify,
  modeNames,
  initialSpace,
  durations,
  getDurations,
  dialog,
} from '../ui.js';
const frameChoices = (key) =>
  Object.values(frameworks)
    .map((f) => option(f.id, f.name, f.id === key))
    .join('');
const labels = Object.fromEntries(spaces.map((s) => [s.id, s.name]));
const disciplines = Object.fromEntries(areas.map((a) => [a, a]));
export function practice(root, { prefs: p, params, start, today }) {
  const entry = getEntryById(params.get('entry')) || today || LIBRARY[0];
  const space = spaceInfo(params.get('space') || initialSpace(entry, suggestedSpace(p)));
  const type = Object.hasOwn(modeNames, entry.mode) ? entry.mode : 'concept';
  const useCustom = space.id === 'custom' && !params.has('entry');
  const init = useCustom ? 'own' : type;
  const templates = { research: 'imrad', labmeeting: 'weekly', upward: 'mentor' };
  const f = Object.hasOwn(frameworks, params.get('frame'))
    ? params.get('frame')
    : templates[init] || space.template;
  root.innerHTML =
    title('自由训练') +
    `<form id="customize" class="columns"><section class="panel fields">
    <h2>设置练习</h2><div class="pair"><label>训练空间<select id="space">${options(labels, space.id)}</select></label>
    <label>出题方式<select id="source">${options({ concept: '跨学科概念', ...modeNames, own: '自拟主题' }, init)}</select></label></div>
    <div id="built"><div class="pair"><label id="area-wrap">知识领域<select id="discipline">${options({ '': '全部领域', ...disciplines }, entry.discipline || '')}</select></label>
    <label>材料语言<select id="language">${options({ mixed: '中英混合', zh: '中文', en: '英文' }, p.lang === 'mixed' ? 'mixed' : entry.lang)}</select></label></div>
    <label>练习题目<select id="entry"></select></label></div>
    <div id="own"><label>主题<input id="topic" placeholder="例如：向导师解释论文的新思路" maxlength="100"></label><label>准备材料<textarea id="material" maxlength="6000" placeholder="粘贴自己的提纲、摘要或问题。可留空。" rows="5"></textarea></label></div>
    <label>表达模板<select id="frame">${frameChoices(f)}</select></label>${durations(p)}</section>
    <aside class="panel preview"><div class="kicker">${i('mic', 17)} 本次任务</div><div id="summary"></div>
    <button class="btn" id="start">开始训练 ${i('next', 18)}</button></aside></form>`;
  const input = (id) => q('#' + id, root);
  function refreshEntries(preferred) {
    const source = input('source').value;
    const concept = source === 'concept';
    input('built').hidden = source === 'own';
    input('own').hidden = source !== 'own';
    input('topic').required = source === 'own';
    input('language').parentElement.parentElement.hidden = !concept;
    const lang = input('language').value;
    const area = input('discipline').value;
    const entries = LIBRARY.filter((e) =>
      concept
        ? e.mode === 'cognition' &&
          (!area || e.discipline === area) &&
          (lang === 'mixed' || e.lang === lang)
        : e.mode === source,
    );
    input('entry').innerHTML = entries.map((e) => option(e.id, e.term, e.id === preferred)).join('');
  }
  function current() {
    const e =
      input('source').value === 'own'
        ? customEntry(input('topic').value.trim() || '我的主题', input('material').value.trim())
        : getEntryById(input('entry').value);
    return (
      e &&
      taskFor(e, input('space').value, { ...p, durations: getDurations(root) }, input('frame').value)
    );
  }
  function update() {
    const task = current();
    input('start').disabled = !task;
    input('summary').innerHTML = task
      ? `<h2>${h(task.entry.term)}</h2><p>${h(task.prompt)}</p><h3>${h(task.framework)}</h3><ol>${task.steps.map((step) => `<li>${h(step)}</li>`).join('')}</ol>`
      : '<p>暂无匹配的材料，请试试其他领域或语言。</p>';
  }
  refreshEntries(entry.id);
  update();
  input('customize').oninput = (e) => {
    const id = e.target.id;
    if (id === 'space') {
      const s = spaceInfo(input('space').value);
      input('frame').value = s.template;
      if (s.id === 'custom') {
        input('source').value = 'own';
        refreshEntries();
      }
      if (['labmeeting', 'research', 'upward'].includes(input('source').value)) {
        input('source').value = 'concept';
        refreshEntries(entry.id);
      }
    }
    if (id === 'source') {
      const mode = input('source').value;
      if (templates[mode]) input('space').value = mode === 'upward' ? 'work' : 'research';
      input('frame').value = templates[mode] || spaceInfo(input('space').value).template;
    }
    if (['source', 'discipline', 'language'].includes(id)) refreshEntries(entry.id);
    update();
  };
  input('customize').onsubmit = (e) => {
    e.preventDefault();
    if (input('source').value === 'own' && !input('topic').value.trim())
      return notify('请填写练习主题');
    const t = current();
    if (t) start(t);
  };
}
export function library(root, { prefs: p, favorites, toggle, onlySaved }) {
  root.innerHTML =
    title(
      onlySaved ? '我的收藏' : '知识库',
      `<span class="sub">${areas.length} 个学科 · ${LIBRARY.length} 份材料</span>`,
    ) +
    `
  <div class="searchrow"><label>${i('search', 20)}<input type="search" id="search" placeholder="搜索中文词条、英文术语或场景" aria-label="搜索"></label>
    <select aria-label="分类" id="category">${options({ '': '全部分类', ...disciplines, ...modeNames }, '')}</select></div><div id="results" class="catalog"></div>`;
  function show() {
    const f = q('#category').value;
    const s = q('#search').value.trim().toLowerCase();
    const items = LIBRARY.filter(
      (e) =>
        (!onlySaved || favorites.includes(e.id)) &&
        (!f || e.mode === f || e.discipline === f) &&
        [e.term, e.termEn, e.discipline, modeNames[e.mode]].join(' ').toLowerCase().includes(s),
    );
    q('#results').innerHTML =
      items
        .map(
          (e) =>
            `<article class="panel entry"><button class="entry-link" data-entry="${e.id}"><small>${h(e.discipline || modeNames[e.mode])}</small><b>${h(e.term)}</b>${e.termEn ? `<span>${h(e.termEn)}</span>` : ''}<p>${h(e.learn.definition)}</p></button>${saveMark(favorites, e)}</article>`,
        )
        .join('') ||
      `<div class="empty">${i('book', 34)}<h3>${onlySaved && !favorites.length ? '还没有收藏' : '没有找到匹配的材料'}</h3><p>${onlySaved && !favorites.length ? '在知识库点击书签，就可以把下次想讲的题目留在这里。' : '试试其他关键词或分类。'}</p><button type="button" class="btn secondary" id="reset-search">${onlySaved && !favorites.length ? '浏览知识库' : '清空筛选'}</button></div>`;
    const reset = q('#reset-search');
    if (reset)
      reset.onclick = () => {
        if (onlySaved && !favorites.length) {
          location.hash = '#/library';
          return;
        }
        q('#search').value = '';
        q('#category').value = '';
        show();
      };
    all('[data-favorite]').forEach(
      (b) =>
        (b.onclick = () => {
          toggle(b.dataset.favorite);
          show();
        }),
    );
    all('[data-entry]').forEach(
      (b) =>
        (b.onclick = () => {
          const e = getEntryById(b.dataset.entry);
          const modal = dialog(
            e.term,
            `<div class="reading"><div class="kicker">${h(e.discipline || modeNames[e.mode])} ${h(e.termEn || '')}</div><p>${h(e.learn.definition)}</p><h3>背景</h3><p>${h(e.learn.origin)}</p><h3>举例</h3>${e.learn.cases.map((c) => `<p>${h(c)}</p>`).join('')}<h3>容易误解的地方</h3><p>${h(e.learn.misconceptions)}</p><h3>想一想</h3>${e.learn.questions.map((c) => `<p>${h(c)}</p>`).join('')}</div><a class="btn" href="#/practice?entry=${e.id}&space=${initialSpace(e, suggestedSpace(p))}">用这题练习 ${i('next', 18)}</a>`,
          );
          q('a', modal).onclick = () => modal.close();
        }),
    );
  }
  q('#search').oninput = show;
  q('#category').onchange = show;
  show();
}
export function templates(root) {
  root.innerHTML =
    title('表达模板', `<span class="sub">${Object.keys(frameworks).length} 种表达结构</span>`) +
    `<div class="catalog">${Object.values(frameworks)
      .map(
        (f) =>
          `<article class="panel framework"><span class="kicker">${i('templates', 17)} ${h(f.desc)}</span><h2>${h(f.name)}</h2><ol>${f.steps.map((step) => `<li>${h(step)}</li>`).join('')}</ol><p>${h(f.example)}</p><a class="link" href="#/practice?frame=${f.id}&space=${spaces.find((s) => s.template === f.id)?.id || (['imrad', 'mentor'].includes(f.id) ? 'research' : 'work')}">套用模板 ${i('next', 16)}</a></article>`,
      )
      .join('')}</div>`;
}
