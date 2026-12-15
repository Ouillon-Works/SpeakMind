import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderSession } from '../src/views/practice-session.js';

const task = {
  entry: {
    id: 'sample',
    term: '元认知',
    termEn: 'Metacognition',
    discipline: '心理学',
    learn: {
      definition: '仅在学习阶段展示的定义',
      origin: '概念来源',
      cases: ['示例甲', '示例乙'],
      misconceptions: '常见误区',
      questions: ['延伸问题'],
    },
  },
  space: 'cognition',
  spaceName: '认知表达',
  prompt: '用自己的话解释它。',
  framework: '概念—实例—应用',
  steps: ['定义', '举例'],
  goal: '让听众能复述核心观点',
  durations: { learn: 5, think: 3, record: 4 },
  lang: 'zh',
  speech: false,
};

// Exercise the renderer's DOM event boundary without adding a DOM dependency.
class SessionRoot extends EventTarget {
  #nodes = new Map();
  #html = '';
  set innerHTML(html) {
    this.#html = html;
    this.#nodes.clear();
  }
  get innerHTML() {
    return this.#html;
  }
  querySelector(selector) {
    const attribute = selector.slice(1, -1).replaceAll('"', '');
    if (!this.#html.replaceAll('"', '').includes(attribute)) return null;
    if (!this.#nodes.has(selector)) {
      this.#nodes.set(selector, {
        focus: vi.fn(),
        dataset: {},
        style: { setProperty: vi.fn() },
        textContent: '',
        disabled: false,
      });
    }
    return this.#nodes.get(selector);
  }
  contains() {
    return true;
  }
  click(action) {
    expect(this.innerHTML).toContain(`data-session-action="${action}"`);
    const event = new Event('click');
    Object.defineProperty(event, 'target', {
      value: { closest: () => ({ dataset: { sessionAction: action } }) },
    });
    this.dispatchEvent(event);
  }
  input(field, value) {
    expect(this.innerHTML).toContain(`data-session-field="${field}"`);
    const event = new Event('input');
    Object.defineProperty(event, 'target', { value: { dataset: { sessionField: field }, value } });
    this.dispatchEvent(event);
  }
}

class FakeRecorder {
  static instances = [];
  state = 'inactive';
  mimeType = 'audio/webm';
  constructor() {
    FakeRecorder.instances.push(this);
  }
  start() {
    this.state = 'recording';
  }
  pause() {
    this.state = 'paused';
  }
  resume() {
    this.state = 'recording';
  }
  stop() {
    this.state = 'inactive';
    setTimeout(() => {
      this.ondataavailable?.({ data: new Blob(['audio']) });
      this.onstop?.();
    }, 0);
  }
}

class FakeRecognition {
  static instances = [];
  constructor() {
    FakeRecognition.instances.push(this);
  }
  start = vi.fn();
  abort = vi.fn();
  stop = vi.fn(() => this.onend?.());
  result(transcript) {
    this.onresult?.({ resultIndex: 0, results: [{ isFinal: true, 0: { transcript } }] });
  }
}

let root, done, exit, cleanup, storage, microphone, stopTrack;
const draft = () => JSON.parse(storage.getItem('sm.resume'));
const flush = async () => {
  await vi.advanceTimersByTimeAsync(0);
};
function mount(overrides = {}, resume = null) {
  cleanup = renderSession(root, { ...task, ...overrides }, done, exit, resume);
  expect(typeof cleanup).toBe('function');
}

beforeEach(() => {
  vi.useFakeTimers();
  const map = new Map();
  storage = {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
    removeItem: (key) => map.delete(key),
  };
  stopTrack = vi.fn();
  microphone = vi.fn().mockResolvedValue({ getTracks: () => [{ stop: stopTrack }] });
  vi.stubGlobal('localStorage', storage);
  vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: microphone } });
  vi.stubGlobal('MediaRecorder', FakeRecorder);
  vi.stubGlobal('window', { SpeechRecognition: FakeRecognition });
  FakeRecorder.instances = [];
  FakeRecognition.instances = [];
  root = new SessionRoot();
  done = vi.fn();
  exit = vi.fn();
});

