import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { mountMeander } from '@/lib/meander-engine.js';
import type {
  MeanderBrand,
  MeanderInstance,
  MeanderLink,
  MeanderSection,
} from '@/lib/meander-engine';
import { projects } from '@/lib/projects';
import { blogPosts } from '@/lib/blogData';
import { useDhakaClock } from '@/lib/theme';
import { useDialogLightDismiss } from '@/lib/useDialogLightDismiss';
import styles from './MeanderWorldShell.module.css';

export type WorldRoute = '/' | '/about' | '/lab' | '/contact' | '/404';

interface MeanderWorldShellProps {
  sections: MeanderSection[];
  connectors?: Array<string | null>;
  connectorsWebm?: Array<string | null>;
  connectorStills?: Array<string | null>;
  activeRoute: WorldRoute;
  brand?: MeanderBrand;
  cta?: MeanderLink;
  hint?: string;
  nav?: boolean;
  diveScroll?: number;
  connScroll?: number;
  crossfade?: number;
  onTopCtaClick?: () => void;
  extraControls?: ReactNode;
  extraDialogs?: ReactNode;
  onActiveIndexChange?: (index: number) => void;
}

const WORLD_ROUTES: Array<{ route: WorldRoute; label: string }> = [
  { route: '/', label: 'Home /' },
  { route: '/about', label: 'About' },
  { route: '/lab', label: 'The Lab' },
  { route: '/contact', label: 'Contact' },
];

