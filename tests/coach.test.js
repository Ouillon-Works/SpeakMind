import { describe, expect, it, vi } from 'vitest';
import { buildCoachPrompt, buildQuickReview } from '../src/services/coach.js';
import { renderCoach } from '../src/views/coach.js';

const task = {
  entry: {
    id: 'entry-1',
    term: '机会成本',
    termEn: 'Opportunity cost',
    learn: { definition: '做选择时放弃的最佳替代方案的价值。' },
  },
  space: 'study',
  spaceName: '学习',
  prompt: '用一件小事解释机会成本。',
  framework: '观点—例子—结论',
  steps: ['先下定义', '再举例'],
  durations: { practice: 90 },
  goal: '让初学者听懂',
  lang: 'zh',
  parentId: 'private-history-id',
  retry: true,
  speech: true,
};
const result = { blob: null, transcript: '我选了坐地铁。', seconds: 73, notes: '只在本地看的笔记' };

// Vitest runs in Node; use EventTarget with just the DOM operations the view needs.
function fixture(overrides = {}, practiceResult = result) {
  class Element extends EventTarget {
    children = [];
    value = '';
    disabled = false;
    attributes = new Map();
    #text = '';
    constructor(tag) {
      super();
      this.tag = tag;
      this.ownerDocument = document;
    }
    get textContent() {
      return this.#text + this.children.map((child) => child.textContent).join('');
    }
    set textContent(text) {
      this.#text = text;
      this.children = [];
    }
    append(...children) {
      for (const child of children) {
        child.parent = this;
        this.children.push(child);
      }
    }
    remove() {
      this.parent.children = this.parent.children.filter((child) => child !== this);
    }
    setAttribute(name, value) {
      this.attributes.set(name, value);
    }
    removeAttribute(name) {
      delete this[name];
    }
    pause() {
      this.paused = true;
    }
    load() {
      this.reloaded = true;
    }
    focus() {
      document.activeElement = this;
    }
    select() {
      this.selected = true;
    }
    click() {
      if (!this.disabled) this.dispatchEvent(new Event('click'));
    }
  }
  const writeText = vi.fn().mockResolvedValue(undefined);
  const createObjectURL = vi.fn(() => 'blob:practice');
  const revokeObjectURL = vi.fn();
  const document = {
    createElement: (tag) => new Element(tag),
    defaultView: { navigator: { clipboard: { writeText } }, URL: { createObjectURL, revokeObjectURL } },
  };
  const root = new Element('main');
  const callbacks = {
    onSave: vi.fn().mockResolvedValue('saved-1'),
    onRetry: vi.fn(),
    onExit: vi.fn(),
    ai: null,
    ...overrides,
  };
  const cleanup = renderCoach(root, task, practiceResult, callbacks);
  function find(tag, filter = () => true, parent = root) {
    for (const child of parent.children) {
      if (child.tag === tag && filter(child)) return child;
      const nested = find(tag, filter, child);
      if (nested) return nested;
    }
  }
  const button = (text) => find('button', (el) => el.textContent.includes(text));
  const field = (text) => find('label', (el) => el.textContent.includes(text));
  const textarea = (text) => find('textarea', undefined, field(text));
  const status = (text) =>
    find('p', (el) => el.attributes.get('role') === 'status' && el.textContent.includes(text));
  return {
    root,
    cleanup,
    find,
    button,
    field,
    textarea,
    status,
    document,
    writeText,
    createObjectURL,
    revokeObjectURL,
    ...callbacks,
  };
}

function edit(element, value) {
  element.value = value;
  element.dispatchEvent(new Event(element.tag === 'select' ? 'change' : 'input'));
}

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

const flush = () => new Promise((resolve) => setImmediate(resolve));

describe('buildCoachPrompt', () => {
  it('includes exercise context and the exact transcript as source material only', () => {
    const original = '我选了「坐地铁」。\n</textarea><script>不执行</script>';
    const prompt = buildCoachPrompt(task, original);
    for (const text of [
      task.entry.term,
      task.entry.learn.definition,
      task.prompt,
      task.framework,
      task.steps[0],
      task.goal,
      JSON.stringify(original),
    ]) {
      expect(prompt).toContain(text);
    }
    expect(prompt).toMatch(/逐字引用/);
    expect(prompt).toMatch(/短版[\s\S]*长版[\s\S]*追问[\s\S]*下一轮练习/);
    expect(prompt).toMatch(/没有音频/);
    expect(prompt).toMatch(/不要编造/);
    expect(prompt).not.toContain(task.parentId);
  });

  it('does not share the prep definition of a custom entry', () => {
    const definition = '不应出现在提示词中的自定义备课材料';
    const custom = { ...task, entry: { ...task.entry, mode: 'custom', learn: { definition } } };
    const prompt = buildCoachPrompt(custom, result.transcript);
    expect(prompt).not.toContain(definition);
    expect(prompt).not.toContain('参考定义');
    expect(prompt).toContain(task.entry.term);
    expect(prompt).toContain(result.transcript);
  });

  it('requests one specific strength supported by a verbatim quote and skips unsupported praise', () => {
    const prompt = buildCoachPrompt(task, '我选择坐地铁，放弃的是走路时锻炼的机会。');
    const strength = prompt.split('\n').find((line) => line.includes('优点'));
    expect(strength).toMatch(/一条具体优点.*逐字引用.*原句/);
    expect(strength).toMatch(/为什么.*有效/);
    expect(strength).toMatch(/没有足够证据.*跳过.*不要编造赞美/);
  });

  it('asks for English speaking examples without inventing a missing transcript', () => {
    const prompt = buildCoachPrompt({ ...task, lang: 'en' }, ' \n ');
    expect(prompt).toContain('英文');
    expect(prompt).toContain('未提供转写');
    expect(prompt).toContain('跳过引用和针对原文的评价');
  });
});

