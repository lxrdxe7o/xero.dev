import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import { canUseWebCodecs, createScrubber } from '@/lib/meander-scrubber.js';
import { useDhakaClock, useLidTheme } from '@/lib/theme';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import styles from './MeanderPortfolio.module.css';

const BRAND = { name: 'lxrdxe7o.dev', href: '#top' };

type HomeCard = {
  label: string;
  meta: string;
  href: string;
  badge: string;
  external?: boolean;
};

type HomeScene = {
  id: string;
  label: string;
  still: string;
  clip: string;
  accent: string;
  badge: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  cards: HomeCard[];
  cta?: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
};

const SECTIONS: HomeScene[] = [
  {
    id: 'lid',
    label: 'The Lid',
    still: '/meander/assets/lid.webp',
    clip: '/meander/assets/vid/lid.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: '00 // HOME',
    eyebrow: 'DHAKA // ARCH & HYPRLAND WORKSHOP',
    title: "Hey, I'm xero.",
    body: 'Linux enthusiast in Dhaka building Rust terminal tools, Hyprland setups, and reproducible field guides.',
    tags: ['Arch Linux', 'Rust', 'Dhaka'],
    cards: [
      { label: 'About xero', meta: 'Specs & stack', href: '/about', badge: 'SPEC' },
      { label: 'Contact', meta: 'Email & GitHub', href: '/contact', badge: 'PING' },
    ],
  },
  {
    id: 'hyprland',
    label: 'Hyprland',
    still: '/meander/assets/hyprland.webp',
    clip: '/meander/assets/vid/hyprland.mp4',
    accent: 'var(--meander-accent-hyprland)',
    badge: 'WAYLAND',
    eyebrow: 'DOTFILES & XERO-SHELL',
    title: 'Tiled Wayland from bare metal.',
    body: 'GNU Stow-managed Arch + Hyprland dotfiles paired with xero-shell, a golden-noir desktop shell in pure QML.',
    tags: ['Hyprland', 'GNU Stow', 'QML'],
    cards: [
      {
        label: 'dotfiles',
        meta: 'arch · hyprland · gnu-stow',
        href: 'https://github.com/lxrdxe7o/dotfiles',
        badge: 'PRJ-004',
        external: true,
      },
      {
        label: 'xero-shell',
        meta: 'qml · quickshell · wayland',
        href: 'https://github.com/lxrdxe7o/xero-shell',
        badge: 'PRJ-005',
        external: true,
      },
      {
        label: 'Arch + Hyprland Guide',
        meta: '12 min read',
        href: '/lab/arch-linux-hyprland-dotfiles',
        badge: 'LAB-002',
      },
    ],
  },
  {
    id: 'krakenvim',
    label: 'KrakenVim',
    still: '/meander/assets/krakenvim.webp',
    clip: '/meander/assets/vid/krakenvim.mp4',
    accent: 'var(--meander-accent-krakenvim)',
    badge: '93.54ms BOOT',
    eyebrow: 'KRAKENVIM // PURE-LUA IDE',
    title: '81 plugins, 93.54ms cold boot.',
    body: 'A handcrafted pure-Lua Neovim setup with 232 keymaps, documented end-to-end in KrakenVim Press.',
    tags: ['Neovim', 'Lua', 'lazy.nvim'],
    cards: [
      {
        label: 'KrakenVim',
        meta: 'lua · neovim · lazy.nvim',
        href: 'https://github.com/lxrdxe7o/KrakenVim',
        badge: 'PRJ-003',
        external: true,
      },
      {
        label: 'KrakenVim Press',
        meta: 'Full field manual',
        href: 'https://lxrdxe7o.github.io/KrakenVim-Press/',
        badge: 'DOCS',
        external: true,
      },
      {
        label: 'Zero to IDE Guide',
        meta: '18 min read',
        href: '/lab/my-neovim-setup',
        badge: 'LAB-001',
      },
    ],
  },
  {
    id: 'rustbench',
    label: 'Rust Tools',
    still: '/meander/assets/rustbench.webp',
    clip: '/meander/assets/vid/rustbench.mp4',
    accent: 'var(--meander-accent-rustbench)',
    badge: 'RATATUI',
    eyebrow: 'HACHI & NULLWAVE-CLI',
    title: 'Fast Rust tools for the terminal.',
    body: '60 FPS ASUS Linux hardware telemetry in hachi alongside nullwave-cli, a single-binary Spotify TUI.',
    tags: ['Rust', 'Ratatui', 'asusd'],
    cards: [
      {
        label: 'hachi',
        meta: 'rust · ratatui · asusd',
        href: 'https://github.com/lxrdxe7o/hachi',
        badge: 'PRJ-001',
        external: true,
      },
      {
        label: 'Hachi Guide',
        meta: 'ASUS Linux control',
        href: '/lab/hachi-asus-linux-tui',
        badge: 'LAB-004',
      },
      {
        label: 'nullwave-cli',
        meta: 'rust · ratatui · spotify',
        href: 'https://github.com/lxrdxe7o/nullwave-cli',
        badge: 'PRJ-002',
        external: true,
      },
      {
        label: 'Nullwave Guide',
        meta: 'Soloist TUI & CLI',
        href: '/lab/nullwave-cli-spotify-tui',
        badge: 'LAB-003',
      },
    ],
  },
  {
    id: 'finale',
    label: 'The Lab',
    still: '/meander/assets/finale.webp',
    clip: '/meander/assets/vid/finale.mp4',
    accent: 'var(--meander-accent-finale)',
    badge: 'ARCHIVE',
    eyebrow: 'DEADDROP & THE LAB',
    title: 'Read the guides, steal the configs.',
    body: 'Client-side encrypted DeadDrop, open dotfiles, and step-by-step Linux guides ready to clone or run.',
    tags: ['DeadDrop', 'Open Source', 'The Lab'],
    cards: [
      {
        label: 'DeadDrop',
        meta: 'ChaCha20-Poly1305 E2EE',
        href: 'https://github.com/lxrdxe7o/DeadDrop',
        badge: 'PRJ-006',
        external: true,
      },
      {
        label: 'All Published Guides',
        meta: '4 guides in The Lab',
        href: '/lab',
        badge: 'THE LAB',
      },
    ],
    cta: {
      primary: { label: 'Explore The Lab', href: '/lab' },
      secondary: {
        label: 'GitHub · lxrdxe7o',
        href: 'https://github.com/lxrdxe7o',
      },
    },
  },
];

