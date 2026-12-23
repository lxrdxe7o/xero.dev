/* Shared MP4 parser + WebCodecs frame scrubber core (main thread or worker). */

function ascii(view, offset, length) {
  let out = '';
  for (let i = 0; i < length; i++) out += String.fromCharCode(view.getUint8(offset + i));
  return out;
}

function readBoxes(view, start, end) {
  const boxes = [];
  let offset = start;
  while (offset + 8 <= end) {
    let size = view.getUint32(offset);
    const type = ascii(view, offset + 4, 4);
    let header = 8;
    if (size === 1) {
      if (offset + 16 > end) break;
      const hi = view.getUint32(offset + 8);
      const lo = view.getUint32(offset + 12);
      size = hi * 4294967296 + lo;
      header = 16;
    } else if (size === 0) {
      size = end - offset;
    }
    if (size < header || offset + size > end) break;
    boxes.push({ type, start: offset, body: offset + header, end: offset + size });
    offset += size;
  }
  return boxes;
}

function findBox(view, start, end, type) {
  const boxes = readBoxes(view, start, end);
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].type === type) return boxes[i];
  }
  return null;
}

function parseVideoTrack(view, trak) {
  const mdia = findBox(view, trak.body, trak.end, 'mdia');
  if (!mdia) return null;
  const mdhd = findBox(view, mdia.body, mdia.end, 'mdhd');
  const hdlr = findBox(view, mdia.body, mdia.end, 'hdlr');
  const minf = findBox(view, mdia.body, mdia.end, 'minf');
  if (!mdhd || !hdlr || !minf) return null;
  if (ascii(view, hdlr.body + 8, 4) !== 'vide') return null;

  const mdhdVersion = view.getUint8(mdhd.body);
  let timescale;
  if (mdhdVersion === 1) {
    if (mdhd.body + 24 > mdhd.end) return null;
    timescale = view.getUint32(mdhd.body + 20);
  } else {
    if (mdhd.body + 16 > mdhd.end) return null;
    timescale = view.getUint32(mdhd.body + 12);
  }
  if (!timescale) return null;

  const stbl = findBox(view, minf.body, minf.end, 'stbl');
  if (!stbl) return null;

  const stsd = findBox(view, stbl.body, stbl.end, 'stsd');
  const stts = findBox(view, stbl.body, stbl.end, 'stts');
  const stss = findBox(view, stbl.body, stbl.end, 'stss');
  const stsc = findBox(view, stbl.body, stbl.end, 'stsc');
  const stsz = findBox(view, stbl.body, stbl.end, 'stsz');
  const stco = findBox(view, stbl.body, stbl.end, 'stco');
  const co64 = findBox(view, stbl.body, stbl.end, 'co64');
  if (!stsd || !stts || !stsc || !stsz || (!stco && !co64)) return null;
  if (findBox(view, stbl.body, stbl.end, 'ctts')) return null;

  // ---- sample description (avc1 / avc3 + avcC) ----
  if (stsd.body + 8 > stsd.end) return null;
  const entryCount = view.getUint32(stsd.body + 4);
  if (!entryCount) return null;
  const entries = readBoxes(view, stsd.body + 8, stsd.end);
  let videoEntry = null;
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].type === 'avc1' || entries[i].type === 'avc3') {
      videoEntry = entries[i];
      break;
    }
  }
  if (!videoEntry || videoEntry.start + 86 > videoEntry.end) return null;
  const width = view.getUint16(videoEntry.start + 32);
  const height = view.getUint16(videoEntry.start + 34);
  if (!width || !height) return null;
  const avcC = findBox(view, videoEntry.start + 86, videoEntry.end, 'avcC');
  if (!avcC || avcC.end - avcC.body < 7) return null;
  const description = new Uint8Array(view.buffer, avcC.body, avcC.end - avcC.body).slice();
  const profile = description[1];
  const compat = description[2];
  const level = description[3];
  const hex = (n) => n.toString(16).padStart(2, '0');
  const codec = `${videoEntry.type}.${hex(profile)}${hex(compat)}${hex(level)}`;

  // ---- sample sizes ----
  if (stsz.body + 12 > stsz.end) return null;
  const fixedSize = view.getUint32(stsz.body + 4);
  const sampleCount = view.getUint32(stsz.body + 8);
  if (!sampleCount) return null;
  if (stsz.body + 12 + (fixedSize ? 0 : sampleCount * 4) > stsz.end) return null;
  const sizes = new Uint32Array(sampleCount);
  if (fixedSize) {
    sizes.fill(fixedSize);
  } else {
    const table = stsz.body + 12;
    for (let i = 0; i < sampleCount; i++) sizes[i] = view.getUint32(table + i * 4);
  }

  // ---- decode timestamps (no B-frames in these clips; ctts is rejected above) ----
  if (stts.body + 8 > stts.end) return null;
  const sttsCount = view.getUint32(stts.body + 4);
  if (stts.body + 8 + sttsCount * 8 > stts.end) return null;
  const timestamps = new Float64Array(sampleCount);
  const durations = new Uint32Array(sampleCount);
  let sampleIndex = 0;
  let ticks = 0;
  for (let i = 0; i < sttsCount && sampleIndex < sampleCount; i++) {
    const count = view.getUint32(stts.body + 8 + i * 8);
    const delta = view.getUint32(stts.body + 8 + i * 8 + 4);
    const us = Math.round((delta * 1000000) / timescale);
    for (let k = 0; k < count && sampleIndex < sampleCount; k++) {
      timestamps[sampleIndex] = Math.round((ticks * 1000000) / timescale);
      durations[sampleIndex] = us;
      ticks += delta;
      sampleIndex++;
    }
  }
  if (sampleIndex !== sampleCount) return null;
  for (let i = 1; i < sampleCount; i++) {
    if (timestamps[i] <= timestamps[i - 1]) return null;
  }

  // ---- sync samples ----
  const keys = new Uint8Array(sampleCount);
  if (stss) {
    if (stss.body + 8 > stss.end) return null;
    const keyCount = view.getUint32(stss.body + 4);
    if (stss.body + 8 + keyCount * 4 > stss.end) return null;
    for (let i = 0; i < keyCount; i++) {
      const n = view.getUint32(stss.body + 8 + i * 4);
      if (n >= 1 && n <= sampleCount) keys[n - 1] = 1;
    }
  } else {
    keys.fill(1);
  }
  if (!keys[0]) return null;

  const keyForIndex = new Int32Array(sampleCount);
  let lastKey = 0;
  for (let i = 0; i < sampleCount; i++) {
    if (keys[i]) lastKey = i;
    keyForIndex[i] = lastKey;
  }

  // ---- sample-to-chunk ----
  if (stsc.body + 8 > stsc.end) return null;
  const stscCount = view.getUint32(stsc.body + 4);
  if (stsc.body + 8 + stscCount * 12 > stsc.end) return null;
  const firstChunks = new Uint32Array(stscCount);
  const samplesPerChunk = new Uint32Array(stscCount);
  for (let i = 0; i < stscCount; i++) {
    const base = stsc.body + 8 + i * 12;
    firstChunks[i] = view.getUint32(base);
    samplesPerChunk[i] = view.getUint32(base + 4);
  }
  if (!stscCount || firstChunks[0] !== 1) return null;

  // ---- chunk offsets ----
  const offsetBox = stco || co64;
  if (offsetBox.body + 8 > offsetBox.end) return null;
  const chunkCount = view.getUint32(offsetBox.body + 4);
  const stride = stco ? 4 : 8;
  if (offsetBox.body + 8 + chunkCount * stride > offsetBox.end) return null;

  const sampleOffsets = new Array(sampleCount);
  let produced = 0;
  let stscIndex = 0;
  for (let c = 0; c < chunkCount && produced < sampleCount; c++) {
    while (stscIndex + 1 < stscCount && firstChunks[stscIndex + 1] <= c + 1) stscIndex++;
    const perChunk = samplesPerChunk[stscIndex];
    let offset;
    if (stco) {
      offset = view.getUint32(offsetBox.body + 8 + c * 4);
    } else {
      const hi = view.getUint32(offsetBox.body + 8 + c * 8);
      const lo = view.getUint32(offsetBox.body + 8 + c * 8 + 4);
      offset = hi * 4294967296 + lo;
    }
    for (let k = 0; k < perChunk && produced < sampleCount; k++) {
      const size = sizes[produced];
      if (offset + size > view.byteLength) return null;
      sampleOffsets[produced] = offset;
      offset += size;
      produced++;
    }
  }
  if (produced !== sampleCount) return null;

  const samples = new Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    samples[i] = {
      offset: sampleOffsets[i],
      size: sizes[i],
      timestamp: timestamps[i],
      duration: durations[i],
      key: Boolean(keys[i]),
    };
  }

  return {
    codec,
    width,
    height,
    description,
    samples,
    keyForIndex,
    timescale,
  };
}

