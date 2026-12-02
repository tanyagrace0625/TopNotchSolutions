import styles from './PortfolioPreview.module.css';

export default function PortfolioPreview({
  number,
  total,
  visual,
  symbol,
  title,
  subtitle,
  color,
  className = '',
  highlight = false,
}) {
  const index = String(number).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');

  return (
    <div
      className={`${styles.preview} ${highlight ? styles.highlight : ''} ${className}`}
      data-preview
      data-visual={visual}
      style={{ '--work-accent': color }}
      aria-hidden="true"
    >
      <div className={styles.previewGrid} />
      <div className={`${styles.previewOrb} ${styles.previewDepth}`} data-parallax-layer>
        <span>{symbol}</span>
      </div>
      <div className={styles.previewWindow}>
        <div className={styles.windowBar}>
          <span className={styles.windowDots}><i /><i /><i /></span>
          <span>TOPNOTCH / PREVIEW</span>
          <span>{index}</span>
        </div>
        <div className={styles.windowContent}>
          <div className={styles.previewCopy}>
            <span className={styles.previewLabel}>CONCEPT PLACEHOLDER</span>
            <strong>{title}</strong>
            <small>{subtitle}</small>
            <span className={styles.previewAction}>PROJECT PREVIEW <b>↗</b></span>
          </div>
          <div className={styles.previewArtwork}>
            <span className={styles.artworkShape} />
            <span className={styles.artworkShape} />
            <span className={styles.artworkShape} />
          </div>
        </div>
      </div>
      <span className={styles.previewIndex}>{index} / {totalLabel}</span>
      <span className={styles.previewStatus}><i /> PLACEHOLDER</span>
    </div>
  );
}
