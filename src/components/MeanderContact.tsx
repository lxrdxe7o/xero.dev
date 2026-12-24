import { useState } from 'react';
import { CheckIcon } from './Icons';
import SplitStage, { type SplitStageScene } from './SplitStage';
import styles from './MeanderContact.module.css';

const CONTACT_EMAIL = 'ishrak7106@gmail.com';

const SECTIONS: SplitStageScene[] = [
  {
    id: 'contact-tower',
    label: 'Signal',
    still: '/meander/assets/contact/contact-tower.webp',
    clip: '/meander/assets/contact/vid/contact-tower.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: 'UTC+6 // DHAKA',
    badgeTone: 'red',
    eyebrow: 'COM-001 // DIRECT SIGNAL',
    title: 'Transmitting from Dhaka.',
    body: 'Want to talk Linux ricing, dotfiles, Neovim setups, security tooling, or a project idea? Scroll in to send a ping.',
    tags: ['UTC+6 (Asia/Dhaka)', '@lxrdxe7o'],
    stickers: ['dhaka-bangla', 'clock', 'arch', 'btw'],
  },
  {
    id: 'contact-press',
    label: 'Tape & Seal',
    still: '/meander/assets/contact/contact-press.webp',
    clip: '/meander/assets/contact/vid/contact-press.mp4',
    accent: 'var(--meander-accent-hyprland)',
    badge: 'CLIPBOARD',
    eyebrow: 'EMBOSSED ADDRESS TAPE',
    title: 'Copy the address tape.',
    body: 'Grab ishrak7106@gmail.com straight to your clipboard or inspect my open-source repos on GitHub.',
    tags: [CONTACT_EMAIL, 'GitHub'],
    stickers: ['deaddrop', 'xero-shell', 'dotfiles', 'hachi'],
    cards: [
      {
        label: CONTACT_EMAIL,
        meta: 'Direct mailto',
        href: `mailto:${CONTACT_EMAIL}`,
        badge: 'MAIL',
      },
      {
        label: 'github.com/lxrdxe7o',
        meta: 'Open-source repos',
        href: 'https://github.com/lxrdxe7o',
        badge: 'GH',
        external: true,
      },
    ],
  },
  {
    id: 'contact-dispatch',
    label: 'Say Hi',
    still: '/meander/assets/contact/contact-dispatch.webp',
    clip: '/meander/assets/contact/vid/contact-dispatch.mp4',
    accent: 'var(--meander-accent-finale)',
    badge: 'DISPATCH',
    badgeTone: 'red',
    eyebrow: 'COM-001 // HANDLE @LXRDXE7O',
    title: 'say hi.',
    body: 'Always up for chatting Linux systems, Rust CLIs, or new engineering ideas.',
    stickers: ['glow', 'kuro', 'mikeneko', 'tora'],
    cta: {
      primary: {
        label: `MAILTO ${CONTACT_EMAIL}`,
        href: `mailto:${CONTACT_EMAIL}`,
      },
      secondary: {
        label: 'github.com/lxrdxe7o',
        href: 'https://github.com/lxrdxe7o',
        external: true,
      },
    },
  },
];

export default function MeanderContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <SplitStage
      activeRoute="/contact"
      scenes={SECTIONS}
      specTech="1920×1080 · 24 FPS"
      stageTool={
        <button
          type="button"
          onClick={handleCopyEmail}
          className={`${styles.copyTape} ${copied ? styles.copyTapeCopied : ''}`}
          aria-label={`Copy email address ${CONTACT_EMAIL}`}
          aria-live="polite"
        >
          {copied ? (
            <>
              COPIED <CheckIcon size={12} />
            </>
          ) : (
            CONTACT_EMAIL
          )}
        </button>
      }
    />
  );
}
