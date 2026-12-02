import Navbar from '@/components/Navbar';
import ContentPillars from '@/components/ContentPillars';
import styles from './works.module.css';

export default function WorksPage() {
  return (
    <div className={styles.page}>
      <Navbar />
      <main>
        <ContentPillars />
      </main>
    </div>
  );
}
