import { icon as i } from './icons.js';
import { escapeHtml as h } from './utils/html.js';
import { areas, spaces, roles, goals, languages, spaceInfo, normalize } from './practice.js';
export const q = (sel, root = document) => root.querySelector(sel);
export const all = (sel, root = document) => [...root.querySelectorAll(sel)];
export const brand = `<a href="#/" class="brand"><img width="42" height="42" src="./icons/icon-192.png" alt=""><strong>言知</strong><span>SpeakMind</span></a>`;
export const option = (key, label, active) =>
  `<option value="${h(key)}" ${active ? 'selected' : ''}>${h(label)}</option>`;
export const options = (items, value) =>
  Object.entries(items)
    .map(([k, v]) => option(k, v, k === value))
    .join('');
export const glyph = (s) => `<span class="tile ${s.color}">${i(s.icon, 26)}</span>`;
export const dateText = (date = new Date()) =>
  date.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
export const nav = [
  ['', 'home', '今日训练'],
  ['practice', 'sliders', '自由训练'],
  ['library', 'book', '知识库'],
  ['templates', 'templates', '表达模板'],
  ['history', 'history', '练习记录'],
  ['saved', 'bookmark', '我的收藏'],
  ['settings', 'settings', '偏好设置'],
];
export function links(page) {
  return nav
    .map(
      ([k, icon, name], n) =>
        `${n === 2 || n === 6 ? '<hr>' : ''}<a href="#/${k}" ${page === k ? 'aria-current="page"' : ''}>${i(icon, 21)}<span>${name}</span></a>`,
    )
    .join('');
}
export function title(name, aside = '') {
  return `<header class="pagehead"><h1>${name}</h1>${aside}</header>`;
}
let toastTimer;
export function notify(text) {
  const t = q('#toast');
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (t.hidden = true), 3200);
}
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem('sm.' + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function write(key, value) {
  try {
    localStorage.setItem('sm.' + key, JSON.stringify(value));
    return true;
  } catch {
    notify('本地空间不足或存储被禁用，未保存。');
    return false;
  }
}
export function dialog(heading, html) {
  const modal = q('#modal');
  if (modal.open) modal.close();
  modal.innerHTML = `<div class="dialog-title"><h2 id="dialog-title">${h(heading)}</h2><button class="square" aria-label="关闭" data-close>${i('x')}</button></div>${html}`;
  modal.setAttribute('aria-labelledby', 'dialog-title');
  q('[data-close]', modal).onclick = () => modal.close();
  modal.showModal();
  return modal;
}
export function grid(p, edit = false) {
  return `<div class="space-grid">${spaces
    .filter((s) => edit || p.spaces.includes(s.id))
    .map(
      (s) =>
        `<button type="button" class="space-card" data-space="${s.id}" ${edit ? `aria-pressed="${p.spaces.includes(s.id)}"` : ''}>${glyph(s)}<span class="space-copy"><b>${s.name}</b><small>${s.desc}</small></span>${edit ? `<span class="dotcheck">${i('check', 13)}</span>` : i('right', 17)}</button>`,
    )
    .join('')}</div>`;
}
export function toggleGroup(root, selector, required = false) {
  all(selector, root).forEach(
    (b) =>
      (b.onclick = () => {
        const on = b.getAttribute('aria-pressed') === 'true';
        if (required && on && all(`${selector}[aria-pressed=true]`, root).length === 1)
          return notify('请至少保留一项');
        b.setAttribute('aria-pressed', String(!on));
      }),
  );
}
export const chips = (list, selected, attr) =>
  `<div class="chips">${list.map((a) => `<button type="button" data-${attr}="${h(a)}" aria-pressed="${selected.includes(a)}">${h(a)}</button>`).join('')}</div>`;
export const selected = (root, attr) =>
  all(`[data-${attr}][aria-pressed=true]`, root).map((b) => b.dataset[attr]);
export function personal(p) {
  return `<div class="pair"><label>我的身份<select id="role">${roles.map((r) => option(r, r, r === p.role)).join('')}</select></label><label>学习材料<select id="lang">${options(languages, p.lang)}</select></label></div>
    <h3>感兴趣的领域 <small>不选则包含全部</small></h3>${chips(areas, p.areas, 'area')}
    <h3>训练目标 <small>可多选</small></h3>${chips(goals, p.goals, 'goal')}`;
}
export function getPersonal(root) {
  return {
    areas: selected(root, 'area'),
    goals: selected(root, 'goal'),
    role: q('#role', root).value,
    lang: q('#lang', root).value,
  };
}
export function onboarding(app, p, done) {
  let stage = 1,
    draft = p;
  function draw() {
    app.innerHTML = `<div class="welcome"><header>${brand}<button id="skip" class="link">使用默认设置 ${i('next', 16)}</button></header>
      <main><div class="steps"><span></span><span class="${stage === 2 ? '' : 'pale'}"></span> ${stage} / 2</div>
      <h1>${stage === 1 ? '你想在哪些场合说得更好？' : '想从哪些知识开始？'}</h1>
      <p class="sub">${stage === 1 ? '选择常用的训练空间，可多选，之后随时能改。' : '选好兴趣和目标，我们会据此推荐题目和表达任务。'}</p>
      ${stage === 1 ? grid(draft, true) : personal(draft)}
      <footer>${stage === 2 ? `<button class="link" id="prev">${i('back', 17)} 上一步</button>` : `<span>${i('lock', 15)} 无需登录，偏好只保存在本机</span>`}
      <button class="btn" id="next">${stage === 1 ? '下一步' : '进入言知'} ${i('next', 18)}</button></footer></main></div>`;
    toggleGroup(app, '[data-space]', true);
    toggleGroup(app, '[data-area]');
    toggleGroup(app, '[data-goal]', true);
    q('#skip').onclick = () => done(normalize());
    if (stage === 2)
      q('#prev').onclick = () => {
        draft = { ...draft, ...getPersonal(app) };
        stage = 1;
        draw();
      };
    q('#next').onclick = () => {
      if (stage === 1) {
        draft = { ...draft, spaces: selected(app, 'space') };
        stage = 2;
        draw();
      } else done(normalize({ ...draft, ...getPersonal(app) }));
    };
    window.scrollTo(0, 0);
  }
  draw();
}
export function durations(p) {
  return `<div class="duration-fields">${['学习', '思考', '表达']
    .map((name, n) => {
      const k = ['learn', 'think', 'record'][n];
      return `<label>${name} <small>分钟</small><input type="number" min="0.5" max="30" step="0.5" required name="${k}" value="${p.durations[k] / 60}"></label>`;
    })
    .join('')}</div>`;
}
export const getDurations = (root) =>
  Object.fromEntries(
    ['learn', 'think', 'record'].map((k) => [k, Number(q(`[name=${k}]`, root).value) * 60]),
  );
export function saveMark(favorites, e) {
  return `<button type="button" class="square favorite" aria-pressed="${favorites.includes(e.id)}" aria-label="${favorites.includes(e.id) ? '取消收藏' : '收藏'}" data-favorite="${h(e.id)}">${i('bookmark', 19)}</button>`;
}
export const modeNames = { research: '科研汇报', labmeeting: '组会汇报', upward: '向上沟通' };
export const initialSpace = (e, defaultSpace) =>
  e.mode === 'upward' ? 'work' : modeNames[e.mode] ? 'research' : defaultSpace;
