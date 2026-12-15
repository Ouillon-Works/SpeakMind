import '../styles/session.css';
import { createTimer } from '../state/timer.js';
import { recorderSupported, startRecording } from '../services/recorder.js';
import { speechSupported, startTranscription } from '../services/speech.js';
import { escapeHtml as esc } from '../utils/html.js';

const phases = {
  learn: { number: '01', name: '学习', next: '进入构思', duration: 300 },
  think: { number: '02', name: '构思', next: '进入录音', duration: 180 },
  record: { number: '03', name: '表达', duration: 240 },
};
const phaseKeys = Object.keys(phases);
const resumeKey = 'sm.resume';
const activeSessions = new WeakMap();
const waveHeights = [15, 22, 33, 25, 40, 53, 33, 48, 64, 41, 52, 33, 42, 29, 35, 21, 13];

const button = (action, label, { primary = false, disabled = false } = {}) =>
  `<button class="btn${primary ? '' : ' secondary'}" type="button" data-session-action="${action}"${disabled ? ' disabled' : ''}>${label}</button>`;
const list = (items, cls) =>
  `<ol class="${cls}">${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ol>`;
const clock = (seconds) =>
  [Math.floor(seconds / 60), seconds % 60].map((part) => String(part).padStart(2, '0')).join(':');
const durationFor = (task, phase) => {
  const value = task.durations?.[phase];
  return Number.isFinite(value) && value >= 0 ? Math.floor(value) : phases[phase].duration;
};

function learnPanel(entry) {
  const { definition, origin, cases, misconceptions, questions } = entry.learn || {};
  return `
    <div class="sm-session__learn-grid">
      <article class="sm-session__card sm-session__card--definition"><h3>先弄懂它</h3><p>${esc(definition || '')}</p></article>
      ${origin ? `<article class="sm-session__card"><h3>背景与出处</h3><p>${esc(origin)}</p></article>` : ''}
      ${cases?.length ? `<article class="sm-session__card"><h3>看看实例</h3>${list(cases, 'sm-session__examples')}</article>` : ''}
      ${misconceptions ? `<article class="sm-session__card"><h3>避开常见误区</h3><p>${esc(misconceptions)}</p></article>` : ''}
      ${questions?.length ? `<article class="sm-session__card"><h3>带着问题读</h3>${list(questions, 'sm-session__questions')}</article>` : ''}
    </div>`;
}

