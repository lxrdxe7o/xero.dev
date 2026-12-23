import { useEffect, useMemo, useRef, useState } from 'react';
import type { BlogPost } from '@/lib/blogData';
import type { GuideWorldAsset } from '@/lib/guideWorlds';
import { mountMeander } from '@/lib/meander-engine.js';
import type { MeanderInstance, MeanderSection } from '@/lib/meander-engine';
import styles from './MeanderGuidePrelude.module.css';

interface MeanderGuidePreludeProps {
  post: BlogPost;
  world: GuideWorldAsset;
}

export default function MeanderGuidePrelude({
  post,
  world,
}: MeanderGuidePreludeProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<MeanderInstance | null>(null);

  const [osReduced, setOsReduced] = useState(false);
  const [motionOverride, setMotionOverride] = useState(true);

  const sections = useMemo<MeanderSection[]>(
    () => [
      {
        id: post.slug,
        label: world.label,
        still: world.still,
        clip: world.clip,
        accent: world.accent,
        scroll: 1.25,
        linger: 0.2,
        badge: world.badge,
        eyebrow: world.eyebrow,
        title: post.title,
        body: post.excerpt,
        tags: post.tags.slice(0, 3),
      },
    ],
    [post, world],
  );

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const instance = mountMeander(el, {
      mode: 'prelude',
      nav: false,
      atmosphere: false,
      particles: false,
      diveScroll: 1.25,
      crossfade: 0.14,
      hint: 'scroll into guide',
      sections,
      connectors: [],
      onStateChange: (state) => {
        setOsReduced(state.osReducedMotion);
        setMotionOverride(state.motionOverride);
      },
    });
    instanceRef.current = instance;

    return () => {
      instanceRef.current = null;
      instance.destroy();
    };
  }, [sections]);

  const jumpToGuide = () => {
    const sheet = document.getElementById('article-sheet');
    if (!sheet) return;
    const reduce = !motionOverride;
    sheet.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const toggleMotionOverride = () => {
    instanceRef.current?.setMotionOverride(!motionOverride);
  };

  return (
    <>
      <section
        className={styles.preludeSection}
        aria-label={`${world.label} 3D diorama introduction`}
      >
        <div ref={hostRef} className={styles.preludeHost} />
        <div className={styles.actionsOverlay}>
          <div className={styles.actionsSticky}>
            {(osReduced || !motionOverride) && (
              <button
                type="button"
                className={styles.motionBtn}
                onClick={toggleMotionOverride}
              >
                {motionOverride
                  ? '3D dive ON · Pause'
                  : 'Reduced motion · Enable 3D dive'}
              </button>
            )}
            <button
              type="button"
              className={styles.jumpBtn}
              onClick={jumpToGuide}
            >
              JUMP TO GUIDE ↓
            </button>
          </div>
        </div>
      </section>

      <div className={styles.hingeRim} aria-hidden="true">
        <img
          src="/assets/plates/lid-hinge-rim.png"
          alt=""
          className={styles.hingeImg}
        />
      </div>
    </>
  );
}
