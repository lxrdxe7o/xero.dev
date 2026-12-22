import { useCallback, useRef, useState } from 'react';
import type { MeanderSection } from '@/lib/meander-engine';
import { useDialogLightDismiss } from '@/lib/useDialogLightDismiss';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import MeanderWorldShell from './MeanderWorldShell';
import styles from './MeanderAbout.module.css';

const BRAND = { name: 'lxrdxe7o.dev', href: '/' };
const TOP_CTA = { label: 'Hardware Specs', href: '#about-specs' };

const REGULATED_SPECS = [
  { key: 'MODEL', value: 'xe7o' },
  { key: 'ASSEMBLED IN', value: 'Dhaka, BD' },
  { key: 'OS', value: 'Arch Linux' },
  { key: 'WM', value: 'Hyprland (Wayland)' },
  { key: 'EDITOR', value: 'Neovim (KrakenVim)' },
  { key: 'SHELL', value: 'Zsh + Tmux + Custom Scripts' },
];

const SECTIONS: MeanderSection[] = [
  {
    id: 'about-dhaka',
    label: 'Dhaka',
    still: '/meander/assets/about/about-dhaka.webp',
    clip: '/meander/assets/about/vid/about-dhaka.mp4',
    accent: 'var(--meander-accent-lid)',
    scroll: 1.45,
    linger: 0.25,
    badge: '01 // DHAKA',
    eyebrow: 'DHAKA, BD // LINUX WORKSHOP',
    title: "Hey, I'm Ishrak.",
    body: "I'm Ishraful Haque (xero), an Arch Linux and Hyprland enthusiast in Dhaka building Rust TUIs, QML shells, and reproducible setups.",
    tags: ['Ishraful Haque', 'xero', 'Dhaka'],
    cards: [
      {
        label: 'GitHub · lxrdxe7o',
        meta: 'Public repositories',
        href: 'https://github.com/lxrdxe7o',
        badge: 'GH',
        external: true,
      },
      {
        label: 'LinkedIn',
        meta: 'ishrafulhaque',
        href: 'https://www.linkedin.com/in/ishrafulhaque',
        badge: 'IN',
        external: true,
      },
    ],
  },
  {
    id: 'about-chassis',
    label: 'Chassis',
    still: '/meander/assets/about/about-chassis.webp',
    clip: '/meander/assets/about/vid/about-chassis.mp4',
    accent: 'var(--meander-accent-krakenvim)',
    scroll: 1.45,
    linger: 0.2,
    badge: 'MODEL // XE7O',
    eyebrow: 'SYS // REGULATORY COMPLIANCE PLATE',
    title: 'Arch, Hyprland & KrakenVim.',
    body: 'Daily driver spec: Arch Linux on Wayland with Hyprland, pure-Lua KrakenVim editor, and Zsh + Tmux + custom scripts.',
    tags: ['Arch Linux', 'Hyprland', 'Zsh + Tmux'],
    cards: [
      {
        label: 'dotfiles',
        meta: 'GNU Stow environment',
        href: 'https://github.com/lxrdxe7o/dotfiles',
        badge: 'PRJ-004',
        external: true,
      },
      {
        label: 'KrakenVim Press',
        meta: 'Field manual',
        href: 'https://lxrdxe7o.github.io/KrakenVim-Press/',
        badge: 'DOCS',
        external: true,
      },
    ],
  },
  {
    id: 'about-skills',
    label: 'Skills',
    still: '/meander/assets/about/about-skills.webp',
    clip: '/meander/assets/about/vid/about-skills.mp4',
    accent: 'var(--meander-accent-hyprland)',
    scroll: 1.35,
    badge: 'STACK // SLOTS',
    eyebrow: 'SKILLS & TOOLING [ PLACEHOLDER // UPDATE LATER ]',
    title: 'Systems, Rust & open slots.',
    body: 'Slot 02 Linux & systems (Arch, Hyprland, Neovim) is active; Slot 01 languages and Slot 03 web tooling remain staged for later updates.',
    tags: ['Rust + Ratatui', 'QML', 'Slot 01 & 03: Update Later'],
  },
  {
    id: 'about-timeline',
    label: 'Timeline',
    still: '/meander/assets/about/about-timeline.webp',
    clip: '/meander/assets/about/vid/about-timeline.mp4',
    accent: 'var(--meander-accent-rustbench)',
    scroll: 1.55,
    linger: 0.3,
    badge: '2026 // LOG',
    eyebrow: 'TIMELINE LOG [ PLACEHOLDER // UPDATE LATER ]',
    title: '2026 releases & next stops.',
    body: '2026: published xero.dev dotfiles, KrakenVim guides, Nullwave, Hachi, and KrakenVim Press — additional timeline slots reserved.',
    tags: ['2026 Releases', 'Slots: Update Later'],
    cta: {
      primary: { label: 'Read The Lab', href: '/lab' },
      secondary: { label: 'Say Hi', href: '/contact' },
    },
  },
];

const CONNECTORS = [
  '/meander/assets/about/vid/conn1.mp4',
  '/meander/assets/about/vid/conn2.mp4',
  '/meander/assets/about/vid/conn3.mp4',
];

const CONNECTOR_STILLS = [
  '/meander/assets/about/conn1.webp',
  '/meander/assets/about/conn2.webp',
  '/meander/assets/about/conn3.webp',
];

