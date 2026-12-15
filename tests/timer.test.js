import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { createTimer } from '../src/state/timer.js';

describe('createTimer', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('每秒递减并触发 onTick', () => {
    const onTick = vi.fn();
    const t = createTimer({ duration: 5, onTick });
    t.start();
    vi.advanceTimersByTime(2000);
    expect(onTick).toHaveBeenCalledTimes(2);
    expect(t.remaining).toBe(3);
  });

  it('倒计时结束触发 onEnd 并停止', () => {
    const onEnd = vi.fn();
    const t = createTimer({ duration: 2, onEnd });
    t.start();
    vi.advanceTimersByTime(2000);
    expect(onEnd).toHaveBeenCalledTimes(1);
    expect(t.running).toBe(false);
  });

  it('pause 停止递减', () => {
    const t = createTimer({ duration: 10 });
    t.start();
    vi.advanceTimersByTime(3000);
    t.pause();
    vi.advanceTimersByTime(5000);
    expect(t.remaining).toBe(7);
  });

  it('结束后再 start 不动作', () => {
    const onEnd = vi.fn();
    const t = createTimer({ duration: 1, onEnd });
    t.start();
    vi.advanceTimersByTime(1000);
    t.start();
    vi.advanceTimersByTime(1000);
    expect(onEnd).toHaveBeenCalledTimes(1);
  });
});
it('counts elapsed time when an inactive tab misses clock ticks', () => {
  vi.useFakeTimers();
  try {
    const end = vi.fn();
    const timer = createTimer({ duration: 7, onEnd: end });
    timer.start();
    vi.setSystemTime(Date.now() + 5000);
    vi.advanceTimersByTime(1000);
    expect(timer.remaining).toBe(1);
    vi.advanceTimersByTime(1000);
    expect(end).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});
