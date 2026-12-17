'use client';

import { useEffect, useState } from 'react';
import type { TocHeading } from '@/lib/slugify';
import styles from './page.module.css';

interface ArticleTocProps {
  headings: TocHeading[];
  variant: 'mobile' | 'desktop';
}

export default function ArticleToc({ headings, variant }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');

  useEffect(() => {
    if (variant !== 'desktop' || !headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-10% 0px -70% 0px' }
    );

    for (const h of headings) {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings, variant]);

  if (!headings.length) return null;

  if (variant === 'mobile') {
    return (
      <details className={styles.mobileToc}>
        <summary className={styles.mobileTocSummary}>
          CONTENTS ({headings.length})
        </summary>
        <ul className={styles.tocList} style={{ marginTop: '10px' }}>
          {headings.map((h) => (
            <li key={h.id} className={styles.tocItem}>
              <a
                href={`#${h.id}`}
                className={`${styles.tocLink} ${h.level === 3 ? styles.tocSubLink : ''}`}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  return (
    <aside className={styles.tocAside} aria-label="Table of contents">
      <span className={styles.tocHeaderTag}>TOC // SECTIONS</span>
      <ul className={styles.tocList}>
        {headings.map((h) => (
          <li key={h.id} className={styles.tocItem}>
            <a
              href={`#${h.id}`}
              className={`${styles.tocLink} ${h.level === 3 ? styles.tocSubLink : ''} ${
                activeId === h.id ? styles.tocLinkActive : ''
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