/** Mount one practice session and return an idempotent, synchronous cleanup. */
export function renderSession(root, task, onDone, onExit, resume = null) {
  activeSessions.get(root)?.();
  const { entry } = task;
  const restoring = !task.retry && (resume?.phase === 'learn' || resume?.phase === 'think');
  let phase = task.retry ? 'record' : restoring ? resume.phase : 'learn';
  let notes = restoring && typeof resume.notes === 'string' ? resume.notes : '';
  let transcript = '';
  let timer;
  let total;
  let alive = true;
  let state = 'ready';
  let message = '';
  let blob = null;
  let recorder = null;
  let recognition = null;
  let request = null;
  let waveFrame = null;

  const find = (selector) => root.querySelector(selector);

  function saveDraft() {
    if (!alive || phase === 'record') return;
    try {
      globalThis.localStorage?.setItem(
        resumeKey,
        JSON.stringify({ task, phase, remaining: timer.remaining, notes }),
      );
    } catch {
      /* Practice remains available if storage is blocked. */
    }
  }

  function clearDraft() {
    try {
      globalThis.localStorage?.removeItem(resumeKey);
    } catch {
      /* Best effort. */
    }
  }

  function recordPanel() {
    const textarea = (label, placeholder) => `<label class="sm-session__field">${label}
      <textarea rows="6" data-session-field="transcript" placeholder="${placeholder}">
${esc(transcript)}</textarea></label>`;
    const hint = state === 'ready' ? '点击开始录音后计时，到点会自动进入复盘。' : '';
    const notice = message ? `<p class="sm-session__notice" role="status">${message}</p>` : '';
    const outline = notes.trim()
      ? `<details class="sm-session__outline"><summary>查看我的构思笔记</summary><p>${esc(notes)}</p></details>`
      : '';
    let body;
    if (state === 'ready' || state === 'requesting') {
      body = `<div class="sm-session__studio">
        <p>${state === 'requesting' ? '请在浏览器中允许使用麦克风。你也可以直接改用文字。' : hint}</p>
        ${task.speech === true && speechSupported() ? '<p class="sm-session__fine">已开启浏览器转写；浏览器可能使用在线语音识别服务。改用文字不会启动转写。</p>' : ''}
        <div class="sm-session__actions">${button('start-mic', state === 'requesting' ? '等待麦克风权限' : '开始录音', { primary: true, disabled: state === 'requesting' })}${button('use-text', '改用文字')}</div>
      </div>`;
    } else if (state === 'text') {
      body = `<div class="sm-session__studio">
        ${textarea('用文字完成表达', '把提纲展开成一段完整的表达。')}
        <p class="sm-session__fine" data-session-text-hint>${timer.remaining ? '写好即可提交，也可以等计时结束。' : '时间已到，你仍可修改后提交。'}</p>
        <div class="sm-session__actions">${button('toggle-timer', '暂停计时', { disabled: !timer.remaining })}${button('submit', '提交文字并复盘', { primary: true, disabled: !transcript.trim() })}</div>
      </div>`;
    } else if (state === 'captured') {
      body = `<div class="sm-session__studio">
        <p>录音已就绪。可以重录，或提交后复盘。</p>
        ${textarea('表达文稿（选填）', '可以补写文稿，或校对浏览器转写。')}
        <div class="sm-session__actions">${button('rerecord', '重新录音')}${button('submit', '完成并复盘', { primary: true })}</div>
      </div>`;
    } else {
      body = `<div class="sm-session__studio">
        <p class="sm-session__record-status" role="status" data-session-record-status>${state === 'finishing' ? '正在整理录音…' : '正在录音'}</p>
        <div class="sm-session__wave" aria-hidden="true" data-session-wave>${waveHeights.map((height) => `<span style="--sm-session-guide:${height}px"></span>`).join('')}</div>
        <div class="sm-session__actions">${button('toggle-timer', '暂停录音', { disabled: state === 'finishing' })}${button('end-record', '结束录音', { primary: true, disabled: state === 'finishing' })}</div>
      </div>`;
    }
    return `${notice}${body}${outline}`;
  }

  function draw(focus = false) {
    stopWave();
    const current = phases[phase];
    const previous = phaseKeys.indexOf(phase);
    const instructions = {
      learn: '先读材料，再试着在心里用一句话概括。',
      think: '学习材料已收起。试着凭记忆组织表达，只记关键词。',
      record: '按你的结构说给听众听，不必逐字照读。',
    };
    const nextActions = `<div class="sm-session__actions">${button('toggle-timer', '暂停计时')}${button('next', current.next, { primary: true })}</div>`;
    const framework =
      task.framework || task.steps?.length
        ? `<div class="sm-session__framework"><h4>表达结构</h4>
      ${task.framework ? `<p>${esc(task.framework)}</p>` : ''}${list(task.steps || [], 'sm-session__steps')}</div>`
        : '';
    root.innerHTML = `
      <section class="sm-session" aria-label="表达练习">
        <header class="sm-session__header">
          <div><p class="sm-session__eyebrow">${esc(task.spaceName || '表达练习')}${task.retry ? ' / 复练' : ' / 本次练习'}</p>
            <h1>${esc(entry.term)}</h1>${entry.termEn && entry.termEn !== entry.term ? `<p class="sm-session__subtitle" lang="en">${esc(entry.termEn)}</p>` : ''}</div>
          ${button('exit', '返回首页')}
        </header>
        <ol class="sm-session__phases" aria-label="练习阶段">
          ${phaseKeys
            .map(
              (
                key,
                index,
              ) => `<li${key === phase ? ' aria-current="step"' : ''}${index < previous && !task.retry ? ' class="sm-session__phase-done"' : ''}>
            <span aria-hidden="true">${phases[key].number}</span><strong>${phases[key].name}</strong>${index < previous && !task.retry ? '<small>已完成</small>' : ''}</li>`,
            )
            .join('')}
        </ol>
        <div class="sm-session__layout">
          <div class="sm-session__main">
            <div class="sm-session__intro">
              <h2 tabindex="-1" data-session-heading>${phase === 'record' && state === 'text' ? '文字表达' : `${current.name}阶段`}</h2>
              <p>${phase === 'record' && state === 'text' ? '像说话一样写下来，用完整的句子讲清你的观点。' : instructions[phase]}</p>
            </div>
            ${phase === 'learn' ? learnPanel(entry) + nextActions : ''}
            ${
              phase === 'think'
                ? `<div class="sm-session__studio"><label class="sm-session__field">构思笔记
              <textarea rows="7" data-session-field="notes" placeholder="写下开场、关键例子和结尾。不必写成完整句子。">
${esc(notes)}</textarea></label>
              <p class="sm-session__fine">笔记会随练习保留，表达时可查看。</p>${nextActions}</div>`
                : ''
            }
            ${phase === 'record' ? recordPanel() : ''}
          </div>
          <aside class="sm-session__rail" aria-label="计时与练习任务">
            <div class="sm-session__timebox">
              <p class="sm-session__eyebrow">阶段倒计时</p>
              <div class="sm-session__clock" data-session-clock role="timer" aria-label="阶段剩余时间">${clock(timer.remaining)}</div>
              <progress data-session-progress aria-label="阶段已用时间" max="${total || 1}" value="${total - timer.remaining}"></progress>
              <p class="sm-session__fine" data-session-time-state></p>
            </div>
            <div class="sm-session__brief"><h3>本次任务</h3><p>${esc(task.prompt)}</p>
              ${task.goal ? `<div class="sm-session__goal"><h4>练习目标</h4><p>${esc(task.goal)}</p></div>` : ''}${framework}
            </div>
          </aside>
        </div>
      </section>`;
    updateChrome();
    startWave();
    if (focus) find('[data-session-heading]')?.focus();
  }

  function updateChrome() {
    const remaining = timer.remaining;
    const countdown = find('[data-session-clock]');
    if (countdown) countdown.textContent = clock(remaining);
    const progress = find('[data-session-progress]');
    if (progress) progress.value = total - remaining;
    const preparing = phase === 'record' && (state === 'ready' || state === 'requesting');
    const status = find('[data-session-time-state]');
    if (status)
      status.textContent = preparing
        ? '尚未开始'
        : state === 'captured' || state === 'finishing'
          ? '录音已结束'
          : !remaining
            ? '时间已到'
            : timer.running
              ? '正在计时'
              : '已暂停';
    const toggle = find('[data-session-action="toggle-timer"]');
    if (toggle && state !== 'finishing') {
      toggle.disabled = !remaining;
      toggle.textContent = `${timer.running ? '暂停' : '继续'}${state === 'recording' ? '录音' : '计时'}`;
    }
    const recordingStatus = find('[data-session-record-status]');
    if (recordingStatus && state === 'recording') {
      const text = timer.running ? '正在录音' : '录音已暂停';
      if (recordingStatus.textContent !== text) recordingStatus.textContent = text;
      const wave = find('[data-session-wave]');
      if (wave) wave.dataset.sessionWave = timer.running ? 'active' : 'paused';
    }
    const textHint = find('[data-session-text-hint]');
    if (textHint && !remaining) textHint.textContent = '时间已到，你仍可修改后提交。';
  }

  function stopWave() {
    if (waveFrame !== null) globalThis.cancelAnimationFrame?.(waveFrame);
    waveFrame = null;
  }

  function startWave() {
    stopWave();
    const wave = find('[data-session-wave]');
    const analyser = recorder?.analyser;
    if (
      !wave ||
      !analyser ||
      !timer.running ||
      state !== 'recording' ||
      !globalThis.requestAnimationFrame
    )
      return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const frame = () => {
      analyser.getByteFrequencyData(data);
      [...wave.children].forEach((bar, index) => {
        const power = data[Math.floor((index * Math.min(60, data.length)) / waveHeights.length)] / 255;
        bar.style.setProperty('--sm-session-level', `${6 + power * 62}px`);
      });
      waveFrame = requestAnimationFrame(frame);
    };
    waveFrame = requestAnimationFrame(frame);
  }

  function makeTimer(remaining) {
    timer?.pause();
    total = durationFor(task, phase);
    timer = createTimer({
      duration: remaining ?? total,
      onTick() {
        updateChrome();
        saveDraft();
      },
      onEnd: timesUp,
    });
  }

  function beginTimer() {
    if (timer.remaining > 0) timer.start();
    else timesUp();
  }

  function timesUp() {
    if (!alive) return;
    if (phase !== 'record') advance();
    else if (state === 'recording') void endRecording(true);
    else updateChrome();
  }

  function advance() {
    phase = phase === 'learn' ? 'think' : 'record';
    makeTimer();
    if (phase === 'record') clearDraft();
    else {
      beginTimer();
      saveDraft();
    }
    draw(true);
  }

  function endSpeech() {
    const previous = recognition;
    recognition = null;
    previous?.stop();
  }

  function beginSpeech() {
    if (task.speech !== true || !speechSupported()) return;
    const base = transcript;
    const separator = task.lang === 'en' ? ' ' : '';
    let handle;
    try {
      handle = startTranscription({
        lang: task.lang === 'en' ? 'en-US' : 'zh-CN',
        onUpdate(text) {
          if (alive && handle && recognition === handle && text)
            transcript = base ? `${base}${separator}${text}` : text;
        },
      });
      recognition = handle;
    } catch {
      /* Transcription is optional; the recording is unaffected. */
    }
  }

  function releaseMedia() {
    stopWave();
    endSpeech();
    request?.abort();
    request = null;
    recorder?.discard();
    recorder = null;
  }

  function useText(notice = '') {
    releaseMedia();
    state = 'text';
    message = notice;
    beginTimer();
    draw(true);
  }

  async function openMic() {
    const fallback = '无法使用麦克风，已切换为文字练习。';
    if (!recorderSupported()) {
      useText(fallback);
      return;
    }
    state = 'requesting';
    const attempt = new AbortController();
    request = attempt;
    draw(true);
    try {
      const opened = await startRecording({
        signal: attempt.signal,
        onError() {
          if (alive && request === attempt) useText('录音中断，已切换为文字练习。');
        },
      });
      if (!alive || request !== attempt) {
        opened.discard();
        return;
      }
      recorder = opened;
      state = 'recording';
      beginSpeech();
      beginTimer();
      draw(true);
    } catch {
      if (alive && request === attempt) useText(fallback);
    }
  }

  async function endRecording(timedOut = false) {
    const attempt = request;
    timer.pause();
    state = 'finishing';
    draw(true);
    try {
      const [audio] = await Promise.all([recorder.stop(), recognition?.finish()]);
      if (!alive || request !== attempt) return;
      if (!audio.size) {
        useText('未录到声音，可以改用文字完成练习。');
        return;
      }
      blob = audio;
      releaseMedia();
      state = 'captured';
      if (timedOut) submit();
      else draw(true);
    } catch {
      if (alive && request === attempt) useText('录音未能保存，已切换为文字练习。');
    }
  }

  function toggleTimer() {
    if (!timer.remaining || state === 'finishing') return;
    const pausing = timer.running;
    if (state === 'recording') {
      try {
        if (pausing) {
          recorder.pause();
          endSpeech();
          stopWave();
        } else {
          recorder.resume();
          beginSpeech();
        }
      } catch {
        useText('录音无法继续，已切换为文字练习。');
        return;
      }
    }
    if (pausing) timer.pause();
    else {
      timer.start();
      startWave();
    }
    updateChrome();
    saveDraft();
  }

  function submit() {
    if (state !== 'captured' && (state !== 'text' || !transcript.trim())) return;
    const result = { blob, transcript: transcript.trim(), seconds: total - timer.remaining, notes };
    clearDraft();
    cleanup();
    onDone(result);
  }

  function onClick(event) {
    const control = event.target?.closest?.('[data-session-action]');
    if (!alive || !control || !root.contains(control) || control.disabled) return;
    switch (control.dataset.sessionAction) {
      case 'exit':
        cleanup();
        onExit();
        break;
      case 'next':
        if (phase !== 'record') advance();
        break;
      case 'toggle-timer':
        toggleTimer();
        break;
      case 'start-mic':
        if (state === 'ready') void openMic();
        break;
      case 'use-text':
        if (state === 'ready' || state === 'requesting') useText();
        break;
      case 'end-record':
        if (state === 'recording') void endRecording();
        break;
      case 'rerecord':
        if (state !== 'captured') break;
        blob = null;
        transcript = '';
        state = 'ready';
        makeTimer();
        draw(true);
        break;
      case 'submit':
        submit();
        break;
    }
  }

  function onInput(event) {
    if (!alive) return;
    if (phase === 'think' && event.target?.dataset?.sessionField === 'notes') {
      notes = event.target.value;
      saveDraft();
    } else if (
      (state === 'text' || state === 'captured') &&
      event.target?.dataset?.sessionField === 'transcript'
    ) {
      transcript = event.target.value;
      const control = find('[data-session-action="submit"]');
      if (control && state === 'text') control.disabled = !transcript.trim();
    }
  }

  function cleanup() {
    if (!alive) return;
    alive = false;
    timer?.pause();
    releaseMedia();
    blob = null;
    root.removeEventListener('click', onClick);
    root.removeEventListener('input', onInput);
    if (activeSessions.get(root) === cleanup) {
      activeSessions.delete(root);
      root.innerHTML = '';
    }
  }

  activeSessions.set(root, cleanup);
  root.addEventListener('click', onClick);
  root.addEventListener('input', onInput);
  const remaining =
    restoring && Number.isFinite(resume.remaining)
      ? Math.max(0, Math.min(durationFor(task, phase), Math.floor(resume.remaining)))
      : undefined;
  makeTimer(remaining);
  if (phase === 'record') clearDraft();
  else {
    beginTimer();
    saveDraft();
  }
  draw();
  return cleanup;
}
