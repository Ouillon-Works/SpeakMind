// A throttled tab can miss interval callbacks. Measure elapsed wall time, not callbacks.
export function createTimer({ duration, onTick, onEnd }) {
  let remaining = duration;
  let handle = null;
  let deadline = 0;
  let remainingMs = duration * 1000;

  function pause() {
    if (handle === null) return;
    clearInterval(handle);
    handle = null;
    remainingMs = Math.max(0, Math.min(remainingMs, deadline - Date.now()));
  }

  function tick() {
    const next = Math.max(0, Math.min(remaining, Math.ceil((deadline - Date.now()) / 1000)));
    if (next === remaining) return;
    remaining = next;
    onTick?.(remaining);
    if (remaining === 0) {
      pause();
      onEnd?.();
    }
  }

  return {
    start() {
      if (handle !== null || remaining <= 0) return;
      deadline = Date.now() + remainingMs;
      handle = setInterval(tick, 250);
    },
    pause,
    get remaining() {
      return remaining;
    },
    get running() {
      return handle !== null;
    },
  };
}
