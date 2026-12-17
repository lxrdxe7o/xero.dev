import Link from 'next/link';
import { ArrowRightIcon, ArrowUpRightIcon } from '@/components/Icons';
import LidHeader from '@/components/LidHeader';
import styles from './page.module.css';

export const metadata = {
  title: 'About // xero.dev',
  description: 'About xero — Arch Linux + Hyprland ricer, Neovim tinkerer, and developer based in Dhaka.',
};

const REGULATED_SPECS = [
  { key: 'MODEL', value: 'xero' },
  { key: 'ASSEMBLED IN', value: 'Dhaka, BD' },
  { key: 'OS', value: 'Arch Linux' },
  { key: 'WM', value: 'Hyprland (Wayland)' },
  { key: 'EDITOR', value: 'Neovim (KrakenVim)' },
  { key: 'SHELL', value: 'Zsh + Tmux + Custom Scripts' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="SPEC // UNDERSIDE" />

      <main className={styles.main}>
        <section className={styles.chassis} aria-label="Laptop underside hardware panel">
          <span className={`${styles.screw} ${styles.screwTl}`} aria-hidden="true" />
          <span className={`${styles.screw} ${styles.screwTr}`} aria-hidden="true" />
          <span className={`${styles.screw} ${styles.screwBl}`} aria-hidden="true" />
          <span className={`${styles.screw} ${styles.screwBr}`} aria-hidden="true" />

          <div className={styles.heroRow}>
            <div className={styles.avatarSticker}>
              <img
                src="/images/cats/pixel_cat_wave_1768601359673.png"
                alt="xero waving pixel cat sticker"
                className={styles.avatarImg}
                width={130}
                height={130}
              />
            </div>

            <div className={styles.bioCol}>
              <h1 className={styles.title}>hey, i&apos;m xero.</h1>
              <p className={styles.bioText}>
                i spend an unreasonable amount of time tuning Arch Linux, Hyprland, and Neovim
                until my workflow feels quiet and immediate. most of this site documents the setup
                notes, shell scripts, and small tools i built along the way from Dhaka.
              </p>
              <div className={styles.linksRow}>
                <a
                  href="https://github.com/lxrdxe7o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.dymoBtn}
                >
                  GITHUB.COM/LXRDXE7O <ArrowUpRightIcon size={12} />
                </a>
                <a
                  href="mailto:ishrak7106@gmail.com"
                  className={`${styles.dymoBtn} ${styles.dymoOrange}`}
                >
                  EMAIL <ArrowRightIcon size={12} />
                </a>
                <Link href="/lab" className={styles.dymoBtn}>
                  READ THE LAB <ArrowRightIcon size={12} />
                </Link>
              </div>
            </div>
          </div>

          <div className={styles.regLabel} role="region" aria-label="System specification label">
            <div className={styles.regHeader}>
              <span>SYS // REGULATORY COMPLIANCE PLATE</span>
              <span>CERT: LXRDXE7O.DEV // BTW</span>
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
        </section>

        <section className={styles.placeholderGrid} aria-label="Editable profile sections">
          <div className={styles.placeholderSlot}>
            <div className={styles.slotHeader}>
              <h2 className={styles.slotTitle}>Skills &amp; Tooling</h2>
              <span className={styles.placeholderBadge}>[ PLACEHOLDER // UPDATE LATER ]</span>
            </div>
            <p className={styles.slotBody}>
              Reserved slot for verified languages, frameworks, and infrastructure stack entries.
            </p>
            <ul className={styles.slotList}>
              <li className={styles.slotListItem}>SLOT 01 // LANGUAGES — update later</li>
              <li className={styles.slotListItem}>SLOT 02 // SYSTEMS &amp; LINUX — Arch, Hyprland, Neovim</li>
              <li className={styles.slotListItem}>SLOT 03 // WEB &amp; TOOLING — update later</li>
            </ul>
          </div>

          <div className={styles.placeholderSlot}>
            <div className={styles.slotHeader}>
              <h2 className={styles.slotTitle}>Timeline Log</h2>
              <span className={styles.placeholderBadge}>[ PLACEHOLDER // UPDATE LATER ]</span>
            </div>
            <p className={styles.slotBody}>
              Reserved chronological log for real roles, releases, and milestones when added.
            </p>
            <ul className={styles.slotList}>
              <li className={styles.slotListItem}>2026 — Published xero.dev dotfiles &amp; KrakenVim guides</li>
              <li className={styles.slotListItem}>YEAR // ROLE — placeholder entry, update later</li>
              <li className={styles.slotListItem}>YEAR // MILESTONE — placeholder entry, update later</li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
