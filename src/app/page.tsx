'use client';

import { useState } from 'react';
import DymoButton from '@/components/DymoButton';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import { projects } from '@/lib/projects';
import { getPublishedPosts, getDraftPosts } from '@/lib/blogData';
import { useDhakaClock, useLidTheme } from '@/lib/theme';
import styles from './HomeHero.module.css';

interface DraftStickerSpec {
  id: 'rust' | 'docker';
  tag: string;
  title: string;
  teaseNote: string;
  plateSrc: string;
  plateRegion: string;
  textRegion: string;
}

const DRAFT_STICKERS: Record<DraftStickerSpec['id'], DraftStickerSpec> = {
  rust: {
    id: 'rust',
    tag: 'COMING SOON',
    title: 'Building a CLI\nTool in Rust',
    teaseNote: 'DRAFT // STAGED FOR LAB',
    plateSrc: '/assets/plates/sticker-draft-rust-plate.png',
    plateRegion: 'sticker-draft-rust-plate',
    textRegion: 'draft-rust-text',
  },
  docker: {
    id: 'docker',
    tag: 'COMING SOON',
    title: 'Docker Compose\nDeep Dive',
    teaseNote: 'DRAFT // STAGED FOR LAB',
    plateSrc: '/assets/plates/sticker-draft-docker-plate.png',
    plateRegion: 'sticker-draft-docker-plate',
    textRegion: 'draft-docker-text',
  },
};