type ClipStatus = 'idle' | 'loading' | 'ready' | 'error';

type ClipHandle = {
  el: HTMLCanvasElement | HTMLVideoElement;
  scrub: (target: number) => void;
  park: () => void;
  destroy: () => void;
};

type ClipCallbacks = {
  onFirstDraw: () => void;
  onError: () => void;
};

const MAX_CACHED_CLIPS = 2;
const COMPACT_BREAKPOINT = 960;
const FOCUS_DESKTOP = 0.5;
const FOCUS_COMPACT = 0.6;
const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCE_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function videoFallback(
  src: string,
  callbacks: ClipCallbacks,
  signal: AbortSignal
): Promise<ClipHandle | null> {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve(null);
      return;
    }

    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';
    video.setAttribute('aria-hidden', 'true');
    video.style.opacity = '0';

    let duration = 0;
    let settled = false;
    let destroyed = false;
    let firstShown = false;
    let pendingTarget = -1;
    let timer = 0;

    const cleanup = () => {
      window.clearTimeout(timer);
      signal.removeEventListener('abort', handleAbort);
      video.removeEventListener('loadedmetadata', handleMetadata);
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('error', handleError);
    };

    const teardownVideo = () => {
      try {
        video.pause();
        video.removeAttribute('src');
        video.load();
      } catch {}
    };

    const handleAbort = () => {
      if (settled) return;
      settled = true;
      cleanup();
      teardownVideo();
      resolve(null);
    };

    const handleError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      teardownVideo();
      resolve(null);
    };

    const handleMetadata = () => {
      const value = video.duration;
      duration = Number.isFinite(value) && value > 0 ? value : 8;
      try {
        video.currentTime = Math.min(0.001, duration * 0.5);
      } catch {
        /* ignore */
      }
    };

    const handleLoadedData = () => {
      if (settled || firstShown) return;
      try {
        if (video.currentTime > 0) video.currentTime = 0.01;
      } catch {}
    };

    const showFirstFrame = () => {
      if (firstShown || signal.aborted || destroyed) return;
      firstShown = true;
      video.style.opacity = '1';
      callbacks.onFirstDraw();
    };

    const buildHandle = (): ClipHandle => ({
      el: video,
      scrub(target: number) {
        if (destroyed || !duration) return;
        const clamped = Math.max(0, Math.min(1, Number(target) || 0));
        const time = Math.min(
          Math.max(0.001, duration - 0.04),
          Math.max(0.001, clamped * duration)
        );
        if (video.seeking) {
          pendingTarget = time;
          return;
        }
        try {
          video.currentTime = time;
        } catch {}
      },
      park() {
        if (destroyed) return;
        try {
          video.pause();
        } catch {}
      },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        cleanup();
        teardownVideo();
      },
    });

    const handleSeeked = () => {
      if (destroyed) return;
      if (!settled) {
        if (!duration) return;
        settled = true;
        cleanup();
        showFirstFrame();
        resolve(buildHandle());
      }
      if (pendingTarget >= 0) {
        const next = pendingTarget;
        pendingTarget = -1;
        try {
          video.currentTime = next;
        } catch {}
      }
    };

    timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      teardownVideo();
      resolve(null);
    }, 9000);

    signal.addEventListener('abort', handleAbort);
    video.addEventListener('loadedmetadata', handleMetadata);
    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('seeked', handleSeeked, { once: false });
    video.addEventListener('error', handleError);
    video.src = src;
    video.load();
  });
}

