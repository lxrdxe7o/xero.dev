import { Suspense } from 'react';
import LidHeader from '@/components/LidHeader';
import { blogPosts } from '@/lib/blogData';
import LabIndexClient from './LabIndexClient';
import styles from './page.module.css';

export const metadata = {
  title: 'Lab // xero.dev',
  description: 'Experiments, Arch + Hyprland setup guides, and developer field notes by xero.',
};

export default function LabPage() {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="LAB // INDEX" />
      <main>
        <Suspense fallback={<div className={styles.main}>Loading lab index...</div>}>
          <LabIndexClient posts={blogPosts} />
        </Suspense>
      </main>
    </div>
  );
}
