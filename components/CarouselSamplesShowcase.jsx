'use client';
import { useEffect, useState } from 'react';
import styles from './CarouselSamplesShowcase.module.css';

const PROJECTS = [
  {
    id: 'brand',
    number: '01',
    category: 'CAROUSEL DESIGN',
    heading: 'Pixel-perfect stories.',
    headingAccent: 'Made to be swiped.',
    description: 'A cohesive set of branded slides that makes your message clear, keeps people swiping, and gives every idea a polished finish.',
    capabilities: ['Brand-led visual systems', 'Social media kits', 'Swipeable story layouts', 'Campaign graphics'],
    tags: ['Carousel Design', 'Brand Identity', 'Social Content', 'Creative Direction'],
    slides: [
      { number: '01', kicker: 'THE BRAND PLAYBOOK', title: 'Make your brand impossible to ignore.', body: 'A clear point of view makes every slide feel unmistakably yours.', symbol: 'TN', color: '#5EE7FF', tag: 'BRAND / 01' },
      { number: '02', kicker: 'ONE IDEA, A WHOLE STORY', title: 'Give every swipe a reason.', body: 'Turn useful ideas into a visual story people want to finish.', symbol: '02', color: '#D6B36A', tag: 'STORY / 02' },
      { number: '03', kicker: 'MAKE THE NEXT MOVE', title: 'Make your next step clear.', body: 'A thoughtful sequence guides your audience from interest to action.', symbol: '↗', color: '#4F8DFF', tag: 'GROWTH / 03' },
      { number: '04', kicker: 'MADE TO BE SAVED', title: 'Create something worth keeping.', body: 'Practical, well-designed content that keeps delivering value.', symbol: '✦', color: '#70C9FF', tag: 'VALUE / 04' },
      { number: '05', kicker: 'THE LASTING IMPRESSION', title: 'Close with confidence.', body: 'End with a memorable message and a natural next step.', symbol: '↻', color: '#9CCBFF', tag: 'IMPACT / 05' },
    ],
  },
  {
    id: 'campaign',
    number: '02',
    category: 'SOCIAL CAMPAIGNS',
    heading: 'Campaigns with a point of view.',
    headingAccent: 'Made to move people.',
    description: 'A series of connected campaign visuals that bring your offer to life and keep your brand recognizable across every swipe.',
    capabilities: ['Campaign art direction', 'Branded social assets', 'Product storytelling', 'Consistent visual language'],
    tags: ['Campaign Creative', 'Social Kits', 'Visual Storytelling', 'Brand Systems'],
    slides: [
      { number: '01', kicker: 'CAMPAIGN / INTRO', title: 'Start with what makes you different.', body: 'Set the scene with a confident, recognizable first slide.', symbol: '✦', color: '#D6B36A', tag: 'INTRO / 01' },
      { number: '02', kicker: 'CAMPAIGN / VALUE', title: 'Show the value, simply.', body: 'Turn your best benefits into clear, memorable visuals.', symbol: '02', color: '#5EE7FF', tag: 'VALUE / 02' },
      { number: '03', kicker: 'CAMPAIGN / DETAIL', title: 'Make the details matter.', body: 'Use visual rhythm to make important information easy to follow.', symbol: 'TN', color: '#4F8DFF', tag: 'DETAIL / 03' },
      { number: '04', kicker: 'CAMPAIGN / ACTION', title: 'Finish with a clear next step.', body: 'Give your audience a reason and a way to respond.', symbol: '↗', color: '#70C9FF', tag: 'ACTION / 04' },
    ],
  },
  {
    id: 'content',
    number: '03',
    category: 'EDUCATIONAL CONTENT',
    heading: 'Useful ideas.',
    headingAccent: 'Beautifully told.',
    description: 'Easy-to-follow carousel concepts that turn your knowledge into helpful content people can save, share, and return to.',
    capabilities: ['Content-led design', 'Information hierarchy', 'Educational series', 'Save-worthy visuals'],
    tags: ['Content Strategy', 'Carousel Series', 'Editorial Design', 'Audience Growth'],
    slides: [
      { number: '01', kicker: 'A QUICK GUIDE', title: 'Start with one useful idea.', body: 'A focused opening makes people want to learn more.', symbol: '01', color: '#5EE7FF', tag: 'LEARN / 01' },
      { number: '02', kicker: 'BREAK IT DOWN', title: 'Make each step easy to follow.', body: 'Simple structure helps your audience find the signal.', symbol: '02', color: '#4F8DFF', tag: 'CLARITY / 02' },
      { number: '03', kicker: 'PUT IT TO WORK', title: 'Turn insight into action.', body: 'Practical takeaways make good content more useful.', symbol: '↗', color: '#D6B36A', tag: 'ACTION / 03' },
      { number: '04', kicker: 'SAVE THIS FOR LATER', title: 'End with something worth keeping.', body: 'A strong close keeps your message in mind.', symbol: '✦', color: '#70C9FF', tag: 'RECALL / 04' },
    ],
  },
];

