import Image from 'next/image';
import styles from './PortfolioPreview.module.css';

export default function PortfolioPreview({ image, color }) {
  return (
    <div className={styles.preview} data-preview style={{ '--work-accent': color }} aria-hidden="true">
      <div className={styles.artwork} data-parallax-layer>
        <Image src={image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 42vw, 350px" />
      </div>
    </div>
  );
}