async function loadSceneClip(
  scene: HomeScene,
  callbacks: ClipCallbacks,
  signal: AbortSignal
): Promise<ClipHandle | null> {
  if (canUseWebCodecs()) {
    let failed = false;
    try {
      const response = await fetch(scene.clip, { signal });
      if (!response.ok) throw new Error(`Clip request failed: ${response.status}`);
      const buffer = await response.arrayBuffer();
      if (signal.aborted) return null;
      const scrubber = await createScrubber(buffer, {
        onFirstDraw: () => {
          if (!signal.aborted) callbacks.onFirstDraw();
        },
        onError: () => {
          failed = true;
          if (!signal.aborted) callbacks.onError();
        },
      });
      if (signal.aborted) {
        scrubber?.destroy();
        return null;
      }
      if (scrubber && !failed) {
        scrubber.canvas.setAttribute('aria-hidden', 'true');
        return {
          el: scrubber.canvas,
          scrub: scrubber.scrub,
          park: scrubber.park,
          destroy: scrubber.destroy,
        };
      }
      scrubber?.destroy();
    } catch {
      if (signal.aborted) return null;
    }
  }
  return videoFallback(scene.clip, callbacks, signal);
}

function padIndex(value: number) {
  return String(value + 1).padStart(2, '0');
}