function CarouselFeature({ project, index }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const activeSlide = project.slides[activeIndex];

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () => setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);
    return () => motionPreference.removeEventListener('change', updateMotionPreference);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % project.slides.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isHovered, isPaused, prefersReducedMotion, project.slides.length]);

  const selectSlide = (slideIndex) => {
    setActiveIndex(slideIndex);
    setIsPaused(true);
  };

  const sectionClass = `${styles.section} ${index % 2 === 1 ? styles.reverse : ''}`;
  const headingId = `carousel-samples-${project.id}-title`;

  return (
    <section
      className={sectionClass}
      aria-labelledby={headingId}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.previewFrame}>
        <div className={styles.windowBar}>
          <span className={styles.windowDots} aria-hidden="true"><i/><i/><i/></span>
          <span>TOPNOTCH / CAROUSEL DESIGN</span>
          <span>{activeSlide.number} / {String(project.slides.length).padStart(2, '0')}</span>
        </div>

        <div className={styles.slideStage}>
          <div
            key={activeSlide.number}
            className={styles.slide}
            style={{ '--slide-accent': activeSlide.color }}
            data-slide={activeIndex + 1}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${project.slides.length}`}
            aria-live="off"
          >
            <div className={styles.slideCopy}>
              <span className={styles.slideKicker}>{activeSlide.kicker}</span>
              <h3>{activeSlide.title}</h3>
              <p>{activeSlide.body}</p>
              <span className={styles.slideTag}>{activeSlide.tag}</span>
            </div>

            <div className={styles.slideArtwork} aria-hidden="true">
              <span className={styles.artworkShape}/>
              <span className={styles.artworkRing}/>
              <span className={styles.artworkMark}>{activeSlide.symbol}</span>
              <span className={styles.artworkLight}/>
            </div>

            <span className={styles.slideIndex}>{activeSlide.number}</span>
          </div>
        </div>

        <div className={styles.previewFooter}>
          <span>CAROUSEL / CONCEPT PLACEHOLDER</span>
          <div className={styles.controls}>
            <div className={styles.dots} aria-label="Choose a carousel concept slide">
              {project.slides.map((slide, slideIndex) => (
                <button
                  key={slide.number}
                  type="button"
                  className={slideIndex === activeIndex ? styles.activeDot : styles.dot}
                  onClick={() => selectSlide(slideIndex)}
                  aria-label={`Show slide ${slide.number}: ${slide.kicker}`}
                  aria-pressed={slideIndex === activeIndex}
                />
              ))}
            </div>
            {!prefersReducedMotion && (
              <button
                type="button"
                className={styles.playbackButton}
                onClick={() => setIsPaused(paused => !paused)}
                aria-label={isPaused ? 'Resume automatic slide changes' : 'Pause automatic slide changes'}
                title={isPaused ? 'Resume automatic slide changes' : 'Pause automatic slide changes'}
              >
                {isPaused ? (
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M5 3.8c0-.6.7-.9 1.2-.6l6.1 4.1a.8.8 0 0 1 0 1.3l-6.1 4.1c-.5.3-1.2 0-1.2-.6V3.8z"/>
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M4.5 3.5h2.7v9H4.5zm4.3 0h2.7v9H8.8z"/>
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <div className={styles.eyebrow}>
          <span>{project.number}</span>
          <i aria-hidden="true"/>
          <span>{project.category}</span>
        </div>
        <h2 id={headingId}>
          {project.heading}<br/>
          <span>{project.headingAccent}</span>
        </h2>
        <p className={styles.description}>{project.description}</p>

        <div className={styles.capabilities}>
          <span className={styles.sectionLabel}>CAPABILITIES</span>
          <ul>
            {project.capabilities.map((capability) => (
              <li key={capability}>
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor"/>
                  <path d="m5 8 2 2 4-4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {capability}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.tags} aria-label="Carousel design services">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </section>
  );
}

export default function CarouselSamplesShowcase() {
  return (
    <div className={styles.stack}>
      {PROJECTS.map((project, index) => (
        <CarouselFeature key={project.id} project={project} index={index}/>
      ))}
    </div>
  );
}
