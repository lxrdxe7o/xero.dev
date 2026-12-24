import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from 'react';
import type { BlogPost } from '@/lib/blogData';
import type { GuideWorldAsset } from '@/lib/guideWorlds';
import { loadSceneClip, type ClipHandle, type ClipStatus } from './SplitStage';
import styles from './MeanderGuidePrelude.module.css';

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

interface MeanderGuidePreludeProps {
  post: BlogPost;
  world: GuideWorldAsset;
}

export default function MeanderGuidePrelude({
  post,
  world,
}: MeanderGuidePreludeProps) {
  const prefersReduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const motionEnabled = motionOverride ?? !prefersReduced;
  const [clientReady, setClientReady] = useState(false);
  const [status, setStatus] = useState<ClipStatus>('idle');

  const sectionRef = useRef<HTMLElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const clipHostRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<ClipHandle | null>(null);
  const mountedRef = useRef(true);
  const visibleRef = useRef(true);
  const motionRef = useRef(motionEnabled);
  motionRef.current = motionEnabled;
  const progressRef = useRef(0);

  useEffect(() => {
    setClientReady(true);
  }, []);

  const scrubLatest = useCallback(() => {
    const handle = handleRef.current;
    if (!handle) return;
    if (!motionRef.current || !visibleRef.current || document.hidden) {
      handle.park();
      return;
    }
    handle.scrub(progressRef.current);
  }, []);

  /* Load the contained diorama clip only when scrubbing is enabled and in view. */
  useEffect(() => {
    const osReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia(REDUCE_QUERY).matches;

    handleRef.current?.destroy();
    handleRef.current = null;
    clipHostRef.current?.replaceChildren();

    if (!clientReady || !motionEnabled || (motionOverride === null && osReduced)) {
      setStatus('idle');
      return;
    }

    const controller = new AbortController();
    let cancelled = false;
    setStatus('loading');

    void (async () => {
      const handle = await loadSceneClip(
        { clip: world.clip },
        {
          onFirstDraw: () => {
            if (cancelled || !mountedRef.current) return;
            setStatus('ready');
            scrubLatest();
          },
          onError: () => {
            if (cancelled || !mountedRef.current) return;
            setStatus('error');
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
        if (!controller.signal.aborted) setStatus('error');
        return;
      }
      handleRef.current = handle;
      clipHostRef.current?.replaceChildren(handle.el);
      scrubLatest();
    })();

    return () => {
      cancelled = true;
      controller.abort();
      handleRef.current?.destroy();
      handleRef.current = null;
      clipHostRef.current?.replaceChildren();
    };
  }, [clientReady, motionEnabled, motionOverride, scrubLatest, world.clip]);

  /* Map scroll while the hero leaves the viewport to clip progress. */
  useEffect(() => {
    mountedRef.current = true;
    const section = sectionRef.current;
    if (!section) return;

    const computeProgress = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const top = rect.top + window.scrollY;
      const focus = vh * 0.35;
      const start = Math.max(0, top - focus);
      const end = Math.max(start + 1, top + rect.height - focus);
      const raw = (window.scrollY - start) / (end - start);
      return Math.max(0, Math.min(1, raw));
    };

    const park = () => {
      handleRef.current?.park();
    };

    const applyScroll = () => {
      const progress = computeProgress();
      progressRef.current = progress;
      const fill = progressFillRef.current;
      if (fill) fill.style.transform = `scaleX(${progress.toFixed(4)})`;
      if (motionRef.current && visibleRef.current && !document.hidden) {
        handleRef.current?.scrub(progress);
      } else {
        park();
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

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          visibleRef.current = Boolean(entry?.isIntersecting);
          if (visibleRef.current) schedule();
          else park();
        },
        { threshold: 0.04 }
      );
      observer.observe(section);
    }

    const handleVisibility = () => {
      if (document.hidden) park();
      else schedule();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('visibilitychange', handleVisibility);
    applyScroll();
    void document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      document.removeEventListener('visibilitychange', handleVisibility);
      observer?.disconnect();
      handleRef.current?.destroy();
      handleRef.current = null;
      clipHostRef.current?.replaceChildren();
    };
  }, []);

  const jumpToGuide = () => {
    const sheet = document.getElementById('article-sheet');
    if (!sheet) return;
    sheet.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const statusState =
    !clientReady || !motionEnabled
      ? 'still'
      : status === 'ready'
      ? 'live'
      : status === 'error'
      ? 'still'
      : 'loading';
  const statusLabel =
    statusState === 'live'
      ? 'SCRUBBING'
      : statusState === 'still'
      ? 'STILL'
      : 'LOADING CLIP';

  return (
    <section
      ref={sectionRef}
      className={styles.prelude}
      style={{ '--accent': world.accent } as CSSProperties}
      aria-label={`${world.label} 3D diorama introduction`}
    >
      <div className={styles.intro}>
        <p className={styles.title}>{post.title}</p>
        <p className={styles.metaRow}>
          <span className={styles.assetTag}>{post.assetId}</span>
          <span>
            <time dateTime={post.date}>{post.date}</time> · {post.readingTime} min read
          </span>
        </p>
        <p className={styles.body}>{post.excerpt}</p>
        <ul className={styles.tags} aria-label="Topics">
          {post.tags.slice(0, 3).map((tag) => (
            <li key={tag}>
              <a href={`/lab?tag=${tag}`} className={styles.tag}>
                #{tag}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <button type="button" className={styles.jumpBtn} onClick={jumpToGuide}>
            JUMP TO GUIDE <span aria-hidden="true">↓</span>
          </button>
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
      </div>

      <div className={styles.stageCol}>
        <div className={styles.screen}>
          <div className={styles.frameWrap}>
            <div
              className={styles.frame}
              role="img"
              aria-label={`${world.label} scene preview — ${world.eyebrow}`}
            >
              <img
                src={world.still}
                alt=""
                width={1800}
                height={1012}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className={styles.still}
              />
              <div
                ref={clipHostRef}
                className={`${styles.clipSlot} ${
                  motionEnabled && status === 'ready' ? styles.clipSlotActive : ''
                }`}
              />
              <div className={styles.frameProgress} aria-hidden="true">
                <span ref={progressFillRef} className={styles.progressFill} />
              </div>
            </div>
            <span className={styles.dymoBadge}>{world.badge}</span>
          </div>
          <div className={styles.screenFoot}>
            <div className={styles.descriptorRow}>
              <p className={styles.eyebrow}>{world.eyebrow}</p>
              <span className={styles.status} data-state={statusState} aria-live="polite">
                <span className={styles.statusDot} aria-hidden="true" />
                {statusLabel}
              </span>
            </div>
            <div className={styles.specStrip}>
              <span>1920×1080 · 24 FPS</span>
              <span>{post.assetId} // GUIDE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
