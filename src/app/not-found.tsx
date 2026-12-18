import { ArrowRightIcon } from '@/components/Icons';
import LidHeader from '@/components/LidHeader';
import styles from './not-found.module.css';

export default function NotFound({ pathname = '/404' }: { pathname?: string }) {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="ERR // 404" pathname={pathname} />
      <main className={styles.main}>
        <section className={styles.ghostOutline} aria-label="Page not found">
          <div className={styles.catSticker}>
            <img
              src="/images/cats/pixel_cat_confused_1768601376221.png"
              alt="Confused pixel cat"
              className={styles.catImg}
              width={112}
              height={112}
            />
          </div>
          <h1 className={styles.title}>404 — someone peeled this one off.</h1>
          <p className={styles.desc}>
            nothing is stuck to this corner of the lid anymore, or it&apos;s still a draft waiting
            to cure.
          </p>
          <span className={styles.assetTag}>RESIDUE // 404 — MISSING STICKER</span>
          <a href="/" className={styles.homeDymo}>
            RETURN TO LID <ArrowRightIcon size={13} />
          </a>
        </section>
      </main>
    </div>
  );
}
