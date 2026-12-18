'use client';

import { useEffect, useState } from 'react';
import { ArrowRightIcon } from '@/components/Icons';
import type { BlogPost } from '@/lib/blogData';
import styles from './page.module.css';

interface LabIndexClientProps {
  posts: BlogPost[];
}

export default function LabIndexClient({ posts }: LabIndexClientProps) {
  const [activeTag, setActiveTag] = useState('all');
  const [peeledSlugs, setPeeledSlugs] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const updateTagFromLocation = () => {
      setActiveTag(new URLSearchParams(window.location.search).get('tag') || 'all');
    };

    updateTagFromLocation();
    window.addEventListener('popstate', updateTagFromLocation);
    return () => window.removeEventListener('popstate', updateTagFromLocation);
  }, []);

  const allTags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();

  const filteredPosts =
    activeTag === 'all'
      ? posts
      : posts.filter((post) => post.tags.includes(activeTag));

  const setTagFilter = (tag: string) => {
    const params = new URLSearchParams(window.location.search);
    if (tag === 'all') {
      params.delete('tag');
    } else {
      params.set('tag', tag);
    }
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
    setActiveTag(tag);
  };

  const toggleDraft = (slug: string) => {
    setPeeledSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className={styles.main}>
      <section className={styles.introPlate} aria-label="Lab index header">
        <div className={styles.introTitleWrap}>
          <h1 className={styles.title}>Lab Notes &amp; Ricing Guides</h1>
          <p className={styles.subtitle}>
            Field notes on Arch Linux, Hyprland, KrakenVim, shell workflows, and upcoming build logs.
          </p>
        </div>
        <div className={styles.countMetaWrap}>
          <span className={styles.assetTag}>LAB // GUIDES</span>
          <span className={styles.countReadout}>
            SHOWING {filteredPosts.length} OF {posts.length} ENTRIES
          </span>
        </div>
      </section>

      <div className={styles.filterRow} role="group" aria-label="Filter lab entries by tag">
        <button
          type="button"
          onClick={() => setTagFilter('all')}
          className={`${styles.filterChip} ${activeTag === 'all' ? styles.filterChipActive : ''}`}
          aria-pressed={activeTag === 'all'}
        >
          ALL
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setTagFilter(tag)}
            className={`${styles.filterChip} ${activeTag === tag ? styles.filterChipActive : ''}`}
            aria-pressed={activeTag === tag}
          >
            {tag}
          </button>
        ))}
      </div>

      <section className={styles.list} aria-label="Filtered lab posts">
        {filteredPosts.map((post) => {
          if (post.isDraft) {
            const peeled = Boolean(peeledSlugs[post.slug]);
            return (
              <button
                key={post.slug}
                type="button"
                onClick={() => toggleDraft(post.slug)}
                className={`${styles.postCard} ${styles.draftCard}`}
                data-peeled={peeled ? 'true' : 'false'}
                aria-expanded={peeled}
                aria-label={`Draft post: ${post.title}`}
              >
                <div className={styles.metaCol}>
                  <span className={styles.postAssetId}>{post.assetId}</span>
                  <span>{post.date}</span>
                  <span>{post.readingTime} min</span>
                </div>
                <div className={styles.bodyCol}>
                  <h2 className={styles.postTitle}>{post.title}</h2>
                  <p className={styles.postExcerpt}>{post.excerpt}</p>
                  <div className={styles.tagRow}>
                    {post.tags.map((t) => (
                      <span key={t} className={styles.miniTag}>
                        #{t}
                      </span>
                    ))}
                  </div>
                  {peeled ? (
                    <span className={styles.draftTease}>
                      DRAFT // STAGED — PARTIAL PEEL ONLY (NO DEAD ROUTE)
                    </span>
                  ) : null}
                </div>
                <span className={styles.draftStatus}>COMING SOON</span>
              </button>
            );
          }

          return (
            <a
              key={post.slug}
              href={`/lab/${post.slug}`}
              className={styles.postCard}
            >
              <div className={styles.metaCol}>
                <span className={styles.postAssetId}>{post.assetId}</span>
                <span>{post.date}</span>
                <span>{post.readingTime} min read</span>
              </div>
              <div className={styles.bodyCol}>
                <h2 className={styles.postTitle}>{post.title}</h2>
                <p className={styles.postExcerpt}>{post.excerpt}</p>
                <div className={styles.tagRow}>
                  {post.tags.map((t) => (
                    <span key={t} className={styles.miniTag}>
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
              <span className={styles.readAction}>
                READ <ArrowRightIcon size={12} />
              </span>
            </a>
          );
        })}
      </section>
    </div>
  );
}