export default function MeanderPortfolio() {
  const { isDark, toggleTheme } = useLidTheme();
  const clock = useDhakaClock();
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const motionEnabled = motionOverride ?? !prefersReduced;
  const [clientReady, setClientReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statuses, setStatuses] = useState<Record<string, ClipStatus>>({});

  const activeScene = SECTIONS[activeIndex] ?? SECTIONS[0];
  const activeStatus: ClipStatus = statuses[activeScene.id] ?? 'idle';

  const pageRef = useRef<HTMLDivElement>(null);
  const stageColRef = useRef<HTMLElement>(null);
  const stageStickyRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const clipSlotsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const scrubbersRef = useRef<Map<string, ClipHandle>>(new Map());
  const cacheOrderRef = useRef<string[]>([]);
  const mountedRef = useRef(true);
  const motionRef = useRef(motionEnabled);
  const activeRef = useRef(0);
  const stageVisibleRef = useRef(true);
  const latestRef = useRef({ active: 0, progress: 0 });

  motionRef.current = motionEnabled;

  const setSceneStatus = useCallback((id: string, status: ClipStatus) => {
    setStatuses((prev) => (prev[id] === status ? prev : { ...prev, [id]: status }));
  }, []);

  const failClip = useCallback(
    (id: string) => {
      const handle = scrubbersRef.current.get(id);
      if (handle) {
        handle.destroy();
        handle.el.remove();
        scrubbersRef.current.delete(id);
      }
      cacheOrderRef.current = cacheOrderRef.current.filter((item) => item !== id);
      setSceneStatus(id, 'error');
    },
    [setSceneStatus]
  );

  const rememberClip = useCallback((id: string, handle: ClipHandle) => {
    const map = scrubbersRef.current;
    if (map.has(id)) {
      handle.destroy();
      handle.el.remove();
      return;
    }
    map.set(id, handle);
    const slot = clipSlotsRef.current[id];
    if (slot) slot.replaceChildren(handle.el);
    cacheOrderRef.current = [...cacheOrderRef.current.filter((item) => item !== id), id];

    while (cacheOrderRef.current.length > MAX_CACHED_CLIPS) {
      const evictId = cacheOrderRef.current[0];
      if (evictId === id) break;
      const evicted = map.get(evictId);
      if (evicted) {
        evicted.destroy();
        evicted.el.remove();
        map.delete(evictId);
      }
      cacheOrderRef.current = cacheOrderRef.current.slice(1);
      setSceneStatus(evictId, 'idle');
    }
  }, [setSceneStatus]);

  const scrubLatest = useCallback(() => {
    const latest = latestRef.current;
    const scene = SECTIONS[latest.active];
    if (!scene) return;
    const handle = scrubbersRef.current.get(scene.id);
    if (!handle) return;
    if (!motionRef.current || !stageVisibleRef.current || document.hidden) {
      handle.park();
      return;
    }
    handle.scrub(latest.progress);
  }, []);

  const jumpToScene = useCallback(
    (index: number) => {
      const target = sectionRefs.current[index];
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    [prefersReduced]
  );

  /* Scroll observer: maps document scroll to scene index + 0..1 scrub progress. */
  useEffect(() => {
    mountedRef.current = true;

    const computeScrollState = () => {
      const elements = sectionRefs.current;
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const compact = window.innerWidth <= COMPACT_BREAKPOINT;
      const focusOffset = vh * (compact ? FOCUS_COMPACT : FOCUS_DESKTOP);
      const tops = elements.map((el) => (el ? el.getBoundingClientRect().top + scrollY : 0));
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - vh);

      let active = 0;
      for (let i = 0; i < tops.length; i += 1) {
        const start = Math.max(0, tops[i] - focusOffset);
        if (scrollY + 0.5 >= start) active = i;
      }

      const start = Math.max(0, (tops[active] ?? 0) - focusOffset);
      const nextTop = tops[active + 1];
      let end = nextTop === undefined ? maxScroll : Math.max(0, nextTop - focusOffset);
      if (end <= start) end = start + 1;
      const raw = (scrollY - start) / (end - start);
      const progress = Math.max(0, Math.min(1, raw));
      return { active, progress };
    };

    const applyScroll = () => {
      const next = computeScrollState();
      latestRef.current = next;
      const fill = progressFillRef.current;
      if (fill) fill.style.transform = `scaleX(${next.progress.toFixed(4)})`;
      if (next.active !== activeRef.current) {
        activeRef.current = next.active;
        setActiveIndex(next.active);
      }
      if (motionRef.current && stageVisibleRef.current && !document.hidden) {
        const handle = scrubbersRef.current.get(SECTIONS[next.active].id);
        if (handle) handle.scrub(next.progress);
      }
    };

    let rafId = 0;
    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyScroll();
      });
    };

    const parkAll = () => {
      for (const handle of scrubbersRef.current.values()) handle.park();
    };

    const handleVisibility = () => {
      if (document.hidden) parkAll();
      else schedule();
    };

    const observer =
      typeof IntersectionObserver === 'function' && stageStickyRef.current
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              const visible = entry ? entry.isIntersecting : true;
              if (visible === stageVisibleRef.current) return;
              stageVisibleRef.current = visible;
              if (visible) schedule();
              else parkAll();
            },
            { threshold: 0.01 }
          )
        : null;
    if (observer && stageStickyRef.current) observer.observe(stageStickyRef.current);

    const measureStage = () => {
      const el = stageColRef.current;
      const page = pageRef.current;
      if (!el || !page) return;
      const height = Math.round(el.getBoundingClientRect().height);
      page.style.setProperty('--stage-h', `${Math.max(0, height)}px`);
    };

    const resizeObserver =
      typeof ResizeObserver === 'function' && stageColRef.current
        ? new ResizeObserver(() => {
            measureStage();
            schedule();
          })
        : null;
    if (resizeObserver && stageColRef.current) resizeObserver.observe(stageColRef.current);

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);

    measureStage();
    applyScroll();

    const fonts = document.fonts;
    if (fonts && fonts.ready) {
      fonts.ready
        .then(() => {
          if (!mountedRef.current) return;
          measureStage();
          schedule();
        })
        .catch(() => {});
    }

    return () => {
      mountedRef.current = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('load', schedule);
      observer?.disconnect();
      resizeObserver?.disconnect();
      for (const handle of scrubbersRef.current.values()) handle.destroy();
      scrubbersRef.current.clear();
      cacheOrderRef.current = [];
      for (const slot of Object.values(clipSlotsRef.current)) slot?.replaceChildren();
    };
  }, []);

  /* Clip loader: fetch only the active scene, keep at most two scrubbers cached. */
  useEffect(() => {
    setClientReady(true);
  }, []);

  useEffect(() => {
    const osReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!clientReady || !motionEnabled || (motionOverride === null && osReduced)) {
      for (const handle of scrubbersRef.current.values()) handle.park();
      return;
    }
    const scene = SECTIONS[activeIndex];
    if (!scene) return;
    const id = scene.id;

    const cached = scrubbersRef.current.get(id);
    if (cached) {
      cacheOrderRef.current = [...cacheOrderRef.current.filter((item) => item !== id), id];
      scrubLatest();
      return;
    }

    const controller = new AbortController();
    let cancelled = false;
    setSceneStatus(id, 'loading');

    void (async () => {
      const handle = await loadSceneClip(
        scene,
        {
          onFirstDraw: () => {
            if (cancelled || !mountedRef.current) return;
            setSceneStatus(id, 'ready');
            scrubLatest();
          },
          onError: () => {
            if (cancelled || !mountedRef.current) return;
            failClip(id);
          },
        },
        controller.signal
      );

      if (cancelled || !mountedRef.current) {
        if (handle) {
          handle.destroy();
          handle.el.remove();
        }
        return;
      }
      if (!handle) {
        if (!controller.signal.aborted) failClip(id);
        return;
      }
      if (scrubbersRef.current.has(id)) {
        handle.destroy();
        handle.el.remove();
        return;
      }
      rememberClip(id, handle);
      scrubLatest();
    })();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [
    activeIndex,
    motionEnabled,
    motionOverride,
    clientReady,
    failClip,
    rememberClip,
    scrubLatest,
    setSceneStatus,
  ]);

  /* Digit keys 1–5 jump between scenes, matching the index tabs. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))
      ) {
        return;
      }
      if (!/^[1-9]$/.test(event.key)) return;
      const index = Number(event.key) - 1;
      if (index < 0 || index >= SECTIONS.length) return;
      event.preventDefault();
      jumpToScene(index);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [jumpToScene]);

  const statusState =
    !clientReady || !motionEnabled
      ? 'still'
      : activeStatus === 'ready'
      ? 'live'
      : activeStatus === 'error'
      ? 'still'
      : 'loading';
  const statusLabel =
    statusState === 'live' ? 'SCRUBBING' : statusState === 'still' ? 'STILL' : 'LOADING CLIP';
  const dymoTone =
    activeScene.id === 'lid' || activeScene.id === 'finale' ? 'red' : 'black';

  return (
    <div
      id="top"
      ref={pageRef}
      className={styles.page}
      style={{ '--accent': activeScene.accent } as CSSProperties}
    >
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <a
            href={BRAND.href}
            className={styles.wordmark}
            aria-label={`${BRAND.name} — back to top`}
          >
            {BRAND.name}
          </a>

          <nav className={styles.nav} aria-label="Primary">
            <a href="#top" className={`${styles.navTape} ${styles.navTapeActive}`} aria-current="page">
              Home
            </a>
            <a href="/lab" className={styles.navTape}>
              Lab
            </a>
            <a href="/about" className={styles.navTape}>
              About
            </a>
            <a href="/contact" className={styles.navTape}>
              Contact
            </a>
            <a
              href="https://github.com/lxrdxe7o"
              className={styles.navTape}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>

          <div className={styles.topActions}>
            <span className={styles.clock}>{clock}</span>
            <button
              type="button"
              className={styles.themeToggle}
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light lid theme' : 'Switch to dark lid theme'}
              aria-pressed={isDark}
            >
              <span className={styles.themePip} aria-hidden="true" />
              {isDark ? 'Light lid' : 'Dark lid'}
            </button>
          </div>
        </div>
        <div className={styles.rim} aria-hidden="true">
          <img src="/assets/plates/lid-hinge-rim.png" alt="" />
        </div>
      </header>

      <main className={styles.layout}>
        <aside className={styles.stageCol} ref={stageColRef} aria-label="Scene screen">
          <div className={styles.stageSticky} ref={stageStickyRef}>
            <div className={styles.screen}>
              <div className={styles.frameWrap}>
                <div
                  className={styles.frame}
                  role="img"
                  aria-label={`${activeScene.label} scene preview — ${activeScene.eyebrow}`}
                >
                  {SECTIONS.map((scene, index) => (
                    <img
                      key={scene.id}
                      src={scene.still}
                      alt=""
                      width={1800}
                      height={1012}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      fetchPriority={index === 0 ? 'high' : 'low'}
                      decoding="async"
                      draggable={false}
                      className={`${styles.still} ${index === activeIndex ? styles.stillActive : ''}`}
                    />
                  ))}
                  {SECTIONS.map((scene, index) => (
                    <div
                      key={scene.id}
                      ref={(el) => {
                        clipSlotsRef.current[scene.id] = el;
                      }}
                      className={`${styles.clipSlot} ${
                        motionEnabled && index === activeIndex ? styles.clipSlotActive : ''
                      }`}
                    />
                  ))}
                  <div className={styles.frameProgress} aria-hidden="true">
                    <span className={styles.progressFill} ref={progressFillRef} />
                  </div>
                </div>
                <span className={styles.dymoBadge} data-tone={dymoTone}>
                  {activeScene.badge}
                </span>
                <span className={styles.counter} aria-hidden="true">
                  <span>{padIndex(activeIndex)}</span>
                  <span className={styles.counterDivider}>/</span>
                  <span>{padIndex(SECTIONS.length - 1)}</span>
                </span>
              </div>

              <div className={styles.screenFoot}>
                <div className={styles.descriptorRow}>
                  <p className={styles.eyebrow}>{activeScene.eyebrow}</p>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={motionEnabled}
                    className={styles.motionButton}
                    onClick={() => setMotionOverride(!motionEnabled)}
                    title={
                      motionEnabled
                        ? 'Pause clip scrubbing and hold the still frame'
                        : 'Scrub the clip as you scroll'
                    }
                  >
                    <span className={styles.motionTrack} aria-hidden="true">
                      <span className={styles.motionThumb} />
                    </span>
                    <span>Scrub clips</span>
                  </button>
                </div>
                <div className={styles.specStrip}>
                  <span className={styles.specTech}>1280×720 · 24 FPS</span>
                  <span className={styles.status} data-state={statusState} aria-live="polite">
                    <span className={styles.statusDot} aria-hidden="true" />
                    {statusLabel}
                  </span>
                </div>
              </div>
            </div>

            <nav className={styles.sceneIndex} aria-label="Jump to scene">
              {SECTIONS.map((scene, index) => (
                <button
                  key={scene.id}
                  type="button"
                  className={`${styles.sceneTab} ${
                    index === activeIndex ? styles.sceneTabActive : ''
                  }`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  aria-label={`Scene ${padIndex(index)}: ${scene.label}`}
                  onClick={() => jumpToScene(index)}
                >
                  <span className={styles.tabNum}>{padIndex(index)}</span>
                  <span className={styles.tabLabel}>{scene.label}</span>
                </button>
              ))}
            </nav>

            <p className={styles.stageHint}>
              <span>Scroll to scrub the active scene</span>
              <span className={styles.stageKeys}>Keys 1–{SECTIONS.length}</span>
            </p>
          </div>
        </aside>

        <div className={styles.editorial}>
          {SECTIONS.map((scene, index) => {
            const HeadingTag = index === 0 ? 'h1' : 'h2';
            const isLastOddCard =
              scene.cards.length % 2 === 1 && scene.cards.length > 1;
            return (
              <section
                key={scene.id}
                id={scene.id}
                ref={(el) => {
                  sectionRefs.current[index] = el;
                }}
                className={styles.scene}
                aria-labelledby={`${scene.id}-title`}
              >
                <HeadingTag id={`${scene.id}-title`} className={styles.sceneTitle}>
                  {scene.title}
                </HeadingTag>
                <p className={styles.sceneBody}>{scene.body}</p>

                <ul className={styles.tags} aria-label="Topics">
                  {scene.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <ul className={styles.cards}>
                  {scene.cards.map((card, cardIndex) => {
                    const isProject = /^PRJ-/.test(card.badge);
                    const wide = isLastOddCard && cardIndex === scene.cards.length - 1;
                    return (
                      <li
                        key={card.href}
                        className={`${styles.cardItem} ${wide ? styles.cardWide : ''}`}
                      >
                        <a
                          href={card.href}
                          className={styles.card}
                          data-external={card.external ? 'true' : undefined}
                          {...(card.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          <span className={styles.cardTop}>
                            <span
                              className={styles.cardBadge}
                              data-kind={isProject ? 'project' : 'note'}
                            >
                              {card.badge}
                            </span>
                            {card.external ? (
                              <ArrowUpRightIcon className={styles.cardIcon} size={14} />
                            ) : (
                              <ArrowRightIcon className={styles.cardIcon} size={14} />
                            )}
                          </span>
                          <span className={styles.cardLabel}>{card.label}</span>
                          <span className={styles.cardMeta}>{card.meta}</span>
                          {card.external ? (
                            <span className="sr-only"> (opens in a new tab)</span>
                          ) : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>

                {scene.cta ? (
                  <div className={styles.ctaRow}>
                    <a href={scene.cta.primary.href} className={styles.ctaPrimary}>
                      {scene.cta.primary.label}
                      <ArrowRightIcon size={16} />
                    </a>
                    <a
                      href={scene.cta.secondary.href}
                      className={styles.ctaSecondary}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {scene.cta.secondary.label}
                      <ArrowUpRightIcon size={13} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerRim} aria-hidden="true">
          <img src="/assets/plates/lid-hinge-rim.png" alt="" loading="lazy" />
        </div>
        <div className={styles.footerInner}>
          <a href={BRAND.href} className={styles.footerBrand}>
            {BRAND.name}
          </a>
          <nav className={styles.footerNav} aria-label="Footer">
            <a href="#top">Home</a>
            <a href="/lab">The Lab</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="https://github.com/lxrdxe7o" target="_blank" rel="noopener noreferrer">
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </nav>
          <span className={styles.footerClock}>{clock}</span>
        </div>
      </footer>
    </div>
  );
}
