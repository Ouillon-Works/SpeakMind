import { brand, read } from './shell.js';
import { showGuide } from './views/guide.js';
import { icon as i } from './icons.js';
import { escapeHtml as h } from './utils/html.js';
import {
  normalize,
  pool,
  daily,
  suggestedSpace,
  spaceInfo,
  taskFor,
  historySummary,
} from './practice.js';
import {
  q,
  all,
  links,
  dateText,
  title,
  grid,
  saveMark,
  onboarding,
  notify,
  write,
  dialog,
} from './ui.js';
import { practice, library, templates } from './views/explore.js';
import { settings, history, recordRow, bindRecords } from './views/account.js';
import { renderSession } from './views/practice-session.js';
import { renderCoach } from './views/coach.js';
import { saveAudio, deleteAudio } from './services/audiodb.js';

const app = q('#app');
let configured, prefs;
let favorites = read('favorites', []),
  records = read('records', []);
if (!Array.isArray(favorites)) favorites = [];
if (!Array.isArray(records)) records = [];
let ai = null,
  cleanup,
  active = null,
  picked,
  todayKey = '';
function go(path) {
  if (location.hash === `#/${path}`) render();
  else location.hash = `#/${path}`;
}
function savePrefs(p) {
  const saved = write('prefs', p);
  prefs = p;
  configured = true;
  picked = null;
  go('');
  if (saved) notify('训练偏好已保存');
}
function toggle(id) {
  const list = favorites.includes(id) ? favorites.filter((v) => v !== id) : [...favorites, id];
  if (write('favorites', list)) favorites.splice(0, favorites.length, ...list);
}
function start(task, resume = null) {
  const begin = () => {
    active = { task: { ...task, speech: prefs.speech }, resume };
    go('session');
  };
  if (!resume && !task.retry && read('resume', null)?.task) {
    const ask = dialog(
      '开始新的训练？',
      '<p>上一次还在学习或构思。新训练会替换未完成的进度，不影响已经保存的记录。</p><div class="actions"><button class="btn" id="replace">开始新训练</button><button class="btn secondary" id="keep">保留进度</button></div>',
    );
    q('#replace', ask).onclick = () => {
      ask.close();
      begin();
    };
    q('#keep', ask).onclick = () => ask.close();
  } else begin();
}
function retry(row) {
  start({ ...row.task, parentId: row.id, retry: true, durations: prefs.durations });
}
function remove(id) {
  const next = records.filter((r) => r.id !== id);
  if (write('records', next)) {
    records = next;
    render();
  }
}
function coach(root) {
  const { task, result } = active;
  const id = crypto.randomUUID();
  let audioId;
  async function onSave(payload) {
    let pending = false;
    if (result.blob && !audioId) {
      audioId = await saveAudio(result.blob);
      pending = true;
    }
    const row = {
      id,
      at: Date.now(),
      task,
      seconds: result.seconds,
      notes: result.notes,
      audioId,
      ...payload,
    };
    const next = [row, ...records.filter((r) => r.id !== id)];
    if (!write('records', next)) {
      if (pending) {
        await deleteAudio(audioId);
        audioId = null;
      }
      throw new Error('Local storage full');
    }
    records = next;
    return id;
  }
  cleanup = renderCoach(root, task, result, {
    ai,
    onSave,
    onRetry: (id) => retry(records.find((r) => r.id === id)),
    onExit: () => go(''),
  });
}
function home(root, ctx) {
  const { today: e, choices } = ctx;
  const s = spaceInfo(suggestedSpace(prefs));
  const resume = read('resume', null);
  const stats = historySummary(records);
  const { learn, think, record } = prefs.durations;
  root.innerHTML =
    title('今日训练', `<div class="day">${i('date', 17)} ${dateText()}</div>`) +
    `
    ${resume?.task?.entry ? `<button class="resume" id="resume">${i('play', 17)} 继续上次${resume.phase === 'think' ? '构思' : '学习'} · ${h(resume.task.entry.term)}${i('right', 17)}</button>` : ''}
    ${
      e
        ? `<section class="daily">
      <div class="eyebrow"><span>${i('spark', 16)} 今日一题</span><em></em>${h(e.discipline)}</div>
      <h2 class="${e.term.length > 10 ? 'long' : ''}">${h(e.term)}</h2>
      <p class="term-en">${h(e.termEn || 'English practice')}</p>
      <div class="timing">${i('clock', 16)}<span>学习 ${learn / 60} 分钟</span><em></em><span>思考 ${think / 60} 分钟</span><em></em><span>表达 ${record / 60} 分钟</span></div>
      <div class="actions"><button class="btn" id="begin">${i('mic', 19)} 开始训练</button><button class="link" id="shuffle" ${choices.length < 2 ? 'disabled' : ''}>${i('shuffle', 17)} 换一题</button></div>
      ${saveMark(favorites, e)}</section>`
        : `<div class="empty">这个组合暂时没有题目。<a href="#/settings">更改偏好</a></div>`
    }
    <section class="section"><div class="section-title"><h2>训练空间</h2><a class="link" href="#/settings">${i('sliders', 16)} 管理空间</a></div>${grid(prefs)}</section>
    <section class="section"><div class="section-title"><h2>练习足迹</h2><a class="link" href="#/history">全部记录 ${i('right', 16)}</a></div>
    <div class="footprints">${[
      ['flame', '连续练习', stats.streak, '天'],
      ['done', '累计练习', stats.count, '次'],
      ['clock', '表达时长', stats.minutes, '分钟'],
    ]
      .map(([a, b, c, d]) => `<div>${i(a, 19)} <span>${b}</span> <strong>${c}</strong> ${d}</div>`)
      .join('')}</div>
    <div class="records">${records.slice(0, 3).map(recordRow).join('')}</div></section>`;
  if (e) {
    q('#begin').onclick = () => start(taskFor(e, s.id, prefs));
    q('#shuffle').onclick = () => {
      const rest = choices.filter((c) => c.id !== e.id);
      picked = rest[Math.floor(Math.random() * rest.length)];
      home(root, { ...ctx, today: picked });
    };
    q('[data-favorite]').onclick = () => {
      toggle(e.id);
      home(root, ctx);
    };
  }
  if (q('#resume')) q('#resume').onclick = () => start(resume.task, resume);
  all('[data-space]').forEach(
    (b) =>
      (b.onclick = () =>
        go(
          `practice?space=${b.dataset.space}${b.dataset.space !== 'custom' && e ? '&entry=' + e.id : ''}`,
        )),
  );
  bindRecords(root, ctx);
}
function render() {
  cleanup?.();
  cleanup = null;
  if (q('#modal').open) q('#modal').close();
  const [page, query] = (location.hash.slice(2) || '').split('?');
  window.scrollTo(0, 0);
  if (!configured) {
    setup(prefs);
    return;
  }
  if (page === 'guide') {
    showGuide(app, { onSetup: () => go('settings'), onExit: () => go(''), prefs });
    return;
  }
  if (['session', 'review'].includes(page)) {
    if (!active || (page === 'review' && !active.result) || (page === 'session' && active.result)) {
      go('');
      return;
    }
    app.innerHTML = '<main class="focused"></main>';
    const focus = q('.focused');
    if (page === 'session')
      cleanup = renderSession(
        focus,
        active.task,
        (result) => {
          active.result = result;
          go('review');
        },
        () => go(''),
        active.resume,
      );
    else coach(focus);
    return;
  }
  active = null;
  app.innerHTML = `<aside class="sidebar">${brand}<nav>${links(page)}</nav><div class="local">${i('lock', 15)} 数据保存在本机</div></aside>
    <div class="mobilebar">${brand}<button id="menu" class="square" aria-label="菜单">${i('menu', 23)}</button></div>
    <div class="canvas"><main class="content"></main></div>`;
  q('#menu').onclick = () => {
    const m = dialog('导航', `<nav>${links(page)}</nav>`);
    all('a', m).forEach((a) => (a.onclick = () => m.close()));
  };
  const choices = pool(prefs);
  const now = new Date().toDateString();
  if (now !== todayKey) {
    todayKey = now;
    picked = null;
  }
  const ctx = {
    prefs,
    records,
    favorites,
    savePrefs,
    ai,
    setAI: (v) => (ai = v),
    choices,
    today: picked || daily(choices),
    toggle,
    retry,
    remove,
    start,
    params: new URLSearchParams(query),
    onlySaved: page === 'saved',
  };
  const views = { practice, library, templates, history, saved: library, settings };
  (Object.hasOwn(views, page) ? views[page] : home)(q('main'), ctx);
}
function setup(draft) {
  onboarding(app, draft, savePrefs, (edited) => {
    showGuide(app, {
      startAtExample: true,
      onSetup: () => setup(edited),
      onExit: () => savePrefs(normalize()),
    });
  });
}
// Change the daily card after midnight without disturbing a session or an open dialog.
function refreshDay() {
  if (!document.hidden && q('.daily') && !q('#modal').open && todayKey !== new Date().toDateString())
    render();
}
export function mount(saved, skipSetup) {
  configured = !!saved;
  prefs = normalize(saved);
  window.addEventListener('hashchange', render);
  document.addEventListener('visibilitychange', refreshDay);
  setInterval(refreshDay, 60000);
  if (!configured && skipSetup) savePrefs(prefs);
  else render();
}
