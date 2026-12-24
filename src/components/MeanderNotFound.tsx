import SplitStage, { type SplitStageScene } from './SplitStage';
import styles from './MeanderNotFound.module.css';

const SECTIONS: SplitStageScene[] = [
  {
    id: 'notfound-peeled',
    label: '404',
    still: '/meander/assets/notfound/notfound-peeled.webp',
    clip: '/meander/assets/notfound/vid/notfound-peeled.mp4',
    accent: 'var(--meander-accent-lid)',
    badge: 'RESIDUE // 404',
    badgeTone: 'red',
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
    <SplitStage
      activeRoute={null}
      scenes={SECTIONS}
      specTech="1920×1080 · 24 FPS"
      stageTool={
        <span className={styles.residueTag}>RESIDUE // 404 — MISSING STICKER</span>
      }
    />
  );
}
