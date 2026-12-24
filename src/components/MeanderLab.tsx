import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BlogPost } from '@/lib/blogData';
import { DRAFT_TEASER_STILLS, GUIDE_WORLDS } from '@/lib/guideWorlds';
import { useDialogLightDismiss } from '@/lib/useDialogLightDismiss';
import { ArrowRightIcon } from './Icons';
import SplitStage, { type SplitStageScene } from './SplitStage';
import styles from './MeanderLab.module.css';

const SECTIONS: SplitStageScene[] = [
  {
    id: 'lab-atrium',
    label: 'Atrium',
    still: '/meander/assets/lab/lab-atrium.webp',
    clip: '/meander/assets/lab/vid/lab-atrium.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: 'LAB // INDEX',
    badgeTone: 'red',
    eyebrow: 'FIELD NOTES & RICING GUIDES',
    title: 'Four live guides, three drafts.',
    body: 'Step-by-step reproducible setups for Arch + Hyprland, KrakenVim, Nullwave, and Hachi, plus half-peeled drafts in progress.',
    tags: ['4 Published', '3 Staged Drafts'],
    stickers: ['arch', 'hyprland', 'clock', 'dhaka-bangla'],
  },
  {
    id: 'lab-dotfiles',
    label: 'Arch + Hyprland',
    still: '/meander/assets/lab/lab-dotfiles.webp',
    clip: '/meander/assets/lab/vid/lab-dotfiles.mp4',
    accent: 'var(--meander-accent-hyprland)',
    badge: 'LAB-002 // NEW',
    eyebrow: '2026-01-18 // ARCH LINUX & HYPRLAND',
    title: "Xero's Dotfiles on Arch Linux.",
    body: 'Full directory tree, pacman & AUR packages, GNU Stow symlinks, Waybar, Rofi, SwayNC, Kitty, and Zsh setup.',
    tags: ['arch-linux', 'hyprland', 'dotfiles'],
    stickers: ['dotfiles', 'clear-vinyl', 'btw', 'glow'],
    cards: [
      {
        label: 'Read LAB-002 Guide',
        meta: 'Published guide',
        href: '/lab/arch-linux-hyprland-dotfiles',
        badge: 'READ',
      },
      {
        label: 'dotfiles repo',
        meta: 'github.com/lxrdxe7o/dotfiles',
        href: 'https://github.com/lxrdxe7o/dotfiles',
        badge: 'PRJ-004',
        external: true,
      },
    ],
  },
  {
    id: 'lab-krakenvim',
    label: 'KrakenVim',
    still: '/meander/assets/lab/lab-krakenvim.webp',
    clip: '/meander/assets/lab/vid/lab-krakenvim.mp4',
    accent: 'var(--meander-accent-krakenvim)',
    badge: 'LAB-001',
    eyebrow: '2026-01-15 // NEOVIM & LUA',
    title: 'KrakenVim: Zero to IDE.',
    body: '81 lazy-loaded plugins, 232 keymaps, 14 language servers, DAP debugging, 15 themes, and a 93.54ms cold boot.',
    tags: ['neovim', 'lua', 'tools'],
    stickers: ['neovim', 'kuro', 'mikeneko', 'shiro'],
    cards: [
      {
        label: 'Read LAB-001 Guide',
        meta: 'Published guide',
        href: '/lab/my-neovim-setup',
        badge: 'READ',
      },
      {
        label: 'KrakenVim Press',
        meta: 'Documentation site',
        href: 'https://lxrdxe7o.github.io/KrakenVim-Press/',
        badge: 'DOCS',
        external: true,
      },
    ],
  },
  {
    id: 'lab-rust-tuis',
    label: 'Rust TUIs',
    still: '/meander/assets/lab/lab-rust-tuis.webp',
    clip: '/meander/assets/lab/vid/lab-rust-tuis.mp4',
    accent: 'var(--meander-accent-rustbench)',
    badge: 'LAB-003 · LAB-004',
    eyebrow: '2026-12-19 // RUST & RATATUI',
    title: 'Nullwave & Hachi field notes.',
    body: 'Single-binary Spotify TUI over Soloist alongside a 60 FPS D-Bus ASUS Linux control center with audio FFT telemetry.',
    tags: ['rust', 'ratatui', 'spotify', 'asus'],
    stickers: ['hachi', 'tora', 'deaddrop', 'xero-shell'],
    cards: [
      {
        label: 'Nullwave Guide (LAB-003)',
        meta: 'Soloist TUI & CLI',
        href: '/lab/nullwave-cli-spotify-tui',
        badge: 'READ',
      },
      {
        label: 'Hachi Guide (LAB-004)',
        meta: 'ASUS Linux control',
        href: '/lab/hachi-asus-linux-tui',
        badge: 'READ',
      },
    ],
  },
  {
    id: 'lab-drafts',
    label: 'Drafts',
    still: '/meander/assets/lab/lab-drafts.webp',
    clip: '/meander/assets/lab/vid/lab-drafts.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: 'COMING SOON',
    badgeTone: 'red',
    eyebrow: 'LAB-005 · LAB-006 · LAB-007',
    title: 'Half-peeled drafts curing on bench.',
    body: 'xero-shell QML shell, DeadDrop ChaCha20-Poly1305 encryption, and Next-to-Astro migration notes — partial peel only, no dead routes.',
    tags: ['DRAFT // STAGED', 'No dead routes'],
    stickers: ['draft-shell', 'draft-deaddrop', 'clear-vinyl'],
  },
];

