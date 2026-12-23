/* ============================================================================
   Meander WebCodecs scrubber (main-thread entry)
   ----------------------------------------------------------------------------
   Parses a same-origin MP4 (H.264, one video track) and scrubs it with
   WebCodecs. When OffscreenCanvas + module workers are available the decode
   and drawing live entirely in a worker so the main thread only animates
   scroll-linked styles. If anything is unsupported or malformed,
   createScrubber() resolves to null and the engine falls back to its original
   <video> pipeline.
   ========================================================================== */

import {
  parseMp4Video,
  canUseWebCodecs,
  buildDecoderConfig,
  createScrubberSession,
} from './meander-scrubber-core.js';

export { parseMp4Video, canUseWebCodecs };

function canUseWorkerScrubber() {
  return (
    typeof Worker === 'function' &&
    typeof OffscreenCanvas === 'function' &&
    typeof HTMLCanvasElement === 'function' &&
    typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function'
  );
}

function fitCanvasResolution(width, height) {
  if (typeof window === 'undefined') return { width, height };
  const dpr = window.devicePixelRatio || 1;
  const boxW = Math.max(1, window.innerWidth) * dpr;
  const boxH = Math.max(1, window.innerHeight) * dpr;
  const aspect = width / height;
  // Match the physical cover pixels actually shown by object-fit: cover.
  const coverH = Math.max(boxH, boxW / aspect);
  const coverW = coverH * aspect;
  if (coverW >= width && coverH >= height) return { width, height };
  if (coverW >= width) return { width, height: Math.min(height, Math.max(2, Math.round(width / aspect))) };
  if (coverH >= height) return { width: Math.min(width, Math.max(2, Math.round(height * aspect))), height };
  const outW = Math.max(2, Math.round(coverW));
  const outH = Math.max(2, Math.round(coverH));
  return { width: Math.min(width, outW), height: Math.min(height, outH) };
}

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.className = 'meander-scene__video';
  const res = fitCanvasResolution(width, height);
  canvas.width = res.width;
  canvas.height = res.height;
  canvas.style.opacity = '0';
  return canvas;
}

function createMainThreadScrubber(buffer, info, callbacks) {
  const canvas = makeCanvas(info.width, info.height);
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;
  const session = createScrubberSession(buffer, info, ctx, {
    onFirstDraw: () => {
      canvas.style.opacity = '1';
      if (callbacks?.onFirstDraw) callbacks.onFirstDraw();
    },
    onError: (err) => {
      if (callbacks?.onError) callbacks.onError(err);
    },
  });
  return {
    canvas,
    maxFrame: session.maxFrame,
    scrub: session.scrub,
    park: session.park,
    destroy: session.destroy,
  };
}

function createWorkerScrubber(buffer, info, callbacks) {
  if (!canUseWorkerScrubber()) return Promise.resolve(null);
  let canvas;
  let offscreen;
  try {
    canvas = makeCanvas(info.width, info.height);
    offscreen = canvas.transferControlToOffscreen();
  } catch {
    return Promise.resolve(null);
  }
  let worker;
  try {
    worker = new Worker(new URL('./meander-scrubber.worker.js', import.meta.url), { type: 'module' });
  } catch {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    let settled = false;
    let destroyed = false;
    let lastSentFrame = -1;
    let parked = false;
    let initTimer = 0;

    function finishInit(result) {
      if (settled) return;
      settled = true;
      clearTimeout(initTimer);
      if (!result) {
        try {
          worker.terminate();
        } catch {}
      }
      resolve(result);
    }

    function failRunning() {
      if (settled && !destroyed) {
        destroyed = true;
        clearTimeout(initTimer);
        try {
          worker.terminate();
        } catch {}
        if (callbacks?.onError) callbacks.onError(new Error('scrubber worker failed'));
      }
    }

    worker.addEventListener('message', (event) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (!settled) {
        if (data.type === 'ready') {
          finishInit({
            canvas,
            maxFrame: Math.max(0, info.samples.length - 2),
            scrub(target) {
              if (!settled || destroyed) return;
              const t = Math.max(0, Math.min(1, Number(target) || 0));
              const frame = Math.round(t * (info.samples.length - 2));
              if (frame === lastSentFrame && !parked) return;
              parked = false;
              lastSentFrame = frame;
              worker.postMessage({ type: 'scrub', frame });
            },
            park() {
              if (!settled || destroyed || parked) return;
              parked = true;
              lastSentFrame = -1;
              worker.postMessage({ type: 'park' });
            },
            destroy() {
              if (destroyed) return;
              destroyed = true;
              clearTimeout(initTimer);
              try {
                worker.postMessage({ type: 'destroy' });
                worker.terminate();
              } catch {}
            },
          });
        } else if (data.type === 'initError') {
          finishInit(null);
        }
        return;
      }
      if (data.type === 'firstDraw') {
        canvas.style.opacity = '1';
        if (callbacks?.onFirstDraw) callbacks.onFirstDraw();
      } else if (data.type === 'error') {
        failRunning();
      }
    });

    worker.addEventListener('error', () => {
      if (!settled) finishInit(null);
      else failRunning();
    });

    initTimer = setTimeout(() => finishInit(null), 5000);

    try {
      worker.postMessage(
        {
          type: 'init',
          canvas: offscreen,
          buffer,
          info,
        },
        [offscreen, buffer],
      );
    } catch {
      finishInit(null);
    }
  });
}

export async function createScrubber(buffer, callbacks) {
  if (!canUseWebCodecs()) return null;
  let info = null;
  try {
    info = parseMp4Video(buffer);
  } catch {
    return null;
  }
  if (!info || info.samples.length < 2) return null;
  const config = buildDecoderConfig(info);
  try {
    const support = await VideoDecoder.isConfigSupported(config);
    if (!support || !support.supported) return null;
  } catch {
    return null;
  }

  const workerScrubber = await createWorkerScrubber(buffer, info, callbacks);
  if (workerScrubber) return workerScrubber;
  return createMainThreadScrubber(buffer, info, callbacks);
}
