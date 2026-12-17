import { escapeHtml as h } from '../utils/html.js';
import { icon as i } from '../icons.js';
import { normalize, historySummary, spaceInfo } from '../practice.js';
import { deleteAudio, getAudio } from '../services/audiodb.js';
import { providers, createProvider } from '../services/provider.js';
import {
  title,
  q,
  all,
  dialog,
  grid,
  toggleGroup,
  selected,
  personal,
  getPersonal,
  durations,
  getDurations,
  notify,
  glyph,
} from '../ui.js';
export function settings(root, { prefs: p, savePrefs, ai, setAI }) {
  root.innerHTML =
    title('偏好设置', `<a class="link" href="#/guide">${i('help', 17)} 理念与使用引导</a>`) +
    `<form id="prefs" class="stack">
    <section><h2>首页训练空间</h2>${grid(p, true)}</section>
    <section class="panel">${personal(p)}</section>
    <section class="panel fields"><h2>每轮训练时间</h2>${durations(p)}
    <label class="toggle"><input type="checkbox" id="speech" ${p.speech ? 'checked' : ''}> 录音时尝试浏览器语音转写</label>
    <p class="sub">默认关闭。开启后，浏览器可能将声音发送至其识别服务。部分设备不支持转写，仍可本地录音、回听和补写文字。</p></section>
    <div><button class="btn" id="save-prefs">保存偏好 ${i('check', 16)}</button></div></form>
    <form class="panel fields ai-config" id="ai"><div class="section-title"><h2>我的 AI</h2><span class="tag">${h(ai?.name || '本地模式')}</span></div>
    <p class="sub">可选。默认使用自评或复制提示词。配置后，在复盘页点击发送才会把提示词和文字交给服务商，可能产生费用。密钥仅留在本次运行的内存中，刷新或退出即清除。</p>
    <div class="pair"><label>平台<select id="provider">${Object.entries(providers)
      .map(([k, v]) => `<option value="${k}">${h(v.name)}</option>`)
      .join(
        '',
      )}</select></label><label>模型或推理接入点 ID<input id="model" placeholder="填写平台控制台提供的 ID" required maxlength="160" autocomplete="off"></label></div>
    <label>个人 API Key<input type="password" id="key" autocomplete="off" placeholder="不接受手机号、登录密码或验证码" maxlength="1024" required></label>
    <div class="actions"><button class="btn secondary">本次启用</button>${ai ? '<button type="button" class="link" id="forget">清除配置</button>' : ''}</div></form>`;
  toggleGroup(root, '[data-space]', true);
  toggleGroup(root, '[data-goal]', true);
  toggleGroup(root, '[data-area]');
  q('#prefs').onsubmit = (e) => {
    e.preventDefault();
    savePrefs(
      normalize({
        ...getPersonal(root),
        spaces: selected(root, 'space'),
        durations: getDurations(root),
        speech: q('#speech').checked,
      }),
    );
  };
  function change(next) {
    setAI(next);
    q('#key').value = '';
    q('#model').value = '';
    q('.ai-config .tag').textContent = next?.name || '本地模式';
    let reset = q('#forget');
    if (!reset && next) {
      reset = document.createElement('button');
      reset.className = 'link';
      reset.type = 'button';
      reset.id = 'forget';
      reset.textContent = '清除配置';
      q('.ai-config .actions').append(reset);
      reset.onclick = () => change(null);
    }
    if (!next) reset?.remove();
    notify(next ? '本次已启用，尚未发起请求' : '已清除本次配置');
  }
  q('#ai').onsubmit = (e) => {
    e.preventDefault();
    const next = createProvider({
      type: q('#provider').value,
      model: q('#model').value.trim(),
      key: q('#key').value.trim(),
    });
    if (!next) return notify('请填写完整的模型 ID 和密钥');
    change(next);
  };
  if (q('#forget')) q('#forget').onclick = () => change(null);
}
export function recordRow(item) {
  const d = new Date(item.at);
  return `<button class="record-row" data-record="${h(item.id)}">${glyph(spaceInfo(item.task.space))}<span><b>${h(item.task.entry.term)}</b><small>${h(item.task.spaceName)}${item.task.parentId ? ' · 复练' : ''} · ${d.toLocaleDateString('zh-CN')} ${d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}</small></span><time>${Math.floor(item.seconds / 60)}:${String(item.seconds % 60).padStart(2, '0')}</time>${i('right', 18)}</button>`;
}
const scoreNames = { clarity: '表达清楚', structure: '结构有序', specificity: '例子具体' };
function review(r, label) {
  const scores = Object.entries(r.ratings || {}).map(([k, v]) => `${h(scoreNames[k] || k)} ${h(v)}/5`);
  return `<section class="summary"><h3>${h(label)}</h3><small>${h(r.task.spaceName)} · ${r.seconds} 秒</small><div data-audio="${h(r.id)}"></div>${scores.length ? `<p class="kicker">自评：${scores.join(' · ')}</p>` : ''}<h4>原文</h4><p>${h(r.transcript || '未填写文字')}</p>${r.feedback ? `<h4>反馈与改进</h4><p>${h(r.feedback)}</p>` : ''}${r.notes ? `<h4>思考笔记</h4><p>${h(r.notes)}</p>` : ''}</section>`;
}
export function bindRecords(root, { records, retry, remove }) {
  all('[data-record]', root).forEach(
    (b) =>
      (b.onclick = () => {
        const row = records.find((r) => r.id === b.dataset.record);
        const parent = records.find((r) => r.id === row.task.parentId);
        const modal = dialog(
          row.task.entry.term,
          `<div class="${parent ? 'compare' : ''}">${parent ? review(parent, '上一轮') : ''}${review(row, parent ? '本轮复练' : '本轮复盘')}</div><div class="actions"><button class="btn" id="retry">${i('repeat', 17)} 再练一次</button><button id="remove" class="link danger">${i('delete', 16)} 删除此条</button></div>`,
        );
        const urls = [];
        const token = q('#retry', modal);
        modal.addEventListener(
          'close',
          () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
          },
          { once: true },
        );
        for (const r of [parent, row]) {
          if (!r?.audioId) continue;
          const slot = all('[data-audio]', modal).find((e) => e.dataset.audio === r.id);
          getAudio(r.audioId)
            .then((clip) => {
              if (!slot.isConnected || !modal.open) return;
              if (!clip?.blob) {
                slot.textContent = '录音已清理';
                return;
              }
              const audio = document.createElement('audio');
              audio.controls = true;
              audio.src = URL.createObjectURL(clip.blob);
              urls.push(audio.src);
              slot.append(audio);
            })
            .catch(() => (slot.textContent = '暂时无法读取录音'));
        }
        token.onclick = () => {
          modal.close();
          retry(row);
        };
        q('#remove').onclick = async (e) => {
          if (e.currentTarget.dataset.sure !== 'yes') {
            e.currentTarget.dataset.sure = 'yes';
            e.currentTarget.textContent = '确认删除记录和录音';
            return;
          }
          try {
            if (row.audioId) await deleteAudio(row.audioId);
            modal.close();
            remove(row.id);
          } catch {
            notify('录音删除失败，请重试');
          }
        };
      }),
  );
}
export function history(root, ctx) {
  const stats = historySummary(ctx.records);
  root.innerHTML =
    title('练习记录') +
    `<div class="metrics">${[
      ['累计练习', stats.count, '次'],
      ['表达时长', stats.minutes, '分钟'],
      ['连续练习', stats.streak, '天'],
    ]
      .map(([a, b, c]) => `<div><small>${a}</small><strong>${b}</strong> ${c}</div>`)
      .join('')}</div>
    <p class="sub">仅保存在本机。最多保留最近 50 段录音，较早的文字记录仍可查看。打开复练记录可对比上一轮。</p>
    <div class="records">${ctx.records.map(recordRow).join('') || `<div class="empty">${i('wave', 34)}<h3>还没有练习记录</h3><p>完成一次训练并保存复盘，就能在这里回听。</p><a href="#/" class="btn">去练习</a></div>`}</div>`;
  bindRecords(root, ctx);
}
