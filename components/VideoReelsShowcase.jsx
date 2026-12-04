import { portfolioVideos } from '@/lib/portfolio-media';
import styles from './VideoReelsShowcase.module.css';

export default function VideoReelsShowcase() {
  return (
    <section id="video-reels" className={styles.section} aria-labelledby="video-reels-title">
      <div className={styles.heading}>
        <div>
          <h3 id="video-reels-title">
            Vertical video, <span>made for the scroll.</span>
          </h3>
          <p>Watch the video samples from our portfolio.</p>
        </div>
      </div>

      <div className={styles.grid}>
        {portfolioVideos.map(video => (
          <article
            id={video.id}
            key={video.id}
            className={styles.card}
            style={{ '--reel-accent': video.color }}
          >
            <div className={styles.screen}>
              <video controls playsInline preload="none" poster={video.poster} aria-label={video.title}>
                <source src={video.src} type="video/mp4" />
                <a href={video.src}>Open {video.title.toLowerCase()}</a>
              </video>
            </div>
            <h4 className={styles.caption}>{video.title}</h4>
          </article>
        ))}
      </div>
    </section>
  );
}
