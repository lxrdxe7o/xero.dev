/* eslint-disable @typescript-eslint/no-unused-vars */
/* ============================================================================
   Meander: portable scroll-scrubbed camera-flight engine
   ----------------------------------------------------------------------------
   Zero dependencies, vanilla JS. It builds its own DOM and injects its own CSS
   (inside @layer meander, so unlayered theme overrides win without !important).
   ========================================================================== */

import { createScrubber } from './meander-scrubber.js';

function mountMeander(container, config) {
  const SECTIONS = config.sections || [];
  const CONNECTORS = config.connectors || [];
  const CONNECTORS_WEBM = config.connectorsWebm || [];
  const CONNECTOR_STILLS = config.connectorStills || [];
  const CONNECTORS_M = config.connectorsMobile || [];
  const N = SECTIONS.length;
  if (!container || !N) {
    return { destroy() {}, jumpTo() {}, layout() {}, setMotionOverride() {} };
  }

  const isPrelude = config.mode === 'prelude';
  const DIVE_W = config.diveScroll || 1.3;
  const CONN_W = config.connScroll || 0.9;
  const CROSSFADE = config.crossfade != null ? config.crossfade : 0.12;
  const onStateChange =
    typeof config.onStateChange === 'function' ? config.onStateChange : null;

  // ---- environment ----
  const FLIGHT_STORAGE_KEY = 'meander-flight';
  const readStoredFlight = () => {
    try {
      return window.localStorage.getItem(FLIGHT_STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  };
  const writeStoredFlight = (enabled) => {
    try {
      window.localStorage.setItem(FLIGHT_STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {}
  };

  const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  let osReduced = reduceMQ.matches;
  let motionOverride = readStoredFlight();
  let effectiveReduce = !motionOverride;
  const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const smallMQ = window.matchMedia('(max-width: 860px)');
  const isMobile = () => coarse || smallMQ.matches;

  // Detect browser codec preference once
  const probeVideo = document.createElement('video');
  const canPlayVp9 = Boolean(
    probeVideo.canPlayType &&
      probeVideo.canPlayType('video/webm; codecs="vp9"').replace(/no/i, ''),
  );
  const preferWebm = canPlayVp9 && /Firefox\//i.test(navigator.userAgent || '');

  const particlesEnabled = config.particles !== false;
  let destroyed = false;
  let rafId = 0;
  let running = false;
  let userReady = false;
  let lastTs = performance.now();
  let lastStateEmit = 0;
  const cleanups = [];
  const blobUrls = [];
  const aborters = [];
  let inFlightFetches = 0;
  const MAX_CONCURRENT_FETCHES = 2;
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };

  injectCSS();
  container.classList.add('meander-root');
  if (isPrelude) container.classList.add('meander-root--prelude');
  container.classList.toggle('is-reduced', effectiveReduce);

  // ---- segment chain: dive0, conn0, dive1, ... diveN-1 ----
  const SEGMENTS = [];
  SECTIONS.forEach((s, i) => {
    const dive = {
      kind: 'dive',
      si: i,
      clip: s.clip,
      clipWebm: s.clipWebm || null,
      clipM: s.clipMobile || null,
      still: s.still,
      stillM: s.stillMobile || null,
      accent: s.accent,
      w: s.scroll || DIVE_W,
      linger: s.linger || 0,
    };
    SEGMENTS.push(dive);
    s._seg = dive;
    if (i < N - 1 && (CONNECTORS[i] || CONNECTORS_WEBM[i])) {
      SEGMENTS.push({
        kind: 'conn',
        si: i,
        clip: CONNECTORS[i] || null,
        clipWebm: CONNECTORS_WEBM[i] || null,
        clipM: CONNECTORS_M[i] || null,
        still: CONNECTOR_STILLS[i] || SECTIONS[i + 1].still,
        stillM: SECTIONS[i + 1].stillMobile || null,
        accent: SECTIONS[i + 1].accent,
        w: CONN_W,
      });
    }
  });
  const NSEG = SEGMENTS.length;

  // ---- DOM ----
  const mk = (tag, cls, attrs) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };
  const created = [];
  const add = (n) => {
    container.appendChild(n);
    created.push(n);
    return n;
  };

  const sky = mk('div', 'meander-sky', { 'aria-hidden': 'true' });
  if (config.atmosphere !== false) {
    sky.appendChild(mk('div', 'meander-sky__grad'));
    sky.appendChild(mk('div', 'meander-sky__glow'));
  }
  const particles = mk('div', 'meander-particles');
  sky.appendChild(particles);

  const scrollbar = mk('div', 'meander-scrollbar', { 'aria-hidden': 'true' });
  const scrollbarFill = mk('span');
  scrollbar.appendChild(scrollbarFill);

  const topbar = mk('header', 'meander-topbar');
  if (config.brand) {
    const brand = mk('a', 'meander-brand');
    brand.href = config.brand.href || '#';
    brand.appendChild(mk('span', 'meander-brand__mark', { 'aria-hidden': 'true' }));
    const nm = mk('span', 'meander-brand__name');
    nm.textContent = config.brand.name || '';
    brand.appendChild(nm);
    topbar.appendChild(brand);
  }
  const nav = mk('nav', 'meander-nav', { 'aria-label': 'Sections' });
  if (config.nav !== false) topbar.appendChild(nav);
  if (config.cta && config.cta.label) {
    const c = mk('a', 'meander-topcta');
    c.href = config.cta.href || '#';
    c.textContent = config.cta.label;
    topbar.appendChild(c);
  }

  const stage = mk('div', 'meander-stage', { 'aria-hidden': 'true' });
  const copylayer = mk('div', 'meander-copylayer');
  const route = mk('div', 'meander-route', {
    role: 'group',
    'aria-label': 'Journey progress',
  });
  const hint = mk('div', 'meander-hint', { 'aria-hidden': 'true' });
  const hintText = mk('span');
  hintText.textContent = config.hint || 'scroll';
  hint.appendChild(hintText);
  hint.appendChild(mk('i'));
  const track = mk('div', 'meander-track', { 'aria-hidden': 'true' });
  if (N === 1) route.style.display = 'none';
  if (isPrelude) {
    const sticky = mk('div', 'meander-sticky');
    [sky, stage, copylayer, hint].forEach((n) => sticky.appendChild(n));
    [sticky, track].forEach(add);
  } else {
    [sky, scrollbar, topbar, stage, copylayer, route, hint, track].forEach(add);
  }

  SEGMENTS.forEach((s, idx) => {
    const scene = mk('div', 'meander-scene');
    scene.style.setProperty('--meander-accent', s.accent || '');
    const img = mk('img', 'meander-scene__still', { alt: '' });
    img.decoding = 'async';
    if (idx === 0) img.setAttribute('fetchpriority', 'high');
    else img.loading = 'lazy';
    const poster = isMobile() && s.stillM ? s.stillM : s.still;
    if (poster) img.src = poster;
    scene.appendChild(img);
    stage.appendChild(scene);
    Object.assign(s, {
      el: scene,
      img,
      video: null,
      hasClip: false,
      loading: false,
      loaded: false,
      ready: false,
      target: 0,
      visible: false,
      lastFrame: -1,
      seekStartTs: 0,
      scrubber: null,
      usedFallback: false,
      primaryUrl: null,
      fallbackUrl: null,
      _op: undefined,
      _vis: undefined,
      _z: undefined,
    });
  });

  const copies = [];
  const interactives = [];
  const dots = [];
  const navItems = [];
  SECTIONS.forEach((s, i) => {
    const c = mk('article', 'meander-copy');
    c.style.setProperty('--meander-accent', s.accent || '');
    const cardsHtml =
      s.cards && s.cards.length
        ? `<div class="meander-copy__cards">${s.cards
            .map((card) => {
              const ext = card.external
                ? ' target="_blank" rel="noopener noreferrer"'
                : '';
              const badge = card.badge
                ? `<span class="meander-card__badge">${esc(card.badge)}</span>`
                : '';
              const meta = card.meta
                ? `<span class="meander-card__meta">${esc(card.meta)}</span>`
                : '';
              return `<a class="meander-card" href="${esc(card.href)}"${ext}>
                <span class="meander-card__top">${badge}<span class="meander-card__label">${esc(card.label)}</span></span>
                ${meta}
              </a>`;
            })
            .join('')}</div>`
        : '';

    c.innerHTML =
      `<div class="meander-copy__meta"><span class="meander-copy__num">${pad(i + 1)} / ${pad(N)}</span>` +
      (s.badge ? `<span class="meander-copy__badge">${esc(s.badge)}</span>` : '') +
      `</div>` +
      (s.eyebrow ? `<span class="meander-copy__eyebrow">${esc(s.eyebrow)}</span>` : '') +
      (s.title ? `<h2 class="meander-copy__title">${esc(s.title)}</h2>` : '') +
      (s.body ? `<p class="meander-copy__body">${esc(s.body)}</p>` : '') +
      (s.tags && s.tags.length
        ? `<ul class="meander-copy__tags">${s.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`
        : '') +
      cardsHtml +
      (s.cta ? `<div class="meander-copy__cta">${ctaBtns(s.cta)}</div>` : '');
    copylayer.appendChild(c);
    copies.push(c);
    interactives.push([
      c.querySelector('.meander-copy__cards'),
      c.querySelector('.meander-copy__cta'),
    ]);
    c._copyState = { op: undefined, tf: undefined, interactive: undefined };

    const dot = mk('button', 'meander-route__dot', {
      type: 'button',
      'aria-label': s.label || `Section ${i + 1}`,
    });
    dot.style.setProperty('--meander-accent', s.accent || '');
    dot.innerHTML = `<span class="meander-route__label" aria-hidden="true">${esc(s.label || '')}</span><i aria-hidden="true"></i>`;
    on(dot, 'click', () => jumpTo(i));
    route.appendChild(dot);
    dots.push(dot);

    if (config.nav !== false) {
      const b = mk('button', 'meander-nav__item', { type: 'button' });
      b.textContent = s.label || '';
      on(b, 'click', () => jumpTo(i));
      nav.appendChild(b);
      navItems.push(b);
    }
  });

  // ---- math ----
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const smooth = (x) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };
  const lingerEase = (x, L) => {
    L = clamp(L);
    const c = x - 0.5;
    return (1 - L) * x + L * (4 * c * c * c + 0.5);
  };

  let vh = window.innerHeight;
  let totalW = 0;
  let containerTop = 0;
  let activeIndex = -1;
  let laidOutW = window.innerWidth;
  const readScrollY = () => {
    const sy = window.scrollY || window.pageYOffset || 0;
    return isPrelude ? clamp(sy - containerTop, 0, Math.max(1, totalW * vh)) : sy;
  };
  let targetY = readScrollY();
  let smoothY = targetY;
  const renderState = {
    scrim: undefined,
    scroll: undefined,
    hint: undefined,
    particles: undefined,
  };

  function emitState(force) {
    if (!onStateChange) return;
    const now = performance.now();
    if (!force && now - lastStateEmit < 120) return;
    lastStateEmit = now;
    onStateChange({
      activeIndex: activeIndex < 0 ? 0 : activeIndex,
      progress: totalW > 0 ? clamp(smoothY / (totalW * vh)) : 0,
      osReducedMotion: osReduced,
      motionOverride,
    });
  }

  function layout() {
    if (destroyed) return;
    vh = window.innerHeight;
    laidOutW = window.innerWidth;
    containerTop = container.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0);
    let off = 0;
    SEGMENTS.forEach((s) => {
      s.start = off * vh;
      off += s.w;
      s.end = off * vh;
    });
    totalW = off;
    if (isPrelude) {
      if (effectiveReduce) {
        container.style.height = 'auto';
        track.style.height = '0px';
      } else {
        container.style.height = totalW * vh + vh + 'px';
        track.style.height = '1px';
      }
    } else {
      track.style.height = totalW * vh + vh + 'px';
    }
    targetY = readScrollY();
    smoothY = targetY;
    renderAt(smoothY);
    emitState(true);
    wake();
  }

  function wake() {
    if (destroyed || running) return;
    running = true;
    lastTs = performance.now();
    rafId = requestAnimationFrame(frame);
  }

  function jumpTo(i) {
    const idx = clamp(i, 0, N - 1);
    const seg = SECTIONS[idx]._seg;
    loadClip(seg);
    let dest = seg.start + (seg.end - seg.start) * 0.42;
    if (idx === 0) dest = 0;
    else if (idx === N - 1) dest = seg.start + (seg.end - seg.start) * 0.75;
    window.scrollTo({
      top: (isPrelude ? containerTop : 0) + dest,
      behavior: effectiveReduce ? 'auto' : 'smooth',
    });
    wake();
  }

  function pickUrls(s) {
    const mp4 = isMobile() && s.clipM ? s.clipM : s.clip;
    const webm = s.clipWebm || null;
    if (preferWebm && webm) return { primary: webm, fallback: mp4 };
    return { primary: mp4 || webm, fallback: mp4 && webm ? webm : null };
  }

  function pumpPreloadQueue() {
    if (destroyed || effectiveReduce) return;
    const anchor = targetY;
    while (inFlightFetches < MAX_CONCURRENT_FETCHES) {
      let next = null;
      let best = Infinity;
      for (let i = 0; i < NSEG; i++) {
        const seg = SEGMENTS[i];
        if (seg.loading || seg.loaded || !(seg.clip || seg.clipWebm)) continue;
        const dist = anchor < seg.start ? seg.start - anchor : anchor > seg.end ? anchor - seg.end : 0;
        if (dist < best) {
          best = dist;
          next = seg;
        }
      }
      if (!next) break;
      loadClip(next);
    }
  }

  function attachVideoBlob(s, blob, isFallback) {
    if (destroyed) return;
    const v = document.createElement('video');
    v.className = 'meander-scene__video';
    v.muted = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    const obj = URL.createObjectURL(blob);
    blobUrls.push(obj);

    const markReady = () => {
      if (destroyed) return;
      s.ready = true;
      try {
        v.pause();
      } catch (e) {}
      if (userReady) primeVideo(v);
      const show = () => {
        if (!destroyed) s.el.classList.add('has-clip');
      };
      if (typeof v.requestVideoFrameCallback === 'function') {
        v.requestVideoFrameCallback(show);
      } else {
        v.addEventListener('seeked', show, { once: true });
        try {
          v.currentTime = Math.max(0.001, s.target * Math.max(0, (v.duration || 1) - 0.04));
        } catch (e) {}
        window.setTimeout(() => {
          if (!destroyed && v.readyState >= 2) show();
        }, 180);
      }
      renderAt(smoothY);
      wake();
    };

    v.addEventListener('loadeddata', markReady, { once: true });
    v.addEventListener('seeked', () => wake());
    v.addEventListener('error', () => {
      if (destroyed) return;
      try {
        v.remove();
      } catch (e) {}
      if (s.video === v) s.video = null;
      s.hasClip = false;
      s.ready = false;
      s.el.classList.remove('has-clip');
      if (!isFallback && s.fallbackUrl && !s.usedFallback) {
        s.usedFallback = true;
        s.loading = true;
        attachVideoFromUrl(s, s.fallbackUrl, true);
      } else {
        s.loading = false;
      }
    });

    v.src = obj;
    s.el.appendChild(v);
    s.video = v;
    s.hasClip = true;
    s.loaded = true;
  }

  function makeScrubberCallbacks(s, state, isFallback) {
    return {
      onFirstDraw: () => {
        if (destroyed || !state.scrubber || s.scrubber !== state.scrubber) return;
        s.ready = true;
        s.el.classList.add('has-clip');
        renderAt(smoothY);
        wake();
      },
      onError: () => {
        if (destroyed || !state.scrubber || s.scrubber !== state.scrubber) return;
        const failed = state.scrubber;
        state.scrubber = null;
        s.scrubber = null;
        s.ready = false;
        s.hasClip = false;
        s.lastFrame = -1;
        s.el.classList.remove('has-clip');
        try {
          failed.canvas.remove();
        } catch (e) {}
        try {
          failed.destroy();
        } catch (e) {}
        // Re-fetch once as a plain video element so the encoded bytes are not
        // retained on the main thread while WebCodecs owns the clip.
        s.loading = true;
        attachVideoFromUrl(s, s.primaryUrl, isFallback, true);
      },
    };
  }

  function tryAttachBuffer(s, buffer, mime, isFallback) {
    const state = { scrubber: null };
    return createScrubber(buffer, makeScrubberCallbacks(s, state, isFallback))
      .then((scrubber) => {
        if (destroyed) {
          if (scrubber) scrubber.destroy();
          return;
        }
        if (!scrubber) {
          if (buffer.byteLength === 0) {
            // The buffer was transferred to a worker that could not start;
            // fetch the clip again for the plain <video> fallback.
            s.loading = true;
            attachVideoFromUrl(s, s.primaryUrl, isFallback, true);
          } else {
            attachVideoBlob(s, new Blob([buffer], { type: mime }), isFallback);
          }
          return;
        }
        state.scrubber = scrubber;
        s.scrubber = scrubber;
        s.el.appendChild(scrubber.canvas);
        s.hasClip = true;
        s.loading = false;
        s.loaded = true;
        renderAt(smoothY);
        wake();
      })
      .catch(() => {
        if (destroyed) return;
        if (buffer.byteLength === 0) {
          s.loading = true;
          attachVideoFromUrl(s, s.primaryUrl, isFallback, true);
        } else {
          attachVideoBlob(s, new Blob([buffer], { type: mime }), isFallback);
        }
      });
  }

  function attachVideoFromUrl(s, url, isFallback, forceVideo) {
    const ac = new AbortController();
    aborters.push(ac);
    inFlightFetches += 1;
    fetch(url, { signal: ac.signal })
      .then((r) => {
        if (!r.ok) return Promise.reject(new Error(String(r.status)));
        const contentType = r.headers.get('content-type') || '';
        const mime = /^video\//i.test(contentType)
          ? contentType.split(';')[0]
          : /\.webm(\?|$)/i.test(url)
            ? 'video/webm'
            : 'video/mp4';
        return r.arrayBuffer().then((buffer) => ({ buffer, mime }));
      })
      .then(({ buffer, mime }) => {
        if (destroyed) return;
        if (forceVideo) {
          attachVideoBlob(s, new Blob([buffer], { type: mime }), isFallback);
          return;
        }
        return tryAttachBuffer(s, buffer, mime, isFallback);
      })
      .catch(() => {
        if (destroyed) return;
        if (!isFallback && s.fallbackUrl && !s.usedFallback) {
          s.usedFallback = true;
          s.loading = true;
          attachVideoFromUrl(s, s.fallbackUrl, true, forceVideo);
        } else {
          s.loading = false;
        }
      })
      .finally(() => {
        inFlightFetches = Math.max(0, inFlightFetches - 1);
        if (!destroyed) pumpPreloadQueue();
      });
  }

  function loadClip(s) {
    if (destroyed || effectiveReduce || s.loading || s.loaded) return;
    const { primary, fallback } = pickUrls(s);
    if (!primary) return;
    s.loading = true;
    s.primaryUrl = primary;
    s.fallbackUrl = fallback;
    attachVideoFromUrl(s, primary, false);
  }

  function renderAt(y) {
    const fade = CROSSFADE * vh;
    let ci = 0;
    for (let i = 0; i < NSEG; i++) {
      if (y >= SEGMENTS[i].start) ci = i;
    }

    for (let i = 0; i < NSEG; i++) {
      const s = SEGMENTS[i];
      if (y > s.start - 1.8 * vh && y < s.end + 1.8 * vh) loadClip(s);
      const local = clamp((y - s.start) / (s.end - s.start), 0, 1);
      s.target = s.linger ? lingerEase(local, s.linger) : local;
      let outside = 0;
      if (y < s.start) outside = s.start - y;
      else if (y > s.end) outside = y - s.end;
      const op = smooth(1 - outside / fade);
      if (s._op !== op) {
        s._op = op;
        s.el.style.opacity = String(op);
      }
      s.visible = op > 0.001;
      const visibility = s.visible || Math.abs(i - ci) <= 1 ? 'visible' : 'hidden';
      if (s._vis !== visibility) {
        s._vis = visibility;
        s.el.style.visibility = visibility;
      }
      const zIndex = i === ci ? '120' : String(100 + Math.round(op * 10));
      if (s._z !== zIndex) {
        s._z = zIndex;
        s.el.style.zIndex = zIndex;
      }
    }

    let maxCop = 0;
    for (let i = 0; i < N; i++) {
      const seg = SECTIONS[i]._seg;
      const pr = clamp((y - seg.start) / (seg.end - seg.start), 0, 1);
      const before = y < seg.start;
      const after = y > seg.end;
      let cop;
      if (N === 1) cop = isPrelude ? smooth(1 - Math.max(0, (pr - 0.55) / 0.45)) : 1;
      else if (i === 0) cop = after ? 0 : smooth(1 - pr / 0.65);
      else if (i === N - 1) cop = before ? 0 : smooth(pr / 0.4);
      else cop = before || after ? 0 : smooth(1 - Math.abs(pr - 0.5) / 0.5);
      if (cop > maxCop) maxCop = cop;
      const c = copies[i];
      const st = c._copyState;
      if (st.op !== cop) {
        st.op = cop;
        c.style.opacity = String(cop);
      }
      const tf =
        effectiveReduce || (N === 1 && !isPrelude)
          ? 'none'
          : `translateY(${(0.5 - pr) * 3.5}vh)`;
      if (st.tf !== tf) {
        st.tf = tf;
        c.style.transform = tf;
      }
      const interactive = cop > 0.5;
      if (st.interactive !== interactive) {
        st.interactive = interactive;
        c.style.pointerEvents = interactive ? 'auto' : 'none';
        interactives[i].forEach((node) => {
          if (node) node.inert = !interactive;
        });
      }
    }
    const scrim = maxCop.toFixed(3);
    if (renderState.scrim !== scrim) {
      renderState.scrim = scrim;
      copylayer.style.setProperty('--meander-scrim-op', scrim);
    }

    const cur = SEGMENTS[ci];
    const near = clamp(
      cur.kind === 'dive'
        ? cur.si
        : (y - cur.start) / (cur.end - cur.start) > 0.5
          ? cur.si + 1
          : cur.si,
      0,
      N - 1,
    );
    if (near !== activeIndex) {
      activeIndex = near;
      dots.forEach((d, k) => {
        d.classList.toggle('is-active', k === near);
        if (k === near) d.setAttribute('aria-current', 'step');
        else d.removeAttribute('aria-current');
      });
      navItems.forEach((n, k) => {
        n.classList.toggle('is-active', k === near);
        if (k === near) n.setAttribute('aria-current', 'step');
        else n.removeAttribute('aria-current');
      });
      container.style.setProperty('--meander-accent', SECTIONS[near].accent || '');
      emitState(true);
    }
    const scrollProgress = totalW > 0 ? clamp(y / (totalW * vh)) : 0;
    if (renderState.scroll !== scrollProgress) {
      renderState.scroll = scrollProgress;
      scrollbarFill.style.transform = `scaleX(${scrollProgress})`;
    }
    const hintOpacity = clamp(1 - y / (0.5 * vh));
    if (renderState.hint !== hintOpacity) {
      renderState.hint = hintOpacity;
      hint.style.opacity = String(hintOpacity);
    }
    if (particles.childElementCount > 0) {
      const particleTf = `translate3d(0, ${-y * 0.05}px, 0)`;
      if (renderState.particles !== particleTf) {
        renderState.particles = particleTf;
        particles.style.transform = particleTf;
      }
    }
    return ci;
  }

  function frame(now) {
    if (destroyed) {
      running = false;
      return;
    }
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;

    let needsTick = false;
    if (effectiveReduce) {
      smoothY = targetY;
    } else {
      const alpha = 1 - Math.exp(-dt * 7.5);
      smoothY += (targetY - smoothY) * alpha;
      if (Math.abs(targetY - smoothY) < 0.25) smoothY = targetY;
      else needsTick = true;
    }

    const ci = renderAt(smoothY);

    if (!effectiveReduce) {
      const FPS = 24;
      for (let i = 0; i < NSEG; i++) {
        const s = SEGMENTS[i];
        if (s.scrubber) {
          // Drive only the active surface. During a crossfade the outgoing
          // surface keeps its last painted frame while the incoming surface
          // takes over at the seam; avoids two simultaneous decoders/paints.
          if (s.visible && i === ci) s.scrubber.scrub(s.target);
          else s.scrubber.park();
          continue;
        }
        // Keep visible segments and immediate neighbors parked at exact seam frames.
        if (!s.visible && Math.abs(i - ci) > 1) continue;
        if (!s.hasClip || !s.ready || !s.video) continue;

        const dur = s.video.duration || 1;
        const maxFrame = Math.max(0, Math.round(dur * FPS) - 2);
        const targetFrame = Math.round(clamp(s.target, 0, 1) * maxFrame);
        const desiredT = targetFrame / FPS;

        if (s.video.seeking) {
          needsTick = true;
          if (s.seekStartTs && now - s.seekStartTs > 450) {
            s.seekStartTs = now;
            s.lastFrame = -1;
            try {
              s.video.currentTime = desiredT;
            } catch (e) {}
          }
          continue;
        }

        if (targetFrame !== s.lastFrame) {
          s.seekStartTs = now;
          s.lastFrame = targetFrame;
          needsTick = true;
          try {
            s.video.currentTime = desiredT;
          } catch (e) {}
        }
      }
    }

    if (needsTick) {
      rafId = requestAnimationFrame(frame);
    } else {
      running = false;
      // Release decoder surfaces/frames for everything not currently on screen.
      for (let i = 0; i < NSEG; i++) {
        const s = SEGMENTS[i];
        if (s.scrubber && (effectiveReduce || !s.visible)) {
          s.scrubber.park();
        }
      }
    }
  }

  function primeVideo(v) {
    if (!isMobile() || !v) return;
    try {
      const p = v.play();
      if (p && p.then) p.then(() => v.pause()).catch(() => {});
    } catch (e) {}
  }
  function onFirstGesture() {
    if (userReady) return;
    userReady = true;
    SEGMENTS.forEach((s) => primeVideo(s.video));
  }
  on(window, 'pointerdown', onFirstGesture, { once: true, passive: true });
  on(window, 'touchstart', onFirstGesture, { once: true, passive: true });

  if (particlesEnabled && !effectiveReduce && !coarse) seedParticles(particles);

  on(
    window,
    'scroll',
    () => {
      targetY = readScrollY();
      wake();
    },
    { passive: true },
  );
  let resizeRafId = 0;
  on(window, 'resize', () => {
    if (coarse && window.innerWidth === laidOutW) return;
    if (resizeRafId) return;
    resizeRafId = requestAnimationFrame(() => {
      resizeRafId = 0;
      if (!destroyed) layout();
    });
  });
  cleanups.push(() => {
    if (resizeRafId) cancelAnimationFrame(resizeRafId);
  });
  on(window, 'orientationchange', layout);
  on(window, 'load', layout);
  on(reduceMQ, 'change', (e) => {
    osReduced = e.matches;
    applyMotionState();
  });

  function applyMotionState() {
    effectiveReduce = !motionOverride;
    container.classList.toggle('is-reduced', effectiveReduce);
    if (particlesEnabled && !effectiveReduce && particles.childElementCount === 0 && !coarse) {
      seedParticles(particles);
    }
    if (!effectiveReduce) {
      loadClip(SEGMENTS[0]);
      if (SEGMENTS[1]) loadClip(SEGMENTS[1]);
      pumpPreloadQueue();
    } else {
      SEGMENTS.forEach((s) => {
        if (s.scrubber) s.scrubber.park();
      });
    }
    if (isPrelude) layout();
    else renderAt(smoothY);
    emitState(true);
    wake();
  }

  function setMotionOverride(enabled) {
    motionOverride = Boolean(enabled);
    writeStoredFlight(motionOverride);
    applyMotionState();
  }

  layout();
  if (!effectiveReduce) {
    loadClip(SEGMENTS[0]);
    if (SEGMENTS[1]) loadClip(SEGMENTS[1]);
  }
  wake();

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    cancelAnimationFrame(rafId);
    aborters.forEach((a) => a.abort());
    cleanups.forEach((fn) => fn());
    SEGMENTS.forEach((s) => {
      if (s.scrubber) {
        try {
          s.scrubber.destroy();
        } catch (e) {}
        s.scrubber = null;
      }
      if (s.video) {
        try {
          s.video.pause();
        } catch (e) {}
        s.video.removeAttribute('src');
        s.video.load();
      }
    });
    blobUrls.forEach((u) => URL.revokeObjectURL(u));
    created.forEach((n) => n.remove());
    container.classList.remove('meander-root', 'meander-root--prelude', 'is-reduced');
    container.style.removeProperty('height');
    container.style.removeProperty('--meander-accent');
  }

  return { destroy, jumpTo, layout, setMotionOverride };

  // ---- helpers ----
  function pad(n) {
    return String(n).padStart(2, '0');
  }
  function esc(s) {
    return String(s).replace(
      /[&<>"]/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c],
    );
  }
  function ctaBtns(cta) {
    let h = '';
    if (cta.primary) {
      h += `<a class="meander-btn meander-btn--primary" href="${esc(cta.primary.href || '#')}">${esc(cta.primary.label)}</a>`;
    }
    if (cta.secondary) {
      h += `<a class="meander-btn meander-btn--ghost" href="${esc(cta.secondary.href || '#')}">${esc(cta.secondary.label)}</a>`;
    }
    return h;
  }
}