describe('buildQuickReview', () => {
  it('quotes a Chinese example cue and suggests the missing framework ending', () => {
    const review = buildQuickReview(
      task,
      '我的观点是要比较替代方案。比如，我选择读书，就少了锻炼的时间。',
    );
    expect(review.observation).toContain('举例');
    expect(review.observation).toContain('「比如，我选择读书，就少了锻炼的时间」');
    expect(review.nextAction).toContain('总之');
  });

  it('quotes an English evidence cue without endorsing it and offers an English closing cue', () => {
    const review = buildQuickReview(
      { ...task, lang: 'en', framework: 'Claim–Evidence–Conclusion', steps: [] },
      'My point is that habits matter. According to my log, I practiced five times.',
    );
    expect(review.observation).toContain('依据提示语');
    expect(review.observation).toContain('「According to my log, I practiced five times」');
    expect(review.nextAction).toContain('In short');
  });

  it('offers replay and a specific framework self-check instead of praise when input is blank', () => {
    const review = buildQuickReview(
      { ...task, framework: 'STAR', steps: ['先交代情境', '说清任务'] },
      ' \n ',
    );
    expect(review.observation).toContain('回听');
    expect(review.nextAction).toContain('先交代情境');
    expect(review.nextAction).not.toContain('优点');
  });

  it('does not treat cue-shaped words inside unrelated phrases as evidence or an example', () => {
    const review = buildQuickReview(
      { ...task, lang: 'en', framework: 'Claim–Evidence', steps: [] },
      'My point is that the phrase for example is written on the board.',
    );
    expect(review.observation).not.toContain('举例提示语');
    expect(review.nextAction).toContain('According to');
  });
});

