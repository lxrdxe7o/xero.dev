import LidHeader from '@/components/LidHeader';
import { blogPosts } from '@/lib/blogData';
import LabIndexClient from './LabIndexClient';
import styles from './page.module.css';

export default function LabPage() {
  return (
    <div className={styles.page}>
      <LidHeader sectionTag="LAB // INDEX" pathname="/lab" />
      <main>
        <LabIndexClient posts={blogPosts} />
      </main>
    </div>
  );
}