function seedParticles(host) {
  const kinds = ['dot', 'dot', 'ring'];
  const seeds = [7, 23, 41, 58, 71, 88, 12, 34, 52, 66, 83, 95, 18, 29, 47, 63, 77, 91, 5, 38, 55, 69, 82, 97];
  for (let k = 0; k < 20; k++) {
    const s = document.createElement('span');
    s.className = 'meander-pt meander-pt--' + kinds[k % kinds.length];
    s.style.left = seeds[k % seeds.length] + 'vw';
    s.style.top = ((seeds[(k * 3) % seeds.length] * 1.3) % 100) + 'vh';
    s.style.setProperty('--meander-sc', (0.5 + ((seeds[(k * 5) % seeds.length] % 60) / 60) * 1.1).toFixed(2));
    const dur = 14 + (seeds[(k * 7) % seeds.length] % 22);
    s.style.animationDuration = dur + 's';
    s.style.animationDelay = -(seeds[(k * 2) % seeds.length] % dur) + 's';
    host.appendChild(s);
  }
}

function injectCSS() {
  const existing = document.getElementById('meander-css');
  const css = `
  .meander-root{--meander-bg:#F5EDE0;--meander-ink:#241d2b;--meander-ink-soft:#5f566b;--meander-accent:#8a7bb5;
    --meander-font-display:ui-rounded,"SF Pro Rounded","Segoe UI",system-ui,sans-serif;
    --meander-font-body:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif;
    color:var(--meander-ink);font-family:var(--meander-font-body);}
  html:has(.meander-root:not(.meander-root--prelude)),html:has(.meander-root:not(.meander-root--prelude)) body{margin:0;background:var(--meander-bg,#F5EDE0);overflow-x:clip;}
  .meander-root--prelude{position:relative;width:100%;background:var(--meander-bg);overflow-x:clip;}
  .meander-root--prelude .meander-sticky{position:sticky;top:0;width:100%;height:100vh;height:100dvh;overflow:hidden;background:var(--meander-bg);}
  .meander-root--prelude.is-reduced .meander-sticky{position:relative;height:clamp(420px,68svh,640px);}
  .meander-root--prelude.is-reduced .meander-hint{display:none;}
  .meander-root--prelude .meander-sky,.meander-root--prelude .meander-stage,.meander-root--prelude .meander-copylayer{position:absolute;inset:0;}
  .meander-root--prelude .meander-hint{position:absolute;bottom:24px;}
  .meander-root :focus-visible{outline:3px solid var(--meander-accent);outline-offset:3px;border-radius:6px;}
  .meander-sky{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:var(--meander-bg);}
  .meander-sky__grad{position:absolute;inset:-10%;background:linear-gradient(178deg,color-mix(in srgb,var(--meander-accent) 12%,var(--meander-bg)) 0%,var(--meander-bg) 55%,color-mix(in srgb,var(--meander-accent) 6%,var(--meander-bg)) 100%);}
  .meander-sky__glow{position:absolute;inset:0;background:radial-gradient(60% 42% at 74% 16%,color-mix(in srgb,var(--meander-accent) 22%,transparent),transparent 70%),radial-gradient(46% 34% at 50% 50%,color-mix(in srgb,#fff 45%,transparent),transparent 70%);}
  .meander-particles{position:absolute;inset:-6% -2%;will-change:transform;}
  .meander-pt{position:absolute;width:13px;height:13px;transform:scale(var(--meander-sc,1));opacity:0;}
  .meander-pt::before{content:"";position:absolute;inset:0;border-radius:50%;}
  .meander-pt--dot::before{background:radial-gradient(circle at 34% 30%,color-mix(in srgb,var(--meander-accent) 60%,#000),#000 82%);}
  .meander-pt--ring::before{background:transparent;border:2px solid color-mix(in srgb,var(--meander-accent) 55%,transparent);}
  .meander-root:not(.is-reduced) .meander-pt{animation:meander-drift linear infinite;}
  .meander-root:not(.is-reduced) .meander-hint i::after{animation:meander-wheel 1.7s ease-in-out infinite;}
  @keyframes meander-drift{0%{opacity:0;transform:scale(var(--meander-sc)) translate(0,12vh) rotate(0)}12%{opacity:.5}88%{opacity:.45}100%{opacity:0;transform:scale(var(--meander-sc)) translate(4vw,-22vh) rotate(210deg)}}
  .meander-scrollbar{position:fixed;top:0;left:0;right:0;height:3px;z-index:60;background:color-mix(in srgb,var(--meander-accent) 14%,transparent);}
  .meander-scrollbar span{display:block;height:100%;width:100%;transform-origin:0 50%;transform:scaleX(0);background:var(--meander-accent);}
  .meander-topbar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:clamp(14px,2.4vw,26px) clamp(18px,5vw,64px);}
  .meander-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--meander-ink);}
  .meander-brand__mark{width:24px;height:28px;border-radius:7px 7px 10px 10px;background:linear-gradient(160deg,var(--meander-accent),color-mix(in srgb,var(--meander-accent) 60%,#000));box-shadow:0 6px 14px color-mix(in srgb,var(--meander-accent) 40%,transparent);}
  .meander-brand__name{font-family:var(--meander-font-display);font-weight:700;font-size:1.1rem;}
  .meander-nav{display:flex;gap:4px;padding:5px;background:color-mix(in srgb,#fff 55%,transparent);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--meander-accent) 16%,transparent);border-radius:999px;}
  .meander-nav__item{font:inherit;font-size:.82rem;color:var(--meander-ink-soft);border:0;background:transparent;cursor:pointer;padding:7px 14px;border-radius:999px;transition:color .25s,background .25s;}
  .meander-nav__item:hover{color:var(--meander-ink);} .meander-nav__item.is-active{color:#fff;background:var(--meander-accent);}
  .meander-topcta{text-decoration:none;font-weight:600;font-size:.9rem;color:#fff;background:var(--meander-ink);padding:10px 20px;border-radius:999px;white-space:nowrap;}
  .meander-stage{position:fixed;inset:0;width:100%;height:100vh;height:100dvh;z-index:10;pointer-events:none;container-type:size;}
  .meander-scene{--meander-media-zoom:0.95;position:absolute;inset:0;opacity:0;overflow:hidden;will-change:opacity;}
  .meander-scene__video,.meander-scene__still{position:absolute;top:50%;left:50%;width:100%;height:100%;max-width:none!important;object-fit:cover;object-position:center;transform:translate(-50%,-50%);
    -webkit-mask-image:linear-gradient(to right,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%),linear-gradient(to bottom,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);
    mask-image:linear-gradient(to right,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%),linear-gradient(to bottom,transparent 0,#000 24px,#000 calc(100% - 24px),transparent 100%);
    -webkit-mask-composite:source-in;mask-composite:intersect;}
  @supports (width:1cqw){
    .meander-scene__video,.meander-scene__still{
      --meander-contain-w:min(100cqw,calc(100cqh * 1.7777778));
      --meander-contain-h:min(100cqh,calc(100cqw * 0.5625));
      --meander-cover-w:max(100cqw,calc(100cqh * 1.7777778));
      --meander-cover-h:max(100cqh,calc(100cqw * 0.5625));
      width:min(var(--meander-cover-w),calc(var(--meander-contain-w) * var(--meander-media-zoom)));
      height:min(var(--meander-cover-h),calc(var(--meander-contain-h) * var(--meander-media-zoom)));
    }
  }
  .meander-scene.has-clip .meander-scene__still{opacity:0;} .meander-scene__video{z-index:1;}
  .is-reduced .meander-scene__video{display:none;} .is-reduced .meander-scene.has-clip .meander-scene__still{opacity:1;} .is-reduced .meander-particles{display:none;}
  .meander-copylayer{position:fixed;inset:0;z-index:20;pointer-events:none;}
  .meander-copylayer::before{content:"";position:absolute;inset:0;width:min(52vw,680px);opacity:var(--meander-scrim-op,1);background:linear-gradient(90deg,color-mix(in srgb,var(--meander-bg) 94%,transparent) 0%,color-mix(in srgb,var(--meander-bg) 82%,transparent) 44%,color-mix(in srgb,var(--meander-bg) 42%,transparent) 74%,transparent 100%);}
  .meander-copy{position:absolute;left:clamp(18px,5vw,64px);top:42%;transform:translateY(-50%);width:min(42vw,460px);opacity:0;will-change:opacity,transform;}
  .meander-copy__meta{display:flex;align-items:center;gap:10px;}
  .meander-copy__num{font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:.74rem;letter-spacing:.12em;color:var(--meander-ink-soft);}
  .meander-copy__badge{font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:.66rem;font-weight:700;letter-spacing:.08em;padding:2px 7px;border-radius:4px;background:color-mix(in srgb,var(--meander-accent) 16%,transparent);color:color-mix(in srgb,var(--meander-accent) 70%,var(--meander-ink));border:1px solid color-mix(in srgb,var(--meander-accent) 30%,transparent);}
  .meander-copy__eyebrow{display:block;margin-top:16px;font-family:var(--meander-font-display);font-weight:700;font-size:.8rem;letter-spacing:.16em;text-transform:uppercase;color:color-mix(in srgb,var(--meander-accent) 70%,var(--meander-ink));}
  .meander-copy__title{font-family:var(--meander-font-display);font-weight:700;color:var(--meander-ink);font-size:clamp(1.9rem,4vw,3.3rem);line-height:1.04;margin:10px 0 0;letter-spacing:-.01em;text-shadow:0 2px 20px color-mix(in srgb,var(--meander-bg) 70%,transparent);}
  .meander-copy__body{margin-top:14px;font-size:clamp(.96rem,1.2vw,1.08rem);line-height:1.52;color:color-mix(in srgb,var(--meander-ink) 80%,var(--meander-ink-soft));max-width:42ch;text-shadow:0 1px 12px color-mix(in srgb,var(--meander-bg) 90%,transparent);}
  .meander-copy__tags{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0;padding:0;}
  .meander-copy__tags li{font-size:.78rem;font-weight:600;color:color-mix(in srgb,var(--meander-accent) 70%,#000);padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--meander-accent) 14%,#fff);border:1px solid color-mix(in srgb,var(--meander-accent) 30%,transparent);}
  .meander-copy__cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:8px;margin-top:18px;pointer-events:auto;}
  .meander-card{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:8px;text-decoration:none;background:var(--meander-card-bg,color-mix(in srgb,#fff 94%,transparent));border:1px solid var(--meander-card-border,color-mix(in srgb,var(--meander-ink) 14%,transparent));box-shadow:0 2px 10px color-mix(in srgb,var(--meander-ink) 6%,transparent);color:var(--meander-ink);transition:transform 150ms ease,border-color 150ms ease,background-color 150ms ease;}
  .meander-card:hover{transform:translateY(-2px);border-color:var(--meander-accent);background:var(--meander-card-bg-hover,#fff);}
  .meander-card__top{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
  .meander-card__badge{font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:.62rem;font-weight:700;letter-spacing:.06em;padding:2px 6px;border-radius:3px;background:color-mix(in srgb,var(--meander-accent) 16%,transparent);color:color-mix(in srgb,var(--meander-accent) 72%,var(--meander-ink));}
  .meander-card__label{font-size:.86rem;font-weight:650;line-height:1.25;}
  .meander-card__meta{font-family:var(--font-mono,ui-monospace,Menlo,monospace);font-size:.68rem;color:var(--meander-ink-soft);}
  .meander-copy__cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;pointer-events:auto;}
  .meander-btn{text-decoration:none;font-weight:600;font-size:.92rem;padding:12px 22px;border-radius:999px;transition:transform .2s;}
  .meander-btn--primary{color:#fff;background:var(--meander-ink);} .meander-btn--primary:hover{transform:translateY(-2px);}
  .meander-btn--ghost{color:var(--meander-ink);border:1.5px solid color-mix(in srgb,var(--meander-ink) 25%,transparent);} .meander-btn--ghost:hover{transform:translateY(-2px);}
  .meander-route{position:fixed;right:clamp(14px,2.4vw,30px);top:50%;z-index:40;transform:translateY(-50%);display:flex;flex-direction:column;gap:22px;padding:18px 10px;}
  .meander-route::before{content:"";position:absolute;left:50%;top:22px;bottom:22px;width:2px;transform:translateX(-50%);background:var(--meander-accent);opacity:.28;}
  .meander-route__dot{position:relative;border:0;background:transparent;cursor:pointer;width:14px;height:14px;display:grid;place-items:center;}
  .meander-route__dot i{width:9px;height:9px;border-radius:50%;background:color-mix(in srgb,var(--meander-accent) 40%,transparent);transition:transform .3s,background .3s,box-shadow .3s;}
  .meander-route__dot:hover i{transform:scale(1.25);background:var(--meander-accent);}
  .meander-route__dot.is-active i{background:var(--meander-accent);transform:scale(1.4);box-shadow:0 0 0 5px color-mix(in srgb,var(--meander-accent) 22%,transparent);}
  .meander-route__label{position:absolute;right:24px;top:50%;transform:translateY(-50%) translateX(6px);white-space:nowrap;font-size:.78rem;font-weight:600;color:var(--meander-ink);background:color-mix(in srgb,#fff 85%,transparent);backdrop-filter:blur(6px);padding:5px 11px;border-radius:999px;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;border:1px solid color-mix(in srgb,var(--meander-accent) 14%,transparent);}
  .meander-route__dot:hover .meander-route__label,.meander-route__dot:focus-visible .meander-route__label,.meander-route__dot.is-active .meander-route__label{opacity:1;transform:translateY(-50%) translateX(0);}
  .meander-hint{position:fixed;left:50%;bottom:26px;z-index:30;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:10px;font-size:.76rem;letter-spacing:.14em;text-transform:uppercase;color:var(--meander-ink-soft);transition:opacity .3s;pointer-events:none;}
  .meander-hint i{width:22px;height:34px;border-radius:12px;border:2px solid color-mix(in srgb,var(--meander-ink) 28%,transparent);position:relative;}
  .meander-hint i::after{content:"";position:absolute;left:50%;top:7px;width:4px;height:7px;border-radius:2px;background:var(--meander-accent);transform:translateX(-50%);}
  @keyframes meander-wheel{0%{opacity:0;top:6px}40%{opacity:1}100%{opacity:0;top:17px}}
  .meander-track{position:relative;z-index:1;width:100%;pointer-events:none;}
  @media (max-width:860px){
    .meander-topbar{padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 12px max(12px,env(safe-area-inset-left));gap:8px;}
    .meander-brand{flex:0 1 auto;min-width:0;}
    .meander-brand__name{font-size:1rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
    .meander-topcta{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;min-height:44px;padding:0 16px;font-size:.84rem;}
    .meander-nav{display:none;}
    .meander-copylayer::before{width:100%;height:64%;top:auto;bottom:0;background:linear-gradient(0deg,color-mix(in srgb,var(--meander-bg) 96%,transparent) 12%,color-mix(in srgb,var(--meander-bg) 84%,transparent) 52%,transparent 100%);}
    .meander-copy{left:calc(clamp(16px,4.5vw,28px) + env(safe-area-inset-left));right:calc(36px + env(safe-area-inset-right));top:auto;bottom:calc(clamp(158px,19dvh,192px) + env(safe-area-inset-bottom));transform:none;width:auto;max-width:560px;}
    .meander-copy__title{font-size:clamp(1.7rem,7vw,2.4rem);overflow-wrap:break-word;}
    .meander-copy__body{max-width:none;font-size:clamp(.92rem,3.4vw,1.02rem);}
    .meander-copy__cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:12px;}
    .meander-card{padding:8px 10px;}
    .meander-copy__cta{margin-top:16px;gap:8px;}
    .meander-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;}
    .meander-scene{--meander-media-zoom:1.25;}
    .meander-hint{bottom:calc(74px + env(safe-area-inset-bottom));gap:6px;font-size:.66rem;}
    .meander-hint i{width:18px;height:26px;}
    .meander-route{gap:0;right:0;padding:0 2px;}
    .meander-route__dot{width:44px;height:44px;}
    .meander-route__label{display:none;}
    .meander-topcta,.meander-nav__item,.meander-route__dot,.meander-btn,.meander-card{touch-action:manipulation;}
    /* Guide prelude: header overlays the world on mobile; copy clears the jump action */
    .meander-root--prelude .meander-copy{left:calc(clamp(16px,4.5vw,28px) + env(safe-area-inset-left));right:calc(clamp(16px,4.5vw,28px) + env(safe-area-inset-right));bottom:calc(84px + env(safe-area-inset-bottom));max-width:none;}
    .meander-root--prelude .meander-hint{display:none;}
    .meander-root--prelude .meander-copy__title{font-size:clamp(1.6rem,6.6vw,2.2rem);}
  }
  @media (max-width:860px) and (orientation:portrait){ .meander-scene__video,.meander-scene__still{top:33%;} }
  @media (max-width:860px) and (orientation:landscape){ .meander-scene{--meander-media-zoom:1.1;} }
  @media (max-width:860px) and (orientation:portrait) and (max-height:720px){
    .meander-scene{--meander-media-zoom:1.15;}
    .meander-scene__video,.meander-scene__still{top:23%;}
  }
  @media (max-width:360px){
    .meander-topcta{padding:0 12px;font-size:.78rem;}
    .meander-brand__name{font-size:.92rem;}
  }
  @media (max-width:860px) and (max-height:640px){
    .meander-hint{display:none;}
    .meander-copy{bottom:calc(78px + env(safe-area-inset-bottom));}
    .meander-root--prelude .meander-copy{bottom:calc(78px + env(safe-area-inset-bottom));}
    .meander-root--prelude .meander-copy__eyebrow{margin-top:8px;font-size:.7rem;}
    .meander-root--prelude .meander-copy__title{font-size:clamp(1.4rem,5.8vw,1.9rem);margin-top:6px;line-height:1.06;}
    .meander-root--prelude .meander-copy__body{margin-top:8px;font-size:.88rem;line-height:1.45;}
    .meander-root--prelude .meander-copy__tags{margin-top:10px;gap:6px;}
    .meander-root--prelude .meander-copy__tags li{font-size:.7rem;padding:4px 9px;}
  }
  @media (max-width:860px) and (max-height:600px){
    .meander-root--prelude .meander-copy__title{font-size:clamp(1.3rem,5.4vw,1.7rem);}
    .meander-root--prelude .meander-copy__tags{display:none;}
  }
  @media (max-width:860px) and (max-height:560px){
    /* Landscape phones: compact the route copy so actions clear the top bar */
    .meander-copy{bottom:calc(78px + env(safe-area-inset-bottom));}
    .meander-copy__eyebrow{margin-top:6px;font-size:.68rem;}
    .meander-copy__title{margin-top:6px;font-size:clamp(1.35rem,5.2vw,1.9rem);line-height:1.05;}
    .meander-copy__body{margin-top:8px;font-size:.86rem;line-height:1.42;}
    .meander-copy__tags{display:none;}
    .meander-copy__cards{margin-top:8px;gap:5px;}
    .meander-card{min-height:44px;padding:5px 9px;gap:2px;justify-content:center;}
    .meander-card__label{font-size:.78rem;}
    .meander-card__meta{font-size:.62rem;}
  }
  @media (max-width:860px) and (max-height:370px){
    .meander-copy{bottom:calc(76px + env(safe-area-inset-bottom));}
    .meander-copy__cards{display:none;}
    .meander-copy__title{font-size:clamp(1.15rem,4.6vw,1.45rem);}
    .meander-copy__body{font-size:.8rem;line-height:1.38;}
    .meander-root--prelude .meander-copy__eyebrow,
    .meander-root--prelude .meander-copy__body{display:none;}
    .meander-root--prelude .meander-copy__title{font-size:clamp(1.05rem,4.4vw,1.35rem);}
  }
  @media (hover:none) and (pointer:coarse){
    .meander-route{padding:0 2px;gap:0;right:0;}
    .meander-route__dot{width:44px;height:44px;}
    .meander-btn{padding:0 22px;}
    .meander-topcta{min-height:44px;}
  }
  `;
  const style = existing || document.createElement('style');
  style.id = 'meander-css';
  style.textContent = '@layer meander {\n' + css + '\n}';
  if (!existing) document.head.appendChild(style);
}

if (typeof window !== 'undefined') window.mountMeander = mountMeander;

export { mountMeander };
