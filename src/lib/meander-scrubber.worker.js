import { createScrubberSession } from './meander-scrubber-core.js';

let session = null;

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  switch (data.type) {
    case 'init': {
      try {
        const ctx = data.canvas.getContext('2d', { alpha: false });
        if (!ctx) throw new Error('no 2d context');
        session = createScrubberSession(data.buffer, data.info, ctx, {
          onFirstDraw: () => {
            self.postMessage({ type: 'firstDraw' });
          },
          onError: () => {
            self.postMessage({ type: 'error' });
          },
        });
        self.postMessage({ type: 'ready' });
      } catch (err) {
        self.postMessage({ type: 'initError', message: String(err && err.message ? err.message : err) });
      }
      break;
    }
    case 'scrub': {
      if (session) session.scrubFrame(data.frame);
      break;
    }
    case 'park': {
      if (session) session.park();
      break;
    }
    case 'destroy': {
      if (session) session.destroy();
      session = null;
      break;
    }
  }
});