export default function MeanderLab({ posts }: { posts: BlogPost[] }) {
  const catalogRef = useRef<HTMLDialogElement | null>(null);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeTag, setActiveTag] = useState('all');
  const [peeledSlugs, setPeeledSlugs] = useState<Record<string, boolean>>({});

  useDialogLightDismiss(catalogRef);

  const openCatalog = useCallback(() => {
    const d = catalogRef.current;
    if (!d || d.open) return;
    d.showModal();
    setCatalogOpen(true);
  }, []);

  const closeCatalog = () => {
    catalogRef.current?.close();
    setCatalogOpen(false);
  };

  useEffect(() => {
    const syncTag = () => {
      const tag = new URLSearchParams(window.location.search).get('tag') || 'all';
      setActiveTag(tag);
      return tag;
    };

    const initialTag = syncTag();
    if (initialTag !== 'all') {
      const d = catalogRef.current;
      if (d && !d.open) {
        d.showModal();
        setCatalogOpen(true);
      }
    }

    window.addEventListener('popstate', syncTag);
    return () => window.removeEventListener('popstate', syncTag);
  }, []);

  const allTags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts],
  );

  const filteredPosts = useMemo(
    () =>
      activeTag === 'all'
        ? posts
        : posts.filter((post) => post.tags.includes(activeTag)),
    [activeTag, posts],
  );

  const setTagFilter = (tag: string) => {
    const params = new URLSearchParams(window.location.search);
    if (tag === 'all') params.delete('tag');
    else params.set('tag', tag);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', nextUrl);
    setActiveTag(tag);
  };

  const toggleDraft = (slug: string) => {
    setPeeledSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <SplitStage
      activeRoute="/lab"
      scenes={SECTIONS}
      specTech="1920×1080 · 24 FPS"
      stageTool={
        <button
          type="button"
          className={styles.actionPill}
          aria-expanded={catalogOpen}
          aria-controls="lab-catalog-dialog"
          onClick={openCatalog}
        >
          Catalog {activeTag !== 'all' ? `· #${activeTag}` : `(${posts.length})`}
        </button>
      }
    >
    <dialog
      ref={catalogRef}
      id="lab-catalog-dialog"
      aria-labelledby="lab-catalog-title"
      className={styles.catalogDialog}
      onClose={() => setCatalogOpen(false)}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className={styles.dialogHeader}>
        <div>
          <span className={styles.dialogTag}>LAB // GUIDES</span>
          <h1 id="lab-catalog-title" className={styles.dialogTitle}>
            Lab Notes &amp; Ricing Guides
          </h1>
          <span className={styles.countReadout}>
            SHOWING {filteredPosts.length} OF {posts.length} ENTRIES
          </span>
        </div>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={closeCatalog}
        >
          ESC
        </button>
      </div>

      <div className={styles.dialogBody}>
        <div
          className={styles.filterRow}
          role="group"
          aria-label="Filter lab entries by tag"
        >
          <button
            type="button"
            onClick={() => setTagFilter('all')}
            className={`${styles.filterChip} ${
              activeTag === 'all' ? styles.filterChipActive : ''
            }`}
            aria-pressed={activeTag === 'all'}
          >
            ALL
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setTagFilter(tag)}
              className={`${styles.filterChip} ${
                activeTag === tag ? styles.filterChipActive : ''
              }`}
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
              const draftStill = DRAFT_TEASER_STILLS[post.slug];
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
                  <div className={styles.metaPlaceholder}>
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
                      <div className={styles.draftTeaseBox}>
                        {draftStill ? (
                          <img
                            src={draftStill}
                            alt={`${post.title} draft diorama preview`}
                            className={styles.draftTeaseImg}
                            width={140}
                            height={79}
                            loading="lazy"
                            fetchPriority="low"
                          />
                        ) : null}
                        <span className={styles.draftTease}>
                          DRAFT // STAGED — PARTIAL PEEL ONLY (NO DEAD ROUTE)
                        </span>
                      </div>
                    ) : null}
                  </div>
                  <span className={styles.draftStatus}>COMING SOON</span>
                </button>
              );
            }

            const guideWorld = GUIDE_WORLDS[post.slug];
            return (
              <a
                key={post.slug}
                href={`/lab/${post.slug}`}
                className={styles.postCard}
              >
                {guideWorld ? (
                  <img
                    src={guideWorld.still}
                    alt={`${post.title} 3D diorama`}
                    className={styles.thumb}
                    width={120}
                    height={68}
                    loading="lazy"
                    fetchPriority="low"
                  />
                ) : (
                  <div className={styles.metaPlaceholder}>
                    <span className={styles.postAssetId}>{post.assetId}</span>
                  </div>
                )}
                <div className={styles.bodyCol}>
                  <div className={styles.titleRow}>
                    <span className={styles.postAssetId}>{post.assetId}</span>
                    <span className={styles.postMetaLine}>
                      {post.date} · {post.readingTime} min read
                    </span>
                  </div>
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
    </dialog>
    </SplitStage>
  );
}
