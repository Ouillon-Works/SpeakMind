export function recorderSupported() {
  return (
    typeof globalThis.navigator?.mediaDevices?.getUserMedia === 'function' &&
    typeof globalThis.MediaRecorder === 'function'
  );
}

function createAnalyser(stream) {
  const AudioContextCtor = globalThis.window?.AudioContext || globalThis.window?.webkitAudioContext;
  let audioCtx = null;
  try {
    if (!AudioContextCtor) return { audioCtx: null, analyser: null };
    audioCtx = new AudioContextCtor();
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.7;
    audioCtx.createMediaStreamSource(stream).connect(analyser);
    audioCtx.resume?.()?.catch(() => {});
    return { audioCtx, analyser };
  } catch {
    closeContext(audioCtx);
    return { audioCtx: null, analyser: null };
  }
}

function closeContext(context) {
  try {
    context?.close()?.catch(() => {});
  } catch {
    /* Recording works without a waveform. */
  }
}

export async function startRecording({ signal, onError } = {}) {
  const abortError = () => new DOMException('Recording cancelled', 'AbortError');
  if (signal?.aborted) throw abortError();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const releaseTracks = () => stream.getTracks().forEach((track) => track.stop());
  if (signal?.aborted) {
    releaseTracks();
    throw abortError();
  }

  let rec;
  try {
    rec = new MediaRecorder(stream);
  } catch (error) {
    releaseTracks();
    throw error;
  }

  const { audioCtx, analyser } = createAnalyser(stream);
  const chunks = [];
  let closed = false;
  let pending;
  let resolveStop;
  let rejectStop;
  let watchdog;

  function release() {
    if (closed) return;
    closed = true;
    clearTimeout(watchdog);
    signal?.removeEventListener('abort', discard);
    rec.ondataavailable = rec.onstop = rec.onerror = null;
    releaseTracks();
    closeContext(audioCtx);
  }

  function fail(error, notify = true) {
    if (closed) return;
    release();
    try {
      if (rec.state !== 'inactive') rec.stop();
    } catch {
      /* Already released. */
    }
    if (rejectStop) rejectStop(error);
    else if (notify) onError?.(error);
  }

  function discard() {
    fail(abortError(), false);
  }

  rec.ondataavailable = ({ data }) => {
    if (!closed && data.size) chunks.push(data);
  };
  rec.onerror = (event) => fail(event.error || new Error('MediaRecorder failed'));
  rec.onstop = () => {
    if (closed) return;
    if (!resolveStop) {
      fail(new Error('Microphone stream ended'));
      return;
    }
    const blob = new Blob(chunks, { type: rec.mimeType || chunks[0]?.type || 'audio/webm' });
    release();
    resolveStop(blob);
  };
  signal?.addEventListener('abort', discard, { once: true });
  try {
    rec.start();
  } catch (error) {
    fail(error, false);
    throw error;
  }

  return {
    get active() {
      return !closed && rec.state !== 'inactive';
    },
    analyser,
    audioCtx,
    pause() {
      if (!closed && rec.state === 'recording') rec.pause();
    },
    resume() {
      if (!closed && rec.state === 'paused') rec.resume();
    },
    discard,
    stop() {
      if (pending) return pending;
      if (closed) return Promise.reject(new Error('Recording is no longer active'));
      pending = new Promise((resolve, reject) => {
        resolveStop = resolve;
        rejectStop = reject;
      });
      watchdog = setTimeout(() => fail(new Error('MediaRecorder did not stop')), 3000);
      try {
        rec.stop();
      } catch (error) {
        fail(error);
      }
      return pending;
    },
  };
}
