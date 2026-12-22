import { useState } from 'react';
import type { MeanderSection } from '@/lib/meander-engine';
import { CheckIcon } from './Icons';
import MeanderWorldShell from './MeanderWorldShell';
import styles from './MeanderContact.module.css';

const CONTACT_EMAIL = 'ishrak7106@gmail.com';
const BRAND = { name: 'lxrdxe7o.dev', href: '/' };
const TOP_CTA = { label: 'MAILTO', href: `mailto:${CONTACT_EMAIL}` };

const SECTIONS: MeanderSection[] = [
  {
    id: 'contact-tower',
    label: 'Signal',
    still: '/meander/assets/contact/contact-tower.webp',
    clip: '/meander/assets/contact/vid/contact-tower.mp4',
    accent: 'var(--meander-accent-lid)',
    scroll: 1.35,
    badge: 'UTC+6 // DHAKA',
    eyebrow: 'COM-001 // DIRECT SIGNAL',
    title: 'Transmitting from Dhaka.',
    body: 'Want to talk Linux ricing, dotfiles, Neovim setups, security tooling, or a project idea? Scroll in to send a ping.',
    tags: ['UTC+6 (Asia/Dhaka)', '@lxrdxe7o'],
  },
  {
    id: 'contact-press',
    label: 'Tape & Seal',
    still: '/meander/assets/contact/contact-press.webp',
    clip: '/meander/assets/contact/vid/contact-press.mp4',
    accent: 'var(--meander-accent-hyprland)',
    scroll: 1.35,
    badge: 'CLIPBOARD',
    eyebrow: 'EMBOSSED ADDRESS TAPE',
    title: 'Copy the address tape.',
    body: 'Grab ishrak7106@gmail.com straight to your clipboard or inspect my open-source repos on GitHub.',
    tags: [CONTACT_EMAIL, 'GitHub'],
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
    scroll: 1.55,
    linger: 0.3,
    badge: 'DISPATCH',
    eyebrow: 'COM-001 // HANDLE @LXRDXE7O',
    title: 'say hi.',
    body: 'Always up for chatting Linux systems, Rust CLIs, or new engineering ideas.',
    cta: {
      primary: {
        label: `MAILTO ${CONTACT_EMAIL}`,
        href: `mailto:${CONTACT_EMAIL}`,
      },
      secondary: {
        label: 'github.com/lxrdxe7o',
        href: 'https://github.com/lxrdxe7o',
      },
    },
  },
];

const CONNECTORS = [
  '/meander/assets/contact/vid/conn1.mp4',
  '/meander/assets/contact/vid/conn2.mp4',
];

const CONNECTOR_STILLS = [
  '/meander/assets/contact/conn1.webp',
  '/meander/assets/contact/conn2.webp',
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
    <MeanderWorldShell
      activeRoute="/contact"
      brand={BRAND}
      cta={TOP_CTA}
      hint="scroll to dispatch"
      diveScroll={1.4}
      connScroll={1.0}
      crossfade={0.14}
      sections={SECTIONS}
      connectors={CONNECTORS}
      connectorStills={CONNECTOR_STILLS}
      extraControls={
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