export function parseMp4Video(buffer) {
  const view = new DataView(buffer);
  if (view.byteLength < 16) return null;
  const top = readBoxes(view, 0, view.byteLength);
  const moov = top.find((box) => box.type === 'moov');
  if (!moov) return null;
  const traks = readBoxes(view, moov.body, moov.end).filter((box) => box.type === 'trak');
  for (let i = 0; i < traks.length; i++) {
    const info = parseVideoTrack(view, traks[i]);
    if (info) return info;
  }
  return null;
}

export function canUseWebCodecs() {
  return (
    typeof VideoDecoder === 'function' &&
    typeof EncodedVideoChunk === 'function'
  );
}

export function buildDecoderConfig(info) {
  return {
    codec: info.codec,
    description: info.description,
    codedWidth: info.width,
    codedHeight: info.height,
    optimizeForLatency: true,
  };
}

const LOOKAHEAD = 4;
const BACK_KEEP = 3;
const MAX_QUEUE = 8;
const MAX_SKIP = 24;
const BASE_INTERVAL = 1000 / 24;
const MAX_INTERVAL = 1000 / 12;

// Creates a frame-scrubbing session over an existing 2D context. Works on both
// the main thread and inside a dedicated worker (OffscreenCanvas).
export function createScrubberSession(buffer, info, ctx, callbacks) {
  const { samples, keyForIndex, width, height } = info;
  const maxFrame = Math.max(0, samples.length - 2);
  const timestampToIndex = new Map();
  for (let i = 0; i < samples.length; i++) timestampToIndex.set(samples[i].timestamp, i);

  const sampleBytes = new Uint8Array(buffer);
  const onFirstDraw = typeof callbacks?.onFirstDraw === 'function' ? callbacks.onFirstDraw : null;
  const onError = typeof callbacks?.onError === 'function' ? callbacks.onError : null;

  let destroyed = false;
  let failed = false;
  let firstDrawDone = false;
  let generation = 0;
  let decoder = null;
  let cache = new Map();
  let targetFrame = 0;
  let drawnFrame = -1;
  let feedStart = 0;
  let nextFeedIndex = 0;
  let decodedThrough = -1;
  let lastScrubFrame = -1;
  let stableTarget = false;
  let nextPresentAt = 0;
  let presentInterval = BASE_INTERVAL;
  let presentTimer = 0;
  let drawCostEma = 0;

  function clearPresentTimer() {
    if (presentTimer) {
      clearTimeout(presentTimer);
      presentTimer = 0;
    }
  }

  function closeFrames() {
    for (const frame of cache.values()) {
      try {
        frame.close();
      } catch {}
    }
    cache.clear();
  }

  function closeDecoder() {
    generation++;
    if (decoder) {
      try {
        decoder.close();
      } catch {}
      decoder = null;
    }
    closeFrames();
  }

  function release() {
    if (destroyed) return;
    destroyed = true;
    clearPresentTimer();
    closeDecoder();
  }

  function fail(err) {
    if (destroyed || failed) return;
    failed = true;
    release();
    if (onError) {
      try {
        onError(err);
      } catch {}
    }
  }

  function drawFrame(frame, index) {
    const start = performance.now();
    try {
      ctx.drawImage(frame, 0, 0, ctx.canvas ? ctx.canvas.width : width, ctx.canvas ? ctx.canvas.height : height);
    } catch {
      return;
    }
    const cost = performance.now() - start;
    drawCostEma = drawCostEma ? drawCostEma * 0.8 + cost * 0.2 : cost;
    presentInterval = Math.min(MAX_INTERVAL, Math.max(BASE_INTERVAL, drawCostEma * 2.5));
    drawnFrame = index;
    if (!firstDrawDone) {
      firstDrawDone = true;
      if (onFirstDraw) {
        try {
          onFirstDraw();
        } catch {}
      }
    }
  }

  function evict() {
    // Keep a small window around whichever is furthest along: the requested
    // target (when decoding is ahead) or the newest decoded/drawn frame (when
    // decoding briefly lags behind a fast scrub).
    const anchor = Math.min(targetFrame, Math.max(drawnFrame, decodedThrough));
    const low = anchor - BACK_KEEP;
    const high = targetFrame + LOOKAHEAD + 2;
    for (const [index, frame] of cache) {
      if (index < low || index > high) {
        try {
          frame.close();
        } catch {}
        cache.delete(index);
      }
    }
  }

  function pickCandidate() {
    if (targetFrame === drawnFrame) return -1;
    if (cache.has(targetFrame)) return targetFrame;
    let best = -1;
    for (const index of cache.keys()) {
      if (index <= targetFrame && index > best) best = index;
    }
    return best;
  }

  function present(force) {
    if (destroyed || failed) return;
    const candidate = pickCandidate();
    if (candidate < 0 || candidate === drawnFrame) return;
    const frame = cache.get(candidate);
    if (!frame) return;

    const now = performance.now();
    const immediate = candidate === targetFrame && stableTarget;
    if (!force && !immediate && now < nextPresentAt) {
      if (!presentTimer) {
        presentTimer = setTimeout(() => {
          presentTimer = 0;
          present(true);
        }, Math.max(1, Math.ceil(nextPresentAt - now)));
      }
      return;
    }
    clearPresentTimer();
    drawFrame(frame, candidate);
    if (immediate || now >= nextPresentAt + presentInterval) {
      nextPresentAt = now + presentInterval;
    } else {
      nextPresentAt += presentInterval;
    }
  }

  function pump() {
    if (destroyed || failed || !decoder) return;
    const end = Math.min(samples.length - 1, targetFrame + LOOKAHEAD);
    while (nextFeedIndex <= end) {
      if (decoder.decodeQueueSize >= MAX_QUEUE) break;
      const i = nextFeedIndex;
      const sample = samples[i];
      try {
        decoder.decode(
          new EncodedVideoChunk({
            type: sample.key ? 'key' : 'delta',
            timestamp: sample.timestamp,
            duration: sample.duration,
            data: sampleBytes.subarray(sample.offset, sample.offset + sample.size),
          }),
        );
      } catch (e) {
        fail(e);
        return;
      }
      nextFeedIndex++;
    }
  }

  function handleOutput(gen, frame) {
    if (gen !== generation || destroyed || failed) {
      try {
        frame.close();
      } catch {}
      return;
    }
    const index = timestampToIndex.get(frame.timestamp);
    if (index === undefined) {
      try {
        frame.close();
      } catch {}
      return;
    }
    if (index > decodedThrough) decodedThrough = index;

    const previous = cache.get(index);
    if (previous) {
      try {
        previous.close();
      } catch {}
    }
    cache.set(index, frame);
    evict();
    present(false);
    pump();
  }

  function startDecoder(fromIndex) {
    closeDecoder();
    clearPresentTimer();
    const gen = generation;
    let dec;
    try {
      dec = new VideoDecoder({
        output: (frame) => handleOutput(gen, frame),
        error: (err) => {
          if (gen !== generation) return;
          fail(err);
        },
      });
      dec.configure(buildDecoderConfig(info));
    } catch (e) {
      fail(e);
      return;
    }
    decoder = dec;
    feedStart = fromIndex;
    nextFeedIndex = fromIndex;
    decodedThrough = fromIndex - 1;
  }

  function scrubFrame(frame) {
    if (destroyed || failed) return;
    const f = Math.max(0, Math.min(maxFrame, Math.round(Number(frame) || 0)));
    if (f === lastScrubFrame) stableTarget = true;
    else {
      stableTarget = false;
      lastScrubFrame = f;
    }
    targetFrame = f;

    if (f === drawnFrame) {
      if (decoder) {
        evict();
        pump();
      }
      return;
    }

    let needsRestart = !decoder;
    if (!needsRestart) {
      if (f < feedStart) needsRestart = true;
      else if (f <= decodedThrough && !cache.has(f)) needsRestart = true;
      else {
        const reach = Math.max(decodedThrough, nextFeedIndex - 1);
        if (f > reach + MAX_SKIP) needsRestart = true;
      }
    }
    if (needsRestart) {
      startDecoder(keyForIndex[f]);
      if (failed || !decoder) return;
    }
    evict();
    pump();
    present(false);
  }

  function scrub(target) {
    if (destroyed || failed) return;
    const t = Math.max(0, Math.min(1, Number(target) || 0));
    scrubFrame(Math.round(t * maxFrame));
  }

  function park() {
    if (destroyed || failed) return;
    if (!decoder && cache.size === 0 && !presentTimer) return;
    clearPresentTimer();
    closeDecoder();
    feedStart = 0;
    nextFeedIndex = 0;
    decodedThrough = -1;
    lastScrubFrame = -1;
    stableTarget = false;
    nextPresentAt = 0;
  }

  return { maxFrame, scrub, scrubFrame, park, destroy: release };
}
