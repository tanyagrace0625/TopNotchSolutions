import styles from './VideoReelsShowcase.module.css';

const SOUND_BARS = [5, 9, 13, 17, 11, 15, 7, 12, 6];

const REELS = [
  {
    number: '01',
    category: 'TALKING HEAD',
    title: 'Make your expertise impossible to miss.',
    caption: 'Clear ideas, edited for impact.',
    style: 'talking-head',
    mark: '01',
    accent: '#5EE7FF',
  },
  {
    number: '02',
    category: 'PRODUCT STORY',
    title: 'Make the value easy to see.',
    caption: 'A closer look at what makes you different.',
    style: 'product',
    mark: '✦',
    accent: '#D6B36A',
  },
  {
    number: '03',
    category: 'REAL ESTATE',
    title: 'Give every space room to shine.',
    caption: 'A visual tour with a clear point of view.',
    style: 'real-estate',
    mark: '↗',
    accent: '#4F8DFF',
  },
  {
    number: '04',
    category: 'QUICK TIPS',
    title: 'Useful advice, without the fluff.',
    caption: 'Short, practical, and worth saving.',
    style: 'quick-tips',
    mark: '03',
    accent: '#70C9FF',
  },
  {
    number: '05',
    category: 'CREATOR STORY',
    title: 'Put a human voice to your brand.',
    caption: 'Authentic moments built for the feed.',
    style: 'creator',
    mark: 'TN',
    accent: '#9CCBFF',
  },
  {
    number: '06',
    category: 'BRAND INTRO',
    title: 'Make a strong first impression.',
    caption: 'A brand story in every frame.',
    style: 'brand-intro',
    mark: '✦',
    accent: '#2F7BFF',
  },
];

export default function VideoReelsShowcase() {
  return (
    <section className={styles.section} aria-labelledby="video-reels-title">
      <div className={styles.heading}>
        <div>
          <span className={styles.kicker}>
            <span aria-hidden="true"/>
            SHORT-FORM / REELS
          </span>
          <h3 id="video-reels-title">
            Vertical video, <span>made for the scroll.</span>
          </h3>
          <p>Reel concepts built around your story, your audience, and the next step you want them to take.</p>
        </div>
        <div className={styles.count}>
          <strong>06</strong>
          <span>REEL CONCEPTS</span>
        </div>
      </div>

      <div className={styles.grid}>
        {REELS.map((reel, index) => (
          <article
            key={reel.number}
            className={styles.card}
            style={{ '--reel-accent': reel.accent }}
          >
            <div className={styles.screen} data-reel={reel.style}>
              <div className={styles.screenTop}>
                <span className={styles.brandMark}>TN</span>
                <span>TOPNOTCH / REEL</span>
                <span>{reel.number}</span>
              </div>

              <div className={styles.stage} aria-hidden="true">
                <span className={styles.stageShape}/>
                <span className={styles.stageOrb}/>
                <span className={styles.stageMark}>{reel.mark}</span>
                <div className={styles.soundBars}>
                  {SOUND_BARS.map((height, barIndex) => (
                    <i key={barIndex} style={{ height: `${height}px` }}/>
                  ))}
                </div>
              </div>

              <span className={styles.play} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5.7c0-.8.9-1.3 1.6-.9l10.1 6.1c.7.4.7 1.4 0 1.8L9.6 18.8c-.7.4-1.6-.1-1.6-.9V5.7z"/>
                </svg>
              </span>

              <div className={styles.copy}>
                <span className={styles.category}>{reel.category}</span>
                <strong>{reel.title}</strong>
                <p>{reel.caption}</p>
              </div>

              <div className={styles.progress} aria-hidden="true">
                <span/>
                <small>0:15</small>
              </div>
            </div>

            <div className={styles.caption}>
              <span>CONCEPT PLACEHOLDER</span>
              <span>REEL / 0{index + 1}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
