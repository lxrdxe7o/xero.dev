import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import LidHeader from '@/components/LidHeader';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { blogPosts, getPublishedPosts } from '@/lib/blogData';
import { extractHeadings } from '@/lib/slugify';
import ArticleToc from './ArticleToc';
import styles from './page.module.css';

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({
    slug: post.slug,
  }));
}

interface BlogPostParams {
  slug: string;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<BlogPostParams>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug && !p.isDraft);

  if (!post) {
    notFound();
  }

  const published = getPublishedPosts();
  const currentIndex = published.findIndex((p) => p.slug === post.slug);
  const nextPost = published[(currentIndex + 1) % published.length];
  const headings = extractHeadings(post.content);

  return (
    <div className={styles.page}>
      <LidHeader sectionTag={`${post.assetId} // GUIDE`} />

      <main className={styles.wrapper}>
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
                <Link key={tag} href={`/lab?tag=${tag}`} className={styles.tag}>
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </header>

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
              <Link href={`/lab/${nextPost.slug}`} className={styles.onwardCard}>
                <div className={styles.onwardCardBody}>
                  <span className={styles.onwardLabel}>NEXT GUIDE · {nextPost.assetId}</span>
                  <h2 className={styles.onwardTitle}>{nextPost.title}</h2>
                  <p className={styles.onwardSub}>
                    {nextPost.readingTime} min read <ArrowRightIcon size={12} />
                  </p>
                </div>
              </Link>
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
          </div>

          <Link href="/lab" className={styles.backDymo}>
            <ArrowLeftIcon size={12} /> BACK TO LAB
          </Link>
        </section>
      </main>
    </div>
  );
}
