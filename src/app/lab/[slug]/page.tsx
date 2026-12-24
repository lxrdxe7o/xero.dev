import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import LidHeader from '@/components/LidHeader';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import MeanderGuidePrelude from '@/components/MeanderGuidePrelude';
import { getPublishedPosts, type BlogPost } from '@/lib/blogData';
import { getGuideWorld } from '@/lib/guideWorlds';
import { extractHeadings } from '@/lib/slugify';
import ArticleToc from './ArticleToc';
import styles from './page.module.css';

export default function BlogPostPage({ post }: { post: BlogPost }) {
  const published = getPublishedPosts();
  const currentIndex = published.findIndex((p) => p.slug === post.slug);
  const nextPost = published[(currentIndex + 1) % published.length];
  const headings = extractHeadings(post.content);
  const world = getGuideWorld(post.slug);

  return (
    <div className={`${styles.page} ${world ? styles.pageWithPrelude : ''}`}>
      <LidHeader sectionTag={`${post.assetId} // GUIDE`} pathname={`/lab/${post.slug}`} />
      {world ? <MeanderGuidePrelude post={post} world={world} /> : null}

      <main id="article-sheet" className={styles.wrapper}>
        {world ? null : (
        <header className={styles.titlePlate}>
          <div className={styles.titlePlateInner}>
            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.plateMetaRow}>
              <span className={styles.assetTag}>{post.assetId}</span>
              <span className={styles.dateAndRead}>
                <time dateTime={post.date}>{post.date}</time> · {post.readingTime} min read
              </span>
            </div>
            <p className={styles.excerpt}>{post.excerpt}</p>
            <div className={styles.tagRow}>
              {post.tags.map((tag) => (
                <a key={tag} href={`/lab?tag=${tag}`} className={styles.tag}>
                  #{tag}
                </a>
              ))}
            </div>
          </div>
        </header>
        )}

        <article className={styles.articleLayout}>
          <div className={styles.articleColumn}>
            <ArticleToc headings={headings} variant="mobile" />
            <MarkdownRenderer content={post.content} />
          </div>
          <ArticleToc headings={headings} variant="desktop" />
        </article>

        <section className={styles.onwardSection} aria-label="Continue reading">
          <div className={styles.onwardGrid}>
            {nextPost && nextPost.slug !== post.slug ? (
              <a href={`/lab/${nextPost.slug}`} className={styles.onwardCard}>
                <div className={styles.onwardCardBody}>
                  <span className={styles.onwardLabel}>NEXT GUIDE · {nextPost.assetId}</span>
                  <h2 className={styles.onwardTitle}>{nextPost.title}</h2>
                  <p className={styles.onwardSub}>
                    {nextPost.readingTime} min read <ArrowRightIcon size={12} />
                  </p>
                </div>
              </a>
            ) : null}

            {post.relatedRepo ? (
              <a
                href={post.relatedRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.onwardCard}
              >
                <img
                  src={post.relatedRepo.plate}
                  alt={`${post.relatedRepo.name} sticker`}
                  className={styles.repoThumb}
                  width={48}
                  height={48}
                />
                <div className={styles.onwardCardBody}>
                  <span className={styles.onwardLabel}>RELATED REPO</span>
                  <h2 className={styles.onwardTitle}>
                    {post.relatedRepo.name} <ArrowUpRightIcon size={13} />
                  </h2>
                  <p className={styles.onwardSub}>{post.relatedRepo.tagline}</p>
                </div>
              </a>
            ) : null}

            {post.relatedRepo?.docsUrl ? (
              <a
                href={post.relatedRepo.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.onwardCard}
              >
                <div className={styles.onwardCardBody}>
                  <span className={styles.onwardLabel}>DOCUMENTATION SITE</span>
                  <h2 className={styles.onwardTitle}>
                    {post.relatedRepo.docsLabel ?? `${post.relatedRepo.name} Docs`}{' '}
                    <ArrowUpRightIcon size={13} />
                  </h2>
                  <p className={styles.onwardSub}>
                    {post.relatedRepo.docsDescription ??
                      'Setup, configuration, keymaps, plugins & troubleshooting'}
                  </p>
                </div>
              </a>
            ) : null}
          </div>

          <a href="/lab" className={styles.backDymo}>
            <ArrowLeftIcon size={12} /> BACK TO LAB
          </a>
        </section>
      </main>
    </div>
  );
}
