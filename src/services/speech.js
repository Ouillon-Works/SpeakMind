const recognitionConstructor = () =>
  globalThis.window?.SpeechRecognition || globalThis.window?.webkitSpeechRecognition;

export function speechSupported() {
  return typeof recognitionConstructor() === 'function';
}

export function startTranscription({ lang = 'zh-CN', onUpdate } = {}) {
  const Recognition = recognitionConstructor();
  const rec = new Recognition();
  rec.lang = lang;
  rec.continuous = true;
  rec.interimResults = false;
  const separator = lang.startsWith('zh') ? '' : ' ';
  let full = '';
  let closed = false;
  let expiry;
  let finishing;
  let settle;

  function close(abort = false) {
    if (closed) return;
    closed = true;
    clearTimeout(expiry);
    rec.onresult = rec.onend = rec.onerror = null;
    if (abort) {
      try {
        rec.abort();
      } catch {
        /* Recognition may have already ended. */
      }
    }
    settle?.(full);
  }

  rec.onresult = (event) => {
    if (closed) return;
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      const text = result.isFinal ? result[0].transcript.trim() : '';
      if (text) full = full ? `${full}${separator}${text}` : text;
    }
    onUpdate?.(full);
  };
  rec.onend = () => close();
  rec.onerror = () => close(true);
  try {
    rec.start();
  } catch (error) {
    close(true);
    throw error;
  }

  return {
    get transcript() {
      return full;
    },
    stop() {
      close(true);
      return full;
    },
    finish() {
      if (closed) return Promise.resolve(full);
      if (!finishing) {
        finishing = new Promise((resolve) => {
          settle = resolve;
        });
        expiry = setTimeout(() => close(true), 600);
        try {
          rec.stop();
        } catch {
          close(true);
        }
      }
      return finishing;
    },
  };
}