export default function MeanderWorldShell({
  sections,
  connectors,
  connectorsWebm,
  connectorStills,
  activeRoute,
  brand = { name: 'lxrdxe7o.dev', href: '/' },
  cta = { label: 'Read The Lab', href: '/lab' },
  hint = 'scroll to fly in',
  nav = true,
  diveScroll = 1.45,
  connScroll = 1.0,
  crossfade = 0.14,
  onTopCtaClick,
  extraControls,
  extraDialogs,
  onActiveIndexChange,
}: MeanderWorldShellProps) {
  const worldRef = useRef<HTMLElement | null>(null);
  const instanceRef = useRef<MeanderInstance | null>(null);
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [osReduced, setOsReduced] = useState(false);
  const [motionOverride, setMotionOverride] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const clockText = useDhakaClock();

  const onTopCtaRef = useRef(onTopCtaClick);
  const onActiveIndexRef = useRef(onActiveIndexChange);
  useEffect(() => {
    onTopCtaRef.current = onTopCtaClick;
    onActiveIndexRef.current = onActiveIndexChange;
  }, [onTopCtaClick, onActiveIndexChange]);

  useDialogLightDismiss(drawerRef);

  useEffect(() => {
    const el = worldRef.current;
    if (!el) return;

    const world = mountMeander(el, {
      brand,
      cta,
      hint,
      nav,
      particles: false,
      diveScroll,
      connScroll,
      crossfade,
      sections,
      connectors,
      connectorsWebm,
      connectorStills,
      onStateChange: (state) => {
        setActiveIndex(state.activeIndex);
        setOsReduced(state.osReducedMotion);
        setMotionOverride(state.motionOverride);
        onActiveIndexRef.current?.(state.activeIndex);
      },
    });
    instanceRef.current = world;

    const handleTopCta = (e: MouseEvent) => {
      if (!onTopCtaRef.current) return;
      e.preventDefault();
      onTopCtaRef.current();
    };
    const topCtaEl = el.querySelector<HTMLAnchorElement>('.meander-topcta');
    topCtaEl?.addEventListener('click', handleTopCta);

    return () => {
      topCtaEl?.removeEventListener('click', handleTopCta);
      instanceRef.current = null;
      world.destroy();
    };
  }, [
    brand,
    connScroll,
    connectorStills,
    connectors,
    connectorsWebm,
    crossfade,
    cta,
    diveScroll,
    hint,
    nav,
    sections,
  ]);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  useEffect(() => {
    if (sections.length <= 1) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog:modal')) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key >= '1' && e.key <= String(sections.length)) {
        e.preventDefault();
        instanceRef.current?.jumpTo(Number(e.key) - 1);
      } else if (e.key === 'ArrowDown' || e.key === 'j') {
        if (target?.tagName === 'A' || target?.tagName === 'BUTTON') return;
        e.preventDefault();
        instanceRef.current?.jumpTo(Math.min(sections.length - 1, activeIndex + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        if (target?.tagName === 'A' || target?.tagName === 'BUTTON') return;
        e.preventDefault();
        instanceRef.current?.jumpTo(Math.max(0, activeIndex - 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, sections.length]);

  const openDrawer = () => {
    const dialog = drawerRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
  };

  const jumpFromDrawer = (idx: number) => {
    closeDrawer();
    instanceRef.current?.jumpTo(idx);
  };

  const toggleMotionOverride = () => {
    instanceRef.current?.setMotionOverride(!motionOverride);
  };

  const dockClass = (route: WorldRoute) =>
    `${styles.dockLink} ${activeRoute === route ? styles.dockLinkPrimary : ''}`;

  return (
    <>
      <div id="top" />
      <main ref={worldRef} id="world" className={styles.world} />

      <div className={styles.telemetryBar}>
        {extraControls}
        <div className={styles.clockPill} aria-label="Local Dhaka time">
          <span className={styles.clockDot} aria-hidden="true" />
          <span className="tabular-nums">{clockText}</span>
          {sections.length > 1 && (
            <span className={styles.kbdHint} aria-hidden="true">
              · Keys 1–{sections.length}
            </span>
          )}
        </div>
        {(osReduced || !motionOverride) && (
          <button
            type="button"
            className={styles.motionPill}
            onClick={toggleMotionOverride}
          >
            {motionOverride
              ? '3D flight ON · Pause'
              : 'Reduced motion · Enable 3D flight'}
          </button>
        )}
      </div>

      <nav aria-label="Site routes" className={styles.siteDock}>
        <button
          type="button"
          className={styles.dockLink}
          aria-expanded={drawerOpen}
          aria-controls="world-inventory-drawer"
          onClick={openDrawer}
        >
          Index
        </button>
        <a
          href="/"
          className={dockClass('/')}
          aria-current={activeRoute === '/' ? 'page' : undefined}
        >
          Home
        </a>
        <a
          href="/lab"
          className={dockClass('/lab')}
          aria-current={activeRoute === '/lab' ? 'page' : undefined}
        >
          Lab
        </a>
        <a
          href="/about"
          className={dockClass('/about')}
          aria-current={activeRoute === '/about' ? 'page' : undefined}
        >
          About
        </a>
        <a
          href="/contact"
          className={dockClass('/contact')}
          aria-current={activeRoute === '/contact' ? 'page' : undefined}
        >
          Contact
        </a>
        <a
          href="https://github.com/lxrdxe7o"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.dockLink}
        >
          GitHub
        </a>
      </nav>

      <dialog
        ref={drawerRef}
        id="world-inventory-drawer"
        aria-labelledby="world-inventory-title"
        className={styles.drawerDialog}
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className={styles.drawerHeader}>
          <div>
            <h1 id="world-inventory-title" className={styles.drawerTitle}>
              World Inventory
            </h1>
            <span className={styles.drawerSubtitle}>
              {projects.length} repos · {blogPosts.filter((p) => !p.isDraft).length}{' '}
              guides · 3D clay worlds via Google Flow
            </span>
          </div>
          <button
            type="button"
            className={styles.drawerClose}
            onClick={closeDrawer}
          >
            ESC
          </button>
        </div>

        <div className={styles.drawerBody}>
          <section>
            <h2 className={styles.drawerSectionTitle}>Worlds</h2>
            <div className={styles.sceneChips}>
              {WORLD_ROUTES.map((w) => (
                <a
                  key={w.route}
                  href={w.route}
                  className={`${styles.sceneChip} ${
                    w.route === activeRoute ? styles.sceneChipActive : ''
                  }`}
                  aria-current={w.route === activeRoute ? 'page' : undefined}
                >
                  {w.label}
                </a>
              ))}
            </div>
          </section>

          {sections.length > 1 && (
            <section>
              <h2 className={styles.drawerSectionTitle}>Fly to scene</h2>
              <div className={styles.sceneChips}>
                {sections.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`${styles.sceneChip} ${
                      idx === activeIndex ? styles.sceneChipActive : ''
                    }`}
                    onClick={() => jumpFromDrawer(idx)}
                  >
                    {String(idx + 1).padStart(2, '0')} {s.label}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className={styles.drawerSectionTitle}>Repositories</h2>
            <ul className={styles.drawerList}>
              {projects.map((p) => (
                <li
                  key={p.id}
                  className={`${styles.drawerItem} ${styles.drawerItemRepo} ${styles.drawerItemLink}`}
                >
                  <img
                    src={p.dioramaBadge}
                    alt={`${p.name} 3D clay badge`}
                    className={styles.repoThumb}
                    width={44}
                    height={44}
                    loading="lazy"
                    fetchPriority="low"
                  />
                  <div className={styles.repoContent}>
                    <div className={styles.drawerItemTop}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.drawerItemName}
                      >
                        {p.name}
                      </a>
                      <span className={styles.drawerItemBadge}>{p.id}</span>
                    </div>
                    <p className={styles.drawerItemDesc}>{p.tagline}</p>
                    <div className={styles.drawerItemMeta}>
                      <span>{p.stack}</span>
                      {p.docsUrl && (
                        <a
                          href={p.docsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.drawerInlineLink}
                        >
                          Docs ↗
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={styles.drawerSectionTitle}>The Lab</h2>
            <ul className={styles.drawerList}>
              {blogPosts.map((post) => (
                <li key={post.assetId} className={styles.drawerItem}>
                  <div className={styles.drawerItemTop}>
                    {post.isDraft ? (
                      <span className={styles.drawerItemName}>{post.title}</span>
                    ) : (
                      <a
                        href={`/lab/${post.slug}`}
                        className={styles.drawerItemName}
                      >
                        {post.title}
                      </a>
                    )}
                    <span
                      className={`${styles.drawerItemBadge} ${
                        post.isDraft ? styles.drawerItemBadgeDraft : ''
                      }`}
                    >
                      {post.isDraft ? 'DRAFT' : post.assetId}
                    </span>
                  </div>
                  <p className={styles.drawerItemDesc}>{post.excerpt}</p>
                  <div className={styles.drawerItemMeta}>
                    <span>{post.date}</span>
                    <span>{post.readingTime} min read</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </dialog>

      {extraDialogs}
    </>
  );
}