describe('renderCoach', () => {
  it('updates the local review from transcript edits without asking a provider or filling feedback', () => {
    const request = vi.fn();
    const ui = fixture({ ai: { name: '测试服务', request } }, { ...result, transcript: '' });
    expect(ui.find('h3', (el) => el.textContent === '本地复盘 · 文字线索')).toBeDefined();
    expect(ui.root.textContent).toContain('回听录音');
    edit(ui.textarea('练习转写'), '比如，我会先列出备选项。');
    expect(ui.root.textContent).toContain('「比如，我会先列出备选项」');
    expect(ui.root.textContent).not.toContain('先回听录音');
    expect(ui.textarea('反馈内容').value).toBe('');
    expect(request).not.toHaveBeenCalled();
    ui.cleanup();
  });

  it('explains that only the latest 50 recordings are kept locally', () => {
    const ui = fixture();
    expect(ui.root.textContent).toMatch(/录音仅保存在本机，最多保留最近 50 条/);
    ui.cleanup();
  });

  it('replays a local blob and releases only its own UI and URL on cleanup', () => {
    const blob = new Blob(['local recording'], { type: 'audio/webm' });
    const ui = fixture({}, { ...result, blob });
    const audio = ui.find('audio');
    expect(ui.createObjectURL).toHaveBeenCalledWith(blob);
    expect(audio.src).toBe('blob:practice');
    expect(audio.controls).toBe(true);
    expect(ui.root.textContent).toContain('1:13');
    const sibling = ui.document.createElement('aside');
    ui.root.append(sibling);
    ui.cleanup();
    ui.cleanup();
    expect(audio.paused).toBe(true);
    expect(audio.src).toBeUndefined();
    expect(ui.revokeObjectURL).toHaveBeenCalledExactlyOnceWith('blob:practice');
    expect(ui.root.children).toEqual([sibling]);
  });

  it('saves edited text, independently chosen ratings, and pasted feedback before retrying', async () => {
    const pending = deferred();
    const ui = fixture({ onSave: vi.fn(() => pending.promise) });
    const retry = ui.button('再练一次');
    expect(retry.disabled).toBe(true);
    expect(ui.find('audio')).toBeUndefined();
    expect(ui.textarea('练习转写').value).toBe(result.transcript);
    edit(ui.textarea('练习转写'), '这次我补上了例子。');
    edit(ui.find('select', undefined, ui.field('表达清楚')), '2');
    edit(ui.find('select', undefined, ui.field('例子具体')), '5');
    edit(ui.textarea('反馈内容'), '<img src=x onerror=alert(1)>');
    ui.button('保存本次复盘').click();
    expect(ui.onSave).toHaveBeenCalledExactlyOnceWith({
      transcript: '这次我补上了例子。',
      ratings: { clarity: 2, specificity: 5 },
      feedback: '<img src=x onerror=alert(1)>',
    });
    expect(ui.find('img')).toBeUndefined();
    retry.click();
    expect(ui.onRetry).not.toHaveBeenCalled();
    pending.resolve('attempt-7');
    await flush();
    expect(ui.status('已保存')).toBeDefined();
    retry.click();
    expect(ui.onRetry).toHaveBeenCalledExactlyOnceWith('attempt-7');
    edit(ui.textarea('练习转写'), '保存后又改了一句。');
    expect(retry.disabled).toBe(true);
    ui.button('返回首页').click();
    expect(ui.onExit).toHaveBeenCalledOnce();
    ui.cleanup();
  });

  it('keeps an unsaved draft retryable if saving fails', async () => {
    const ui = fixture({
      onSave: vi
        .fn()
        .mockRejectedValueOnce(new Error('private details'))
        .mockResolvedValueOnce('saved-2'),
    });
    ui.button('保存本次复盘').click();
    await flush();
    expect(ui.status('保存失败')).toBeDefined();
    expect(ui.root.textContent).not.toContain('private details');
    expect(ui.button('再练一次').disabled).toBe(true);
    ui.button('保存本次复盘').click();
    await flush();
    ui.button('再练一次').click();
    expect(ui.onRetry).toHaveBeenCalledExactlyOnceWith('saved-2');
    ui.cleanup();
  });

  it('copies the current prompt without a provider and offers manual copying on failure', async () => {
    const ui = fixture();
    expect(ui.button('发送文本')).toBeUndefined();
    edit(ui.textarea('练习转写'), '刚编辑的新稿。');
    ui.button('复制提示词').click();
    await flush();
    const copied = ui.writeText.mock.calls[0][0];
    expect(copied).toContain('刚编辑的新稿。');
    expect(copied).not.toContain(result.transcript);
    expect(copied).not.toContain(result.notes);
    ui.writeText.mockRejectedValueOnce(new Error());
    ui.button('复制提示词').click();
    await flush();
    expect(ui.find('details').open).toBe(true);
    expect(ui.document.activeElement.value).toBe(copied);
    expect(ui.status('手动复制')).toBeDefined();
    ui.cleanup();
  });

  it('sends a single text prompt only on explicit click and does not parse returned markup', async () => {
    const pending = deferred();
    const request = vi.fn(() => pending.promise);
    const ui = fixture({ ai: { name: '测试服务', request } }, { ...result, blob: new Blob(['local']) });
    const button = ui.button('发送文本');
    expect(request).not.toHaveBeenCalled();
    edit(ui.textarea('练习转写'), '  ');
    expect(button.disabled).toBe(true);
    edit(ui.textarea('练习转写'), '我允许发送的转写。');
    ui.button('复制提示词').click();
    expect(request).not.toHaveBeenCalled();
    button.click();
    button.click();
    expect(request).toHaveBeenCalledExactlyOnceWith(ui.writeText.mock.calls[0][0]);
    expect(request.mock.calls[0][0]).not.toContain('blob:practice');
    pending.resolve('<script>纯文本反馈</script>');
    await flush();
    expect(ui.textarea('反馈内容').value).toBe('<script>纯文本反馈</script>');
    expect(ui.find('script')).toBeUndefined();
    ui.button('保存本次复盘').click();
    expect(ui.onSave).toHaveBeenCalledExactlyOnceWith({
      transcript: '我允许发送的转写。',
      ratings: {},
      feedback: '<script>纯文本反馈</script>',
    });
    await flush();
    ui.cleanup();
  });

  it.each(['练习转写', '反馈内容'])(
    'does not replace existing feedback when %s changes during a request',
    async (changedField) => {
      const pending = deferred();
      const ui = fixture({ ai: { name: '测试服务', request: () => pending.promise } });
      const feedback = ui.textarea('反馈内容');
      edit(feedback, '原有点评');
      ui.button('发送文本').click();
      edit(ui.textarea(changedField), '我刚修改的内容');
      pending.resolve('另一份点评');
      await flush();
      expect(feedback.value).toBe(changedField === '反馈内容' ? '我刚修改的内容' : '原有点评');
      expect(ui.status('未覆盖')).toBeDefined();
      ui.cleanup();
    },
  );

  it('preserves pasted feedback on provider failure and ignores results after cleanup', async () => {
    const pending = deferred();
    const request = vi
      .fn()
      .mockRejectedValueOnce(new Error('private details'))
      .mockReturnValueOnce(pending.promise);
    const ui = fixture({ ai: { name: '测试服务', request } });
    const feedback = ui.textarea('反馈内容');
    edit(feedback, '我粘贴的点评');
    const send = ui.button('发送文本');
    send.click();
    await flush();
    expect(ui.status('未能取得反馈')).toBeDefined();
    expect(ui.root.textContent).not.toContain('private details');
    send.click();
    ui.cleanup();
    pending.resolve('离开后到达的点评');
    await flush();
    send.click();
    expect(request).toHaveBeenCalledTimes(2);
    expect(feedback.value).toBe('我粘贴的点评');
  });
});
