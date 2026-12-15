import { buildCoachPrompt, buildQuickReview } from '../services/coach.js';
import '../styles/coach.css';

const dimensions = [
  ['clarity', '表达清楚', '听众能用一句话复述我的观点吗？'],
  ['structure', '结构有序', '观点、理由与结尾能连贯地接起来吗？'],
  ['specificity', '例子具体', '我给出了一个能让人想象的细节吗？'],
];

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '未记录';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/** Mounts one review; call the returned function when leaving this view. */
export function renderCoach(root, task, result, { onSave, onRetry, onExit, ai }) {
  const doc = root.ownerDocument;
  const platform = doc.defaultView ?? globalThis;
  const listeners = new AbortController();
  const listen = (element, event, callback) =>
    element.addEventListener(event, callback, { signal: listeners.signal });
  const node = (tag, className, text) => {
    const el = doc.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  };
  const status = () => {
    const el = node('p', 'sm-coach__status');
    el.setAttribute('role', 'status');
    return el;
  };
  const button = (text, secondary = false) => {
    const el = node('button', secondary ? 'btn secondary' : 'btn', text);
    el.type = 'button';
    return el;
  };
  const section = (number, title, intro) => {
    const el = node('section', 'sm-coach__card');
    el.append(
      node('p', 'sm-coach__index', `复盘 / ${number}`),
      node('h2', 'sm-coach__section-title', title),
      node('p', 'sm-coach__subtext', intro),
    );
    return el;
  };
  const textField = (title, value, rows, placeholder = '') => {
    const label = node('label', 'sm-coach__field');
    const field = node('textarea', 'sm-coach__textarea');
    field.value = value;
    field.rows = rows;
    field.placeholder = placeholder;
    label.append(node('span', 'sm-coach__field-title', title), field);
    return { label, field };
  };

  const view = node('div', 'sm-coach');
  view.lang = 'zh-CN';
  const header = node('header', 'sm-coach__header');
  const hero = node('div', 'sm-coach__hero');
  const term = task.entry?.term || '本次练习';
  const englishTerm = task.entry?.termEn;
  hero.append(
    node('p', 'sm-coach__index', `表达练习 / ${task.spaceName || task.space || '练习复盘'}`),
    node('h1', 'sm-coach__title', '练习复盘'),
    node(
      'p',
      'sm-coach__term',
      englishTerm && englishTerm !== term ? `${term} · ${englishTerm}` : term,
    ),
  );
  const assignment = node('div', 'sm-coach__assignment');
  assignment.append(
    node('p', 'sm-coach__index', '本次题目'),
    node('p', 'sm-coach__prompt', task.prompt || term),
  );
  const exerciseDetails = [task.framework, task.goal].filter(Boolean);
  if (exerciseDetails.length)
    assignment.append(node('p', 'sm-coach__subtext', exerciseDetails.join(' · ')));
  header.append(hero, assignment);

  const grid = node('div', 'sm-coach__grid');
  const playback = section('01', '回听与校订', '边听边核对转写，先把想说的话写准确。');
  const recording = node('div', 'sm-coach__recording');
  recording.append(
    node('p', 'sm-coach__recording-title', `练习用时 · ${formatDuration(result.seconds)}`),
  );
  let audio;
  let objectURL;
  if (result.blob) {
    try {
      objectURL = platform.URL.createObjectURL(result.blob);
      audio = node('audio', 'sm-coach__audio');
      audio.controls = true;
      audio.preload = 'metadata';
      audio.setAttribute('aria-label', '回放本次练习录音');
      audio.src = objectURL;
      recording.append(audio);
    } catch {
      recording.append(node('p', 'sm-coach__subtext', '当前环境无法回放录音，可以继续校订文字。'));
    }
  } else {
    recording.append(node('p', 'sm-coach__subtext', '本次没有可回放的录音。'));
  }
  const transcript = textField(
    '练习转写',
    result.transcript ?? '',
    7,
    '没有转写？可以在这里手动记下你说的话。',
  );
  if (task.lang === 'en') transcript.field.lang = 'en';
  const quickReview = node('section', 'sm-coach__quick');
  const quickObservation = node('p', 'sm-coach__quick-line');
  const quickAction = node('p', 'sm-coach__quick-line');
  quickReview.append(
    node('h3', 'sm-coach__quick-title', '本地复盘 · 文字线索'),
    node('p', 'sm-coach__subtext', '仅在本机查找转写里的提示语，不使用 AI，也不分析音频。'),
    quickObservation,
    quickAction,
  );
  playback.append(recording, transcript.label);
  if (result.notes?.trim()) {
    const notes = node('div', 'sm-coach__notes');
    notes.append(
      node('p', 'sm-coach__field-title', '练习笔记（不随提示词发送）'),
      node('p', 'sm-coach__note-text', result.notes),
    );
    playback.append(notes);
  }

  const assessment = section(
    '02',
    '给自己打分',
    '这是你的自评，不是 AI 评分。每项独立选择，也可以留空。',
  );
  const scores = node('div', 'sm-coach__scores');
  const fields = dimensions.map(([key, title, description]) => {
    const row = node('label', 'sm-coach__score');
    const wording = node('span', 'sm-coach__score-copy');
    wording.append(
      node('span', 'sm-coach__field-title', title),
      node('span', 'sm-coach__subtext', description),
    );
    const select = node('select', 'sm-coach__select');
    for (const [value, caption] of [
      ['', '未评分'],
      ['1', '1 分'],
      ['2', '2 分'],
      ['3', '3 分'],
      ['4', '4 分'],
      ['5', '5 分'],
    ]) {
      const option = node('option', '', caption);
      option.value = value;
      select.append(option);
    }
    row.append(wording, select);
    scores.append(row);
    return [key, select];
  });
  assessment.append(
    scores,
    node('p', 'sm-coach__subtext sm-coach__scale-note', '1 分：还需练习　·　5 分：做得很稳'),
  );
  assessment.append(quickReview);
  grid.append(playback, assessment);

  const provider = ai && typeof ai.request === 'function' ? ai : null;
  const review = section(
    '03',
    '获取文字反馈（可选）',
    '复制提示词到任意聊天应用，再将收到的反馈粘贴回来。也可以直接写下自己的复盘。',
  );
  const reviewActions = node('div', 'sm-coach__actions');
  const copy = button('复制提示词', true);
  const send = provider ? button('发送文本获取反馈', true) : null;
  reviewActions.append(copy);
  if (send) reviewActions.append(send);
  const privacy = node(
    'p',
    'sm-coach__subtext',
    provider
      ? `只在你点击「发送文本获取反馈」时，才会向 ${provider.name} 发送下方提示词中的题目资料与转写。不发送录音、笔记或自评分。成功后会替换下方反馈；没有转写时不可发送。`
      : '提示词只含题目资料与转写，不含录音、笔记或自评分。是否分享由你决定。',
  );
  const preview = node('details', 'sm-coach__preview');
  const prompt = textField('将发送或复制的提示词', '', 8);
  prompt.field.readOnly = true;
  preview.append(node('summary', 'sm-coach__summary', '查看提示词'), prompt.label);
  const copyStatus = status();
  const providerStatus = status();
  const feedback = textField('反馈内容', '', 5, '粘贴反馈，或写下下一轮最想改进的地方。');
  review.append(privacy, reviewActions, preview, copyStatus);
  if (provider) review.append(providerStatus);
  review.append(feedback.label);

  const footer = node('footer', 'sm-coach__footer');
  const save = button('保存本次复盘');
  const retry = button('再练一次', true);
  const exit = button('返回首页', true);
  const saveStatus = status();
  const footerActions = node('div', 'sm-coach__actions');
  footerActions.append(save, retry, exit);
  footer.append(
    node(
      'p',
      'sm-coach__save-note',
      '转写、自评分与反馈将随本次练习归档。录音仅保存在本机，最多保留最近 50 条。保存后可以从这条记录再练；返回首页不会自动保存修改。',
    ),
    footerActions,
    saveStatus,
  );
  view.append(header, grid, review, footer);

  let active = true;
  let saving = false;
  let requesting = false;
  let saved;
  let generated;
  const draft = () => ({
    transcript: transcript.field.value,
    ratings: Object.fromEntries(
      fields
        .filter(([, field]) => /^[1-5]$/.test(field.value))
        .map(([key, field]) => [key, Number(field.value)]),
    ),
    feedback: feedback.field.value,
  });
  const isSaved = () => saved && saved.snapshot === JSON.stringify(draft());
  const updateButtons = () => {
    const currentSaved = isSaved();
    save.disabled = saving || Boolean(currentSaved);
    save.textContent = saving ? '正在保存…' : currentSaved ? '已保存' : '保存本次复盘';
    retry.disabled = saving || !currentSaved;
    exit.disabled = saving;
    if (send) {
      send.disabled = requesting || !transcript.field.value.trim();
      send.textContent = requesting ? '正在获取反馈…' : '发送文本获取反馈';
    }
  };
  const updatePrompt = () => {
    prompt.field.value = buildCoachPrompt(task, transcript.field.value);
  };
  const updateQuickReview = () => {
    const { observation, nextAction } = buildQuickReview(task, transcript.field.value);
    quickObservation.textContent = observation;
    quickAction.textContent = `下一步：${nextAction}`;
  };
  const draftChanged = () => {
    if (saved && !saving)
      saveStatus.textContent = isSaved() ? '已保存，可开始下一轮。' : '当前修改尚未保存。';
    updateButtons();
  };
  const warnIfOlderFeedback = () => {
    if (!requesting && generated && feedback.field.value === generated.feedback) {
      providerStatus.textContent =
        generated.transcript === transcript.field.value
          ? '反馈已填入下方，可以校订后再保存。'
          : '转写已修改，下方服务反馈基于修改前的版本。';
    }
  };

  listen(transcript.field, 'input', () => {
    updatePrompt();
    updateQuickReview();
    copyStatus.textContent = '';
    warnIfOlderFeedback();
    draftChanged();
  });
  listen(feedback.field, 'input', draftChanged);
  for (const [, select] of fields) listen(select, 'change', draftChanged);

  listen(copy, 'click', async () => {
    const text = prompt.field.value;
    try {
      await platform.navigator.clipboard.writeText(text);
      if (active && text === prompt.field.value) copyStatus.textContent = '提示词已复制。';
    } catch {
      if (!active) return;
      preview.open = true;
      prompt.field.focus();
      prompt.field.select();
      copyStatus.textContent = '无法自动复制。提示词已选中，请手动复制。';
    }
  });

  if (send)
    listen(send, 'click', async () => {
      if (requesting || !transcript.field.value.trim()) return;
      const submittedTranscript = transcript.field.value;
      const previousFeedback = feedback.field.value;
      requesting = true;
      providerStatus.textContent = '正在请求文字反馈…';
      updateButtons();
      try {
        const text = await provider.request(prompt.field.value);
        if (!active) return;
        if (typeof text !== 'string' || !text.trim()) throw new Error('Empty feedback');
        if (
          submittedTranscript !== transcript.field.value ||
          previousFeedback !== feedback.field.value
        ) {
          providerStatus.textContent = '等待期间转写或反馈已修改，未覆盖当前内容。可以再次发送。';
        } else {
          feedback.field.value = text;
          generated = { transcript: submittedTranscript, feedback: feedback.field.value };
          providerStatus.textContent = '反馈已填入下方，可以校订后再保存。';
          draftChanged();
        }
      } catch {
        if (active) providerStatus.textContent = '未能取得反馈。你可以重试，或复制提示词后手动粘贴。';
      } finally {
        requesting = false;
        if (active) updateButtons();
      }
    });

  listen(save, 'click', async () => {
    if (saving || isSaved()) return;
    const payload = draft();
    const snapshot = JSON.stringify(payload);
    saving = true;
    saveStatus.textContent = '正在保存本次复盘…';
    updateButtons();
    try {
      const id = await onSave(payload);
      if (!active) return;
      if (typeof id !== 'string' || !id.trim()) throw new Error('Missing saved record ID');
      saved = { id, snapshot };
      saveStatus.textContent = isSaved()
        ? '已保存，可开始下一轮。'
        : '已保存提交时的版本；当前修改还未保存。';
    } catch {
      if (active) saveStatus.textContent = '保存失败，内容仍保留在此页。请重试。';
    } finally {
      saving = false;
      if (active) updateButtons();
    }
  });
  listen(retry, 'click', () => {
    if (!saving && isSaved()) onRetry(saved.id);
  });
  listen(exit, 'click', () => {
    if (!saving) onExit();
  });

  updatePrompt();
  updateQuickReview();
  updateButtons();
  root.append(view);

  return () => {
    if (!active) return;
    active = false;
    listeners.abort();
    try {
      if (audio) {
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
      }
    } finally {
      if (objectURL) platform.URL.revokeObjectURL(objectURL);
      view.remove();
    }
  };
}
