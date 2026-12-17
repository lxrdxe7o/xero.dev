import LidHeader from '@/components/LidHeader';
import ContactClient from './ContactClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Contact // xero.dev',
  description: 'Say hi to xero via email or GitHub.',
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="COM-001 // DIRECT" />
      <main className={styles.main}>
        <ContactClient />
      </main>
    </div>
  );
}
