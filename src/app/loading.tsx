import styles from './loading.module.css';

export default function Loading() {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <div className={styles.sticker}>
        <span className={styles.label}>SMOOTHING VINYL...</span>
        <div className={styles.track} aria-hidden="true">
          <div className={styles.fill} />
        </div>
      </div>
    </div>
  );
}
