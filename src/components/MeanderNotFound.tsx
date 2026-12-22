import type { MeanderSection } from '@/lib/meander-engine';
import MeanderWorldShell from './MeanderWorldShell';
import styles from './MeanderNotFound.module.css';

const BRAND = { name: 'lxrdxe7o.dev', href: '/' };
const TOP_CTA = { label: 'RETURN TO LID', href: '/' };

const SECTIONS: MeanderSection[] = [
  {
    id: 'notfound-peeled',
    label: '404',
    still: '/meander/assets/notfound/notfound-peeled.webp',
    clip: '/meander/assets/notfound/vid/notfound-peeled.mp4',
    accent: 'var(--meander-accent-lid)',
    scroll: 1.35,
    linger: 0.25,
    badge: 'RESIDUE // 404',
    eyebrow: 'ERR // 404 — MISSING STICKER',
    title: '404 — someone peeled this one off.',
    body: "Nothing is stuck to this corner of the lid anymore, or it's still a draft waiting to cure.",
    tags: ['RESIDUE // 404'],
    cta: {
      primary: { label: 'RETURN TO LID', href: '/' },
      secondary: { label: 'BROWSE THE LAB', href: '/lab' },
    },
  },
];

export default function MeanderNotFound() {
  return (
    <MeanderWorldShell
      activeRoute="/404"
      brand={BRAND}
      cta={TOP_CTA}
      nav={false}
      hint="scroll closer"
      diveScroll={1.35}
      crossfade={0.14}
      sections={SECTIONS}
      connectors={[]}
      extraControls={
        <span className={styles.residueTag}>
          RESIDUE // 404 — MISSING STICKER
        </span>
      }
    />
  );
}