afterEach(() => {
  cleanup?.();
  cleanup = null;
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('练习会话', () => {
  it('立即开始学习；暂停不扣时间，到时隐藏材料并保留构思笔记', () => {
    mount();
    expect(root.innerHTML).toContain('示例乙');
    expect(draft()).toEqual({ task, phase: 'learn', remaining: 5, notes: '' });
    vi.advanceTimersByTime(1000);
    root.click('toggle-timer');
    vi.advanceTimersByTime(8000);
    expect(draft().remaining).toBe(4);
    root.click('toggle-timer');
    vi.advanceTimersByTime(4000);
    expect(draft()).toMatchObject({ phase: 'think', remaining: 3 });
    expect(root.innerHTML).not.toContain('仅在学习阶段展示的定义');
    expect(root.innerHTML).not.toContain('示例甲');
    root.input('notes', '我的提纲');
    expect(draft().notes).toBe('我的提纲');
    root.click('next');
    expect(draft()).toBeNull();
    expect(root.innerHTML).toContain('我的提纲');
    expect(microphone).not.toHaveBeenCalled();
  });

  it('从断点恢复构思时间和笔记，离开后不再推进', () => {
    mount({}, { task, phase: 'think', remaining: 2, notes: '<自己的笔记>' });
    expect(root.innerHTML).toContain('&lt;自己的笔记&gt;');
    vi.advanceTimersByTime(1000);
    root.click('exit');
    vi.advanceTimersByTime(5000);
    expect(exit).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
    expect(draft()).toMatchObject({ phase: 'think', remaining: 1, notes: '<自己的笔记>' });
  });

  it('复练跳到录音；拒绝权限后可限时写作并只交付一次', async () => {
    microphone.mockRejectedValueOnce(new Error('denied'));
    mount({ retry: true, speech: true });
    expect(draft()).toBeNull();
    root.click('start-mic');
    await flush();
    expect(root.innerHTML).toContain('无法使用麦克风');
    expect(FakeRecognition.instances).toHaveLength(0);
    root.click('submit');
    expect(done).not.toHaveBeenCalled();
    root.input('transcript', '  这是我的回答。  ');
    await vi.advanceTimersByTimeAsync(4000);
    root.click('submit');
    expect(done).toHaveBeenCalledExactlyOnceWith({
      blob: null,
      transcript: '这是我的回答。',
      seconds: 4,
      notes: '',
    });
    expect(root.innerHTML).toBe('');
  });

  it('暂停录音冻结计时，提前停止后可重录且不交付旧音频', async () => {
    mount({ retry: true });
    root.click('start-mic');
    await flush();
    const [first] = FakeRecorder.instances;
    vi.advanceTimersByTime(1000);
    root.click('toggle-timer');
    expect(first.state).toBe('paused');
    vi.advanceTimersByTime(9000);
    root.click('toggle-timer');
    expect(first.state).toBe('recording');
    await vi.advanceTimersByTimeAsync(2000);
    root.click('end-record');
    await vi.advanceTimersByTimeAsync(1);
    expect(stopTrack).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
    root.click('rerecord');
    root.click('start-mic');
    await flush();
    await vi.advanceTimersByTimeAsync(1000);
    root.click('end-record');
    await vi.advanceTimersByTimeAsync(1);
    root.click('submit');
    expect(FakeRecognition.instances).toHaveLength(0);
    expect(stopTrack).toHaveBeenCalledTimes(2);
    expect(done).toHaveBeenCalledExactlyOnceWith({
      blob: expect.any(Blob),
      transcript: '',
      seconds: 1,
      notes: '',
    });
    expect(await done.mock.calls[0][0].blob.text()).toBe('audio');
  });

  it('显式开启才转写，暂停停止识别，旧结果不会串入', async () => {
    mount({ retry: true, speech: true, lang: 'en' });
    root.click('start-mic');
    await flush();
    const [first] = FakeRecognition.instances;
    expect(first.lang).toBe('en-US');
    first.result('First.');
    const lateResult = first.onresult;
    root.click('toggle-timer');
    expect(first.abort).toHaveBeenCalledTimes(1);
    root.click('toggle-timer');
    const second = FakeRecognition.instances[1];
    lateResult({ resultIndex: 0, results: [{ isFinal: true, 0: { transcript: 'Stale.' } }] });
    second.result('Second.');
    root.click('end-record');
    await vi.advanceTimersByTimeAsync(1);
    root.click('submit');
    expect(done.mock.calls[0][0].transcript).toBe('First. Second.');
    expect(second.stop).toHaveBeenCalledTimes(1);
  });

  it('录音错误释放轨道与声波资源，旧停止事件不覆盖文字练习', async () => {
    const bar = { style: { setProperty: vi.fn() } };
    const callbacks = new Map();
    let frame = 0;
    const cancelFrame = vi.fn((id) => callbacks.delete(id));
    vi.stubGlobal('requestAnimationFrame', (callback) => {
      callbacks.set(++frame, callback);
      return frame;
    });
    vi.stubGlobal('cancelAnimationFrame', cancelFrame);
    const closeContext = vi.fn().mockResolvedValue(undefined);
    const analyser = { frequencyBinCount: 32, getByteFrequencyData: vi.fn((data) => data.fill(128)) };
    window.AudioContext = class {
      createAnalyser() {
        return analyser;
      }
      createMediaStreamSource() {
        return { connect() {} };
      }
      close = closeContext;
    };
    mount({ retry: true });
    root.click('start-mic');
    await flush();
    root.querySelector('[data-session-wave]').children = [bar];
    const sample = callbacks.get(frame);
    callbacks.delete(frame);
    sample();
    expect(bar.style.setProperty).toHaveBeenCalledWith(
      '--sm-session-level',
      expect.stringMatching(/px$/),
    );
    const [active] = FakeRecorder.instances;
    const lateStop = active.onstop;
    active.onerror({ error: new Error('device disconnected') });
    lateStop();
    expect(cancelFrame).toHaveBeenCalledTimes(1);
    expect(closeContext).toHaveBeenCalledTimes(1);
    expect(stopTrack).toHaveBeenCalledTimes(1);
    expect(root.innerHTML).toContain('录音中断');
    expect(done).not.toHaveBeenCalled();
  });

  it('在等待录音停止时卸载，不提交音频并中止转写', async () => {
    mount({ retry: true, speech: true });
    root.click('start-mic');
    await flush();
    const [speech] = FakeRecognition.instances;
    speech.stop.mockImplementation(() => {});
    root.click('end-record');
    cleanup();
    await vi.advanceTimersByTimeAsync(1000);
    expect(stopTrack).toHaveBeenCalledTimes(1);
    expect(speech.abort).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
    expect(exit).not.toHaveBeenCalled();
    expect(root.innerHTML).toBe('');
  });

  it('离开权限等待时，晚返回的麦克风立即释放且不启动录音', async () => {
    let grant;
    microphone.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          grant = resolve;
        }),
    );
    mount({ retry: true, speech: true });
    root.click('start-mic');
    root.click('exit');
    grant({ getTracks: () => [{ stop: stopTrack }] });
    await flush();
    expect(stopTrack).toHaveBeenCalledTimes(1);
    expect(FakeRecorder.instances).toHaveLength(0);
    expect(FakeRecognition.instances).toHaveLength(0);
    expect(root.innerHTML).toBe('');
    expect(exit).toHaveBeenCalledTimes(1);
    expect(done).not.toHaveBeenCalled();
  });
});

it('录音计满时自动进入本地复盘，不再要求点击提交', async () => {
  mount({ retry: true });
  root.click('start-mic');
  await flush();
  await vi.advanceTimersByTimeAsync(4001);
  expect(done).toHaveBeenCalledExactlyOnceWith({
    blob: expect.any(Blob),
    transcript: '',
    seconds: 4,
    notes: '',
  });
  expect(stopTrack).toHaveBeenCalledOnce();
});
