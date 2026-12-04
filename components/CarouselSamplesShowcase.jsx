'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { portfolioProjects } from '@/lib/portfolio-media';
import styles from './CarouselSamplesShowcase.module.css';

function CarouselFeature({ project, index }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullImage, setFullImage] = useState(null);
  const dialogRef = useRef(null);
  const activeSlide = project.images[activeIndex];
  const headingId = `portfolio-${project.id}-title`;

  useEffect(() => {
    if (fullImage) return undefined;
    const interval = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % project.images.length);
    }, 3000);
    return () => window.clearInterval(interval);
  }, [activeIndex, fullImage, project.images.length]);

  const selectSlide = (slideIndex) => {
    setActiveIndex(slideIndex);
  };

  const openFullImage = () => {
    setFullImage(activeSlide);
    dialogRef.current?.showModal();
  };

  return (
    <section
      id={project.id}
      className={`${styles.section} ${index % 2 === 1 ? styles.reverse : ''}`}
      aria-labelledby={headingId}
      aria-roledescription="carousel"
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
            aria-live="off"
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
          <button type="button" className={styles.fullImage} aria-haspopup="dialog" onClick={openFullImage}>
            <Maximize2 size={14} aria-hidden="true" />
            View full image
          </button>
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
        </div>
      </div>

      <div className={styles.details}>
        <h3 id={headingId}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby={`${headingId}-preview`}
        onClose={() => setFullImage(null)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.dialogBar}>
          <h4 id={`${headingId}-preview`}>{fullImage?.title || project.title}</h4>
          <form method="dialog">
            <button type="submit" className={styles.closeButton} aria-label="Close full image">
              <X size={20} aria-hidden="true" />
            </button>
          </form>
        </div>
        <div className={styles.dialogImage}>
          {fullImage && <Image src={fullImage.src} alt={fullImage.title} fill sizes="(max-width: 900px) 94vw, 1200px" unoptimized />}
        </div>
      </dialog>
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