export default function MeanderAbout() {
  const specsDialogRef = useRef<HTMLDialogElement | null>(null);
  const [specsOpen, setSpecsOpen] = useState(false);

  useDialogLightDismiss(specsDialogRef);

  const openSpecs = useCallback(() => {
    const d = specsDialogRef.current;
    if (!d || d.open) return;
    d.showModal();
    setSpecsOpen(true);
  }, []);

  const closeSpecs = () => {
    specsDialogRef.current?.close();
    setSpecsOpen(false);
  };

  return (
    <MeanderWorldShell
      activeRoute="/about"
      brand={BRAND}
      cta={TOP_CTA}
      hint="scroll to inspect"
      diveScroll={1.45}
      connScroll={1.0}
      crossfade={0.14}
      sections={SECTIONS}
      connectors={CONNECTORS}
      connectorStills={CONNECTOR_STILLS}
      onTopCtaClick={openSpecs}
      extraControls={
        <button
          type="button"
          className={styles.actionPill}
          aria-expanded={specsOpen}
          aria-controls="about-specs-dialog"
          onClick={openSpecs}
        >
          Specs &amp; Photo
        </button>
      }
      extraDialogs={
        <dialog
          ref={specsDialogRef}
          id="about-specs-dialog"
          aria-labelledby="about-specs-title"
          className={styles.specDialog}
          onClose={() => setSpecsOpen(false)}
          {...({ closedby: 'any' } as Record<string, string>)}
        >
          <div className={styles.dialogHeader}>
            <div>
              <span className={styles.dialogTag}>SPEC // UNDERSIDE</span>
              <h1 id="about-specs-title" className={styles.dialogTitle}>
                Hardware Plate &amp; Profile Slots
              </h1>
            </div>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={closeSpecs}
            >
              ESC
            </button>
          </div>

          <div className={styles.dialogBody}>
            <div className={styles.heroRow}>
              <div className={styles.avatarSticker}>
                <img
                  src="/images/IMG_7106.JPG"
                  alt="Ishrak standing in a mountain landscape"
                  className={styles.avatarImg}
                  width={124}
                  height={124}
                  loading="lazy"
                  fetchPriority="low"
                />
              </div>

              <div className={styles.bioCol}>
                <p className={styles.bioText}>
                  I&apos;m Ishraful Haque, an avid Linux enthusiast from Dhaka. I
                  build tools around the systems I use: Hachi and nullwave-cli are
                  Rust terminal apps, xero-shell is a pure-QML desktop shell for
                  Hyprland, and KrakenVim is my Neovim setup. This site collects
                  the setup notes and field guides behind that work.
                </p>
                <div className={styles.linksRow}>
                  <a
                    href="https://github.com/lxrdxe7o"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.dymoLink}
                  >
                    GITHUB.COM/LXRDXE7O <ArrowUpRightIcon size={12} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/ishrafulhaque"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.dymoLink}
                  >
                    LINKEDIN <ArrowUpRightIcon size={12} />
                  </a>
                  <a
                    href="https://lxrdxe7o.github.io/KrakenVim-Press/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.dymoLink}
                  >
                    KRAKENVIM PRESS <ArrowUpRightIcon size={12} />
                  </a>
                  <a
                    href="mailto:ishrak7106@gmail.com"
                    className={`${styles.dymoLink} ${styles.dymoLinkOrange}`}
                  >
                    EMAIL <ArrowRightIcon size={12} />
                  </a>
                  <a href="/lab" className={styles.dymoLink}>
                    READ THE LAB <ArrowRightIcon size={12} />
                  </a>
                </div>
              </div>
            </div>

            <div
              className={styles.regLabel}
              role="region"
              aria-label="System specification label"
            >
              <div className={styles.regHeader}>
                <span>SYS // REGULATORY COMPLIANCE PLATE</span>
                <span>CERT: LXRDXE7O.DEV</span>
              </div>
              <div className={styles.regGrid}>
                {REGULATED_SPECS.map((spec) => (
                  <div key={spec.key} className={styles.regField}>
                    <span className={styles.regKey}>{spec.key}</span>
                    <span className={styles.regVal}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.placeholderGrid}>
              <div className={styles.placeholderSlot}>
                <div className={styles.slotHeader}>
                  <h2 className={styles.slotTitle}>Skills &amp; Tooling</h2>
                  <span className={styles.placeholderBadge}>
                    [ PLACEHOLDER // UPDATE LATER ]
                  </span>
                </div>
                <p className={styles.slotBody}>
                  Reserved slot for verified languages, frameworks, and
                  infrastructure stack entries.
                </p>
                <ul className={styles.slotList}>
                  <li className={styles.slotListItem}>
                    SLOT 01 // LANGUAGES — update later
                  </li>
                  <li className={styles.slotListItem}>
                    SLOT 02 // SYSTEMS &amp; LINUX — Arch, Hyprland, Neovim
                  </li>
                  <li className={styles.slotListItem}>
                    SLOT 03 // WEB &amp; TOOLING — update later
                  </li>
                </ul>
              </div>

              <div className={styles.placeholderSlot}>
                <div className={styles.slotHeader}>
                  <h2 className={styles.slotTitle}>Timeline Log</h2>
                  <span className={styles.placeholderBadge}>
                    [ PLACEHOLDER // UPDATE LATER ]
                  </span>
                </div>
                <p className={styles.slotBody}>
                  Reserved chronological log for real roles, releases, and
                  milestones when added.
                </p>
                <ul className={styles.slotList}>
                  <li className={styles.slotListItem}>
                    2026 — Published xero.dev dotfiles, KrakenVim guides &amp; the
                    KrakenVim Press docs
                  </li>
                  <li className={styles.slotListItem}>
                    YEAR // ROLE — placeholder entry, update later
                  </li>
                  <li className={styles.slotListItem}>
                    YEAR // MILESTONE — placeholder entry, update later
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </dialog>
      }
    />
  );
}
