import LidHeader from '@/components/LidHeader';
import ContactClient from './ContactClient';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="COM-001 // DIRECT" pathname="/contact" />
      <main className={styles.main}>
        <ContactClient />
      </main>
    </div>
  );
}