export default function HomePage() {
  const { isDark, toggleTheme: handleToggleTheme } = useLidTheme();
  const [peeledDrafts, setPeeledDrafts] = useState<{ rust: boolean; docker: boolean }>({
    rust: false,
    docker: false,
  });
  const [peeledLedgerSlugs, setPeeledLedgerSlugs] = useState<Record<string, boolean>>({});
  const dhakaClock = useDhakaClock();

  const toggleDraftPeel = (key: 'rust' | 'docker') => {
    setPeeledDrafts((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleLedgerDraft = (slug: string) => {
    setPeeledLedgerSlugs((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const publishedPosts = getPublishedPosts();
  const draftPosts = getDraftPosts();

  return (
    <main className={styles.page}>
      <section className={styles.compFrame} aria-label="xero.dev laptop lid hero">
        {/* Brushed Aluminium Lid */}
        <div className={styles.lidSurface} aria-hidden="true">
          <div className={styles.lidTexture} />
        </div>
        <div
          className={styles.lidTextureSample}
          data-region="lid-aluminium-texture"
          aria-hidden="true"
        />

        {/* Top Spec Line */}
        <p className={styles.topSpecLine} data-region="top-spec-line">
          xero.dev // dhaka // arch linux / hyprland
        </p>

        {/* Dymo Embossed Tape Navigation */}
        <nav className={styles.topNav} aria-label="Primary navigation">
          <div className={`${styles.navSlot} ${styles.rNavProjects}`} data-region="nav-projects">
            <DymoButton
              label="PROJECTS"
              href="#projects"
              size="hero"
              cutVariant="a"
              staggerIndex={0}
            />
          </div>
          <div className={`${styles.navSlot} ${styles.rNavLab}`} data-region="nav-lab">
            <DymoButton
              label="LAB"
              href="/lab"
              size="hero"
              cutVariant="b"
              staggerIndex={1}
            />
          </div>
          <div className={`${styles.navSlot} ${styles.rNavAbout}`} data-region="nav-about">
            <DymoButton
              label="ABOUT"
              href="/about"
              size="hero"
              cutVariant="c"
              staggerIndex={2}
            />
          </div>
          <div className={`${styles.navSlot} ${styles.rNavContact}`} data-region="nav-contact">
            <DymoButton
              label="CONTACT"
              href="/contact"
              size="hero"
              cutVariant="d"
              staggerIndex={3}
            />
          </div>
          <div className={`${styles.navSlot} ${styles.rNavThemeDark}`} data-region="nav-theme-dark">
            <DymoButton
              variant="red"
              size="hero"
              cutVariant="e"
              staggerIndex={4}
              toggleConfig={{ isDark }}
              onClick={handleToggleTheme}
              ariaLabel="Toggle dark anodized lid theme"
            />
          </div>
        </nav>

        {/* KrakenVim Bumper Sticker Card */}
        <a
          href="/lab/my-neovim-setup"
          className={styles.krakenvimCard}
          data-region="krakenvim-sticker-card"
        >
          <span className={styles.krakenvimBadge} data-region="krakenvim-badge">
            LAB-001
          </span>
          <h2 className={styles.krakenvimTitle} data-region="krakenvim-title">
            KrakenVim:
            <br />
            Pure-Lua Neovim,
            <br />
            Zero to IDE
          </h2>
        </a>

        {/* Lead Hero Article Sticker Card */}
        <article className={styles.heroCard} data-region="hero-sticker-card">
          <div className={styles.heroCardInner}>
            <h1 className={styles.heroTitle} data-region="hero-title">
              THE COMPLETE GUIDE TO SETTING
              <br />
              UP XERO&apos;S DOTFILES ON ARCH LINUX
            </h1>
            <div className={styles.heroBottomRow}>
              <div className={styles.heroMetaCol}>
                <time
                  dateTime="2026-01-18"
                  className={styles.heroDate}
                  data-region="hero-date"
                >
                  JAN 18, 2026
                </time>
                <p className={styles.heroSubtitle} data-region="hero-subtitle">
                  A full walk-through of my Hyprland + Waybar
                  <br />
                  setup with custom shell scripts
                </p>
              </div>
              <a
                href="/lab/arch-linux-hyprland-dotfiles"
                className={styles.heroCta}
                data-region="hero-cta"
              >
                <span>READ</span>
                <ArrowRightIcon className={styles.heroCtaArrow} />
              </a>
            </div>
          </div>
        </article>

        {/* Engraved Manufacturer Logo */}
        <p className={styles.lidEngravedLogo} data-region="lid-engraved-logo">
          lxrdxe7o.dev
        </p>

        {/* Die-Cut Vinyl Repo & Pixel Cat Stickers */}
        <figure className={`${styles.plate} ${styles.rStickerDeaddrop}`} data-region="sticker-deaddrop">
          <a
            href="https://github.com/lxrdxe7o/DeadDrop"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="DeadDrop repository on GitHub"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-deaddrop.png" alt="DeadDrop sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerDotfiles}`} data-region="sticker-dotfiles">
          <a
            href="https://github.com/lxrdxe7o/dotfiles"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="dotfiles repository on GitHub"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-dotfiles.png" alt="dotfiles sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerShiro}`} data-region="sticker-shiro">
          <a
            href="https://github.com/lxrdxe7o/shiro-nekoo-115"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="shiro-nekoo-115 Hospital Management System repository"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-shiro.png" alt="shiro-nekoo-115 repository sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerTora}`} data-region="sticker-tora">
          <a
            href="https://github.com/lxrdxe7o/tora-neko"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="tora-neko repository on GitHub"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-tora.png" alt="tora-neko repository sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerKuro}`} data-region="sticker-kuro">
          <a
            href="https://github.com/lxrdxe7o/kuro-nekoo-215"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="kuro-nekoo-215 vehicle shop management system repository"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-kuro.png" alt="kuro-nekoo-215 repository sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerHachi}`} data-region="sticker-hachi">
          <a
            href="https://github.com/lxrdxe7o/hachi"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="hachi repository on GitHub"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-hachi.png" alt="hachi sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerMikeneko}`} data-region="sticker-mikeneko">
          <a
            href="https://github.com/lxrdxe7o/mikeneko"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="mikeneko Discord music bot repository"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-mikeneko.png" alt="mikeneko repository sticker" />
          </a>
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerXeroShell}`} data-region="sticker-xero-shell">
          <a
            href="https://github.com/lxrdxe7o/xero-shell"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.plateLink}
            aria-label="xero-shell repository"
          >
            <img className={styles.plateImg} src="/assets/plates/sticker-xero-shell.png" alt="xero-shell sticker" />
          </a>
        </figure>

        {/* System Stack & Culture Vinyl Stickers */}
        <figure className={`${styles.plate} ${styles.rStickerArch}`} data-region="sticker-arch">
          <img className={styles.plateImg} src="/assets/plates/sticker-arch.png" alt="Arch Linux sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerHyprland}`} data-region="sticker-hyprland">
          <img className={styles.plateImg} src="/assets/plates/sticker-hyprland.png" alt="Hyprland sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerNeovim}`} data-region="sticker-neovim">
          <img className={styles.plateImg} src="/assets/plates/sticker-neovim.png" alt="Neovim sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerDhakaBangla}`} data-region="sticker-dhaka-bangla">
          <img className={styles.plateImg} src="/assets/plates/sticker-dhaka-bangla.png" alt="Dhaka Bangla sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerClock}`} data-region="sticker-clock">
          <img className={styles.plateImg} src="/assets/plates/sticker-clock.png" alt="Dhaka clock sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerClearVinyl}`} data-region="sticker-clear-vinyl">
          <img className={styles.plateImg} src="/assets/plates/sticker-clear-vinyl.png" alt="Hyprland Wayland clear vinyl badge" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerBtw}`} data-region="sticker-btw">
          <img className={styles.plateImg} src="/assets/plates/sticker-btw.png" alt="I use Arch btw sticker" />
        </figure>
        <figure className={`${styles.plate} ${styles.rStickerGlow}`} data-region="sticker-glow">
          <img className={styles.plateImg} src="/assets/plates/sticker-glow.png" alt="Phosphor dark-mode glow cat sticker" />
        </figure>

        {/* Half-Peeled Coming Soon Interactive Draft Stickers */}
        <button
          type="button"
          className={`${styles.plate} ${styles.rStickerDraftRustPlate}`}
          data-region={DRAFT_STICKERS.rust.plateRegion}
          data-peeled={peeledDrafts.rust ? 'true' : 'false'}
          aria-expanded={peeledDrafts.rust}
          aria-label={`Draft preview: ${DRAFT_STICKERS.rust.title}`}
          onClick={() => toggleDraftPeel('rust')}
        >
          <img
            className={styles.plateImg}
            src={DRAFT_STICKERS.rust.plateSrc}
            alt=""
            aria-hidden="true"
          />
          <span className={styles.rDraftRustText} data-region={DRAFT_STICKERS.rust.textRegion}>
            <span className={styles.comingSoonTag}>{DRAFT_STICKERS.rust.tag}</span>
            <span className={styles.draftTitle}>{DRAFT_STICKERS.rust.title}</span>
            {peeledDrafts.rust ? (
              <span className={styles.draftTeaseNote}>{DRAFT_STICKERS.rust.teaseNote}</span>
            ) : null}
          </span>
        </button>

        <button
          type="button"
          className={`${styles.plate} ${styles.rStickerDraftDockerPlate}`}
          data-region={DRAFT_STICKERS.docker.plateRegion}
          data-peeled={peeledDrafts.docker ? 'true' : 'false'}
          aria-expanded={peeledDrafts.docker}
          aria-label={`Draft preview: ${DRAFT_STICKERS.docker.title}`}
          onClick={() => toggleDraftPeel('docker')}
        >
          <img
            className={styles.plateImg}
            src={DRAFT_STICKERS.docker.plateSrc}
            alt=""
            aria-hidden="true"
          />
          <span className={styles.rDraftDockerText} data-region={DRAFT_STICKERS.docker.textRegion}>
            <span className={styles.comingSoonTag}>{DRAFT_STICKERS.docker.tag}</span>
            <span className={styles.draftTitle}>{DRAFT_STICKERS.docker.title}</span>
            {peeledDrafts.docker ? (
              <span className={styles.draftTeaseNote}>{DRAFT_STICKERS.docker.teaseNote}</span>
            ) : null}
          </span>
        </button>

        {/* Full-Width Machined Aluminium Hinge Rim */}
        <figure className={`${styles.plate} ${styles.rLidHingeRim}`} data-region="lid-hinge-rim">
          <img className={styles.lidHingeImg} src="/assets/plates/lid-hinge-rim.png" alt="" aria-hidden="true" />
        </figure>

        {/* Bottom Archival Inventory Split: WRITING & PROJECTS */}
        <div className={styles.inventoryDivider} data-region="inventory-divider" aria-hidden="true">
          <div className={styles.inventoryDividerLine} />
        </div>

        <h2
          id="writing"
          className={`${styles.inventoryHeading} ${styles.rWritingHeading}`}
          data-region="writing-heading"
        >
          WRITING
        </h2>

        <a
          href="/lab/arch-linux-hyprland-dotfiles"
          className={`${styles.inventoryRow} ${styles.rWritingRow1}`}
          data-region="writing-row-1"
        >
          <span className={styles.rowCode}>LAB-002</span>
          <span className={styles.rowMeta}>2026-01-18</span>
          <span className={styles.rowTitle}>
            The Complete Guide to Setting Up Xero&apos;s Dotfiles on Arch Linux
            <span className={styles.rowBadgeNew}>[NEW]</span>
          </span>
        </a>
        <a
          href="/lab/my-neovim-setup"
          className={`${styles.inventoryRow} ${styles.rWritingRow2}`}
          data-region="writing-row-2"
        >
          <span className={styles.rowCode}>LAB-001</span>
          <span className={styles.rowMeta}>2026-01-15</span>
          <span className={styles.rowTitle}>KrakenVim: My Pure-Lua NeoVim Setup, Zero to IDE</span>
        </a>
        <button
          type="button"
          onClick={() => toggleDraftPeel('rust')}
          aria-expanded={peeledDrafts.rust}
          className={`${styles.inventoryRow} ${styles.rWritingRow3} ${styles.writingDraftBtn}`}
          data-region="writing-row-3"
        >
          <span className={styles.rowCode}>LAB-003</span>
          <span className={styles.rowMeta}>2026-12-14</span>
          <span className={styles.rowTitle}>
            nullwave: A Spotify TUI Built on the Official Soloist Daemon
            <span className={styles.rowBadgeDraft}>[DRAFT]</span>
          </span>
        </button>

        <h2
          id="projects"
          className={`${styles.inventoryHeading} ${styles.rProjectsHeading}`}
          data-region="projects-heading"
        >
          PROJECTS
        </h2>

        <a
          href="https://github.com/lxrdxe7o/hachi"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.inventoryRow} ${styles.projectRow} ${styles.rProjectsRow1}`}
          data-region="projects-row-1"
        >
          <span className={styles.rowCode}>PRJ-001</span>
          <span className={styles.rowMeta}>hachi</span>
          <span className={styles.rowTitle}>ASUS Linux hardware control &amp; live system telemetry</span>
        </a>
        <a
          href="https://github.com/lxrdxe7o/nullwave-cli"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.inventoryRow} ${styles.projectRow} ${styles.rProjectsRow2}`}
          data-region="projects-row-2"
        >
          <span className={styles.rowCode}>PRJ-002</span>
          <span className={styles.rowMeta}>nullwave-cli</span>
          <span className={styles.rowTitle}>Spotify TUI &amp; CLI powered by the official Soloist daemon</span>
        </a>
        <a
          href="https://github.com/lxrdxe7o/KrakenVim"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.inventoryRow} ${styles.projectRow} ${styles.rProjectsRow3}`}
          data-region="projects-row-3"
        >
          <span className={styles.rowCode}>PRJ-003</span>
          <span className={styles.rowMeta}>krakenvim</span>
          <span className={styles.rowTitle}>Pure-Lua Neovim IDE (93.54ms boot)</span>
        </a>
        <a
          href="https://github.com/lxrdxe7o/dotfiles"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.inventoryRow} ${styles.projectRow} ${styles.rProjectsRow4}`}
          data-region="projects-row-4"
        >
          <span className={styles.rowCode}>PRJ-004</span>
          <span className={styles.rowMeta}>dotfiles</span>
          <span className={styles.rowTitle}>GNU Stow-managed Arch Linux + Hyprland setup</span>
        </a>
      </section>

      {/* Below-the-Fold Full Inventory Ledger */}
      <section className={styles.fullInventory} aria-label="Full projects and lab inventory">
        <div className={styles.inventoryContainer}>
          <div id="all-projects" className={styles.ledgerBlock}>
            <div className={styles.ledgerHeader}>
              <div className={styles.ledgerTitleRow}>
                <h2 className={styles.ledgerTitle}>Selected GitHub Repositories</h2>
                <span className={styles.ledgerCountTag}>{projects.length} ITEMS</span>
              </div>
              <a
                href="https://github.com/lxrdxe7o"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ledgerActionLink}
              >
                github.com/lxrdxe7o <ArrowRightIcon size={12} />
              </a>
            </div>

            <div className={styles.projectLedgerList}>
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.projectLedgerRow}
                >
                  <span className={styles.projectAssetMeta}>
                    {project.id} ·{" "}
                    <time dateTime={project.updatedAt}>{project.updatedAt}</time>
                  </span>
                  <img
                    src={project.stickerPlate}
                    alt=""
                    aria-hidden="true"
                    className={styles.projectThumb}
                    width={36}
                    height={36}
                  />
                  <div className={styles.projectMain}>
                    <div className={styles.projectHeadlineRow}>
                      <h3 className={styles.projectName}>{project.name}</h3>
                      <span className={styles.projectStack}>{project.stack}</span>
                    </div>
                    <p className={styles.projectTagline}>{project.tagline}</p>
                  </div>
                  <div className={styles.projectRightCol}>
                    <span className={styles.projectKindTag}>{project.kind}</span>
                    <span className={styles.projectArrow} aria-hidden="true">
                      <ArrowUpRightIcon size={12} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div id="all-writing" className={styles.ledgerBlock}>
            <div className={styles.ledgerHeader}>
              <div className={styles.ledgerTitleRow}>
                <h2 className={styles.ledgerTitle}>Complete Lab Index</h2>
                <span className={styles.ledgerCountTag}>
                  {publishedPosts.length} PUBLISHED · {draftPosts.length} DRAFT
                </span>
              </div>
              <a href="/lab" className={styles.ledgerActionLink}>
                Open full Lab filter <ArrowRightIcon size={12} />
              </a>
            </div>

            <div className={styles.labLedgerList}>
              {publishedPosts.map((post) => (
                <a
                  key={post.slug}
                  href={`/lab/${post.slug}`}
                  className={styles.labLedgerRow}
                >
                  <span className={styles.ledgerAssetId}>{post.assetId}</span>
                  <span className={styles.ledgerDate}>{post.date}</span>
                  <div className={styles.ledgerPostMain}>
                    <h3 className={styles.ledgerPostTitle}>{post.title}</h3>
                    <p className={styles.ledgerPostExcerpt}>{post.excerpt}</p>
                  </div>
                  <span className={styles.ledgerStatusTag}>
                    READ <ArrowRightIcon size={11} />
                  </span>
                </a>
              ))}

              {draftPosts.map((draft) => {
                const peeled = Boolean(peeledLedgerSlugs[draft.slug]);
                return (
                  <button
                    key={draft.slug}
                    type="button"
                    onClick={() => toggleLedgerDraft(draft.slug)}
                    className={`${styles.labLedgerRow} ${styles.labDraftRow}`}
                    data-peeled={peeled ? 'true' : 'false'}
                    aria-expanded={peeled}
                    aria-label={`Draft article preview: ${draft.title}`}
                  >
                    <span className={styles.ledgerAssetId}>{draft.assetId}</span>
                    <span className={styles.ledgerDate}>{draft.date}</span>
                    <div className={styles.ledgerPostMain}>
                      <h3 className={styles.ledgerPostTitle}>{draft.title}</h3>
                      <p className={styles.ledgerPostExcerpt}>{draft.excerpt}</p>
                      {peeled ? (
                        <span className={styles.ledgerDraftPeel}>
                          DRAFT // STAGED FOR LAB — PARTIAL PEEK ONLY
                        </span>
                      ) : null}
                    </div>
                    <span className={styles.ledgerDraftTag}>COMING SOON</span>
                  </button>
                );
              })}
            </div>
          </div>

          <footer className={styles.siteFooter}>
            <div className={styles.footerBrandCluster}>
              <span className={styles.footerEngraved}>lxrdxe7o.dev</span>
              <span className="tabular-nums">{dhakaClock}</span>
              <span className={styles.footerPhosphorTag}>
                {isDark ? 'PHOSPHOR: LIT' : 'PHOSPHOR: STANDBY'}
              </span>
            </div>
            <nav className={styles.footerLinks} aria-label="Footer navigation">
              <a href="/lab" className={styles.footerLink}>
                Lab
              </a>
              <a href="/about" className={styles.footerLink}>
                About
              </a>
              <a href="/contact" className={styles.footerLink}>
                Contact
              </a>
              <a
                href="https://lxrdxe7o.github.io/KrakenVim-Press/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                KrakenVim Press <ArrowUpRightIcon size={12} />
              </a>
              <a
                href="https://github.com/lxrdxe7o"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
              >
                GitHub <ArrowUpRightIcon size={12} />
              </a>
            </nav>
          </footer>
        </div>
      </section>
    </main>
  );
}
