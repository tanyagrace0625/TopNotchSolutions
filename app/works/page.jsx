import Navbar from '@/components/Navbar';
import ContentPillars from '@/components/ContentPillars';
import PageMotion from '@/components/PageMotion';
import styles from './works.module.css';

export default function WorksPage() {
  return (
    <PageMotion className={styles.page}>
      <Navbar />
      <main>
        <ContentPillars />
      </main>
    </PageMotion>
  );
}
