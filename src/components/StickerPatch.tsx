import { useState, type CSSProperties } from 'react';
import {
  STICKERS,
  type StickerDefinition,
  type StickerId,
} from '@/lib/stickers';
import styles from './StickerPatch.module.css';

type Slot = {
  row: number;
  col: number;
  span: number;
  align: 'start' | 'center' | 'end';
  lift: number;
  tilt: number;
  z: number;
};

const SCATTER_LAYOUTS: Record<number, Slot[]> = {
  1: [
    {
      row: 1,
      col: 5,
      span: 4,
      align: 'center',
      lift: 0,
      tilt: -2.5,
      z: 1,
    },
  ],
  2: [
    { row: 1, col: 2, span: 5, align: 'center', lift: 4, tilt: -4, z: 1 },
    {
      row: 2,
      col: 7,
      span: 5,
      align: 'center',
      lift: -4,
      tilt: 3.5,
      z: 2,
    },
  ],
  3: [
    { row: 1, col: 2, span: 5, align: 'center', lift: 4, tilt: -4.5, z: 1 },
    { row: 1, col: 7, span: 5, align: 'center', lift: -6, tilt: 3, z: 2 },
    {
      row: 2,
      col: 4,
      span: 6,
      align: 'center',
      lift: 8,
      tilt: -2.8,
      z: 3,
    },
  ],
  4: [
    {
      row: 1,
      col: 1,
      span: 5,
      align: 'center',
      lift: 6,
      tilt: -4.5,
      z: 1,
    },
    {
      row: 1,
      col: 6,
      span: 5,
      align: 'center',
      lift: -8,
      tilt: 3.2,
      z: 2,
    },
    {
      row: 2,
      col: 3,
      span: 5,
      align: 'center',
      lift: -4,
      tilt: -3,
      z: 3,
    },
    {
      row: 2,
      col: 8,
      span: 5,
      align: 'center',
      lift: 8,
      tilt: 4.2,
      z: 4,
    },
  ],
  5: [
    { row: 1, col: 1, span: 4, align: 'center', lift: 6, tilt: -5, z: 1 },
    {
      row: 1,
      col: 5,
      span: 4,
      align: 'center',
      lift: -8,
      tilt: 3.5,
      z: 2,
    },
    { row: 1, col: 9, span: 4, align: 'center', lift: 4, tilt: -2.8, z: 3 },
    {
      row: 2,
      col: 3,
      span: 4,
      align: 'center',
      lift: -4,
      tilt: 3,
      z: 4,
    },
    {
      row: 2,
      col: 7,
      span: 4,
      align: 'center',
      lift: 8,
      tilt: -4,
      z: 5,
    },
  ],
  6: [
    { row: 1, col: 1, span: 4, align: 'center', lift: 6, tilt: -5, z: 1 },
    {
      row: 1,
      col: 5,
      span: 4,
      align: 'center',
      lift: -8,
      tilt: 3.5,
      z: 2,
    },
    { row: 1, col: 9, span: 4, align: 'center', lift: 4, tilt: -2.8, z: 3 },
    { row: 2, col: 1, span: 4, align: 'center', lift: -4, tilt: 4, z: 4 },
    {
      row: 2,
      col: 5,
      span: 4,
      align: 'center',
      lift: 8,
      tilt: -3.5,
      z: 5,
    },
    { row: 2, col: 9, span: 4, align: 'center', lift: -6, tilt: 3.8, z: 6 },
  ],
};

function slotStyle(slot: Slot): CSSProperties {
  return {
    gridRow: slot.row,
    gridColumn: `${slot.col} / span ${slot.span}`,
    justifySelf: slot.align,
    '--slot-lift': `${slot.lift}px`,
    '--slot-tilt': `${slot.tilt}deg`,
    '--slot-z': slot.z,
  } as CSSProperties;
}

function DraftSticker({
  id,
  definition,
  style,
}: {
  id: StickerId;
  definition: StickerDefinition;
  style: CSSProperties;
}) {
  const [peeled, setPeeled] = useState(false);
  const draft = definition.draft;
  if (!draft) return null;

  return (
    <button
      type="button"
      className={`${styles.plate} ${styles.draftPlate}`}
      style={style}
      data-sticker={id}
      data-shape={definition.shape}
      data-peeled={peeled ? 'true' : 'false'}
      aria-expanded={peeled}
      aria-label={`${definition.label} (${draft.tag})${peeled ? ` — ${draft.tease}` : ''}`}
      onClick={() => setPeeled((value) => !value)}
    >
      <img
        className={styles.image}
        src={definition.src}
        width={definition.width}
        height={definition.height}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <span className={styles.draftText} aria-hidden="true">
        <span className={styles.draftTag}>{draft.tag}</span>
        <span className={styles.draftTitle}>{draft.title}</span>
        {peeled ? (
          <span className={styles.draftNote}>{draft.tease}</span>
        ) : null}
      </span>
    </button>
  );
}

export default function StickerPatch({ stickers }: { stickers?: StickerId[] }) {
  if (!stickers || stickers.length === 0) return null;

  const layout =
    SCATTER_LAYOUTS[stickers.length] ?? SCATTER_LAYOUTS[4];

  return (
    <div className={styles.patch}>
      <div className={styles.scatter}>
        {stickers.map((id, index) => {
          const definition = STICKERS[id];
          const style = slotStyle(layout[index % layout.length]);

          if (definition.draft) {
            return (
              <DraftSticker
                key={id}
                id={id}
                definition={definition}
                style={style}
              />
            );
          }

          if (definition.href) {
            return (
              <a
                key={id}
                className={`${styles.plate} ${styles.plateLink}`}
                style={style}
                href={definition.href}
                target="_blank"
                rel="noopener noreferrer"
                data-sticker={id}
                data-shape={definition.shape}
                aria-label={`${definition.label} on GitHub (opens in a new tab)`}
              >
                <img
                  className={styles.image}
                  src={definition.src}
                  width={definition.width}
                  height={definition.height}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </a>
            );
          }

          return (
            <figure
              key={id}
              className={styles.plate}
              style={style}
              data-sticker={id}
              data-shape={definition.shape}
              aria-hidden="true"
            >
              <img
                className={styles.image}
                src={definition.src}
                width={definition.width}
                height={definition.height}
                alt=""
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </figure>
          );
        })}
      </div>
    </div>
  );
}
