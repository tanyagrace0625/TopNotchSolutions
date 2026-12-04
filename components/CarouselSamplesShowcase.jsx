'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { portfolioProjects } from '@/lib/portfolio-media';
import styles from './CarouselSamplesShowcase.module.css';

function CarouselFeature({ project, index }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const activeSlide = project.images[activeIndex];
  const headingId = `portfolio-${project.id}-title`;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(preference.matches);

    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isPaused || isHovered || isFocused || prefersReducedMotion) return undefined;
    const interval = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % project.images.length);
    }, 5000);
    return () => window.clearInterval(interval);
  }, [isPaused, isHovered, isFocused, prefersReducedMotion, project.images.length]);

  const selectSlide = (slideIndex) => {
    setActiveIndex(slideIndex);
    setIsPaused(true);
  };

  return (
    <section
      id={project.id}
      className={`${styles.section} ${index % 2 === 1 ? styles.reverse : ''}`}
      aria-labelledby={headingId}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      <div className={styles.previewFrame}>
        <div className={styles.windowBar}>
          <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
          <span>{project.title}</span>
          <span>{activeIndex + 1} / {project.images.length}</span>
        </div>

        <div className={styles.slideStage}>
          <div
            key={activeSlide.src}
            className={styles.slide}
            style={{ '--slide-accent': project.color }}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${activeIndex + 1} of ${project.images.length}`}
            aria-live={isPaused ? 'polite' : 'off'}
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.title}
              fill
              sizes="(max-width: 900px) 90vw, 50vw"
            />
          </div>
        </div>

        <div className={styles.previewFooter}>
          <a className={styles.fullImage} href={activeSlide.src} target="_blank" rel="noopener noreferrer">
            View full image
          </a>
          <div className={styles.controls}>
            <div className={styles.dots} role="group" aria-label="Choose a portfolio slide">
              {project.images.map((slide, slideIndex) => (
                <button
                  key={slide.src}
                  type="button"
                  className={slideIndex === activeIndex ? styles.activeDot : styles.dot}
                  onClick={() => selectSlide(slideIndex)}
                  aria-label={`Show slide ${slideIndex + 1}`}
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
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d={isPaused ? 'M5 3.8c0-.6.7-.9 1.2-.6l6.1 4.1a.8.7 0 0 1 0 1.4l-6.1 4.1c-.5.3-1.2-.1-1.2-.7V3.8z' : 'M4.5 3.5h2.7v9H4.5zm4.3 0h2.7v9H8.8z'} />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <h3 id={headingId}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
      </div>
    </section>
  );
}

export default function CarouselSamplesShowcase() {
  return (
    <div className={styles.stack}>
      {Object.values(portfolioProjects).map((project, index) => (
        <CarouselFeature key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}
