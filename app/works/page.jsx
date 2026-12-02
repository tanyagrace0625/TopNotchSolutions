'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '@/components/Navbar';
import PortfolioPreview from '@/components/PortfolioPreview';
import styles from './works.module.css';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_WORKS = [
  {
    number: '01',
    filterGroup: 'content',
    title: 'Content Strategy & Social Media Management',
    category: 'Content systems',
    description: 'Placeholder for content plans, publishing systems, and social campaigns built around a clear brand voice.',
    tags: ['Content planning', 'Social media', 'Community'],
    visual: 'content',
    symbol: '01',
    previewTitle: 'A clearer content rhythm',
    previewSub: 'Plan · Create · Connect',
    color: '#58d8ff',
  },
  {
    number: '02',
    filterGroup: 'growth',
    title: 'Lead Generation & Marketing Funnels',
    category: 'Growth systems',
    description: 'Placeholder for lead capture journeys, landing pages, and conversion-focused campaign flows.',
    tags: ['Landing pages', 'Lead capture', 'Conversion'],
    visual: 'funnels',
    symbol: '↗',
    previewTitle: 'Turn interest into action',
    previewSub: 'Reach · Nurture · Convert',
    color: '#f1bf69',
  },
  {
    number: '03',
    filterGroup: 'design',
    title: 'Graphic Design',
    category: 'Brand expression',
    description: 'Placeholder for brand visuals, social graphics, marketing materials, and creative asset systems.',
    tags: ['Brand identity', 'Graphics', 'Campaigns'],
    visual: 'design',
    symbol: 'Aa',
    previewTitle: 'A more recognizable brand',
    previewSub: 'Consistent by design',
    color: '#ff9cbe',
  },
  {
    number: '04',
    filterGroup: 'content',
    title: 'Video Production',
    category: 'Motion content',
    description: 'Placeholder for short-form reels, promotional videos, and motion-first brand storytelling.',
    tags: ['Reels', 'Promotional', 'Short-form'],
    visual: 'video',
    symbol: '▶',
    previewTitle: 'A story in motion',
    previewSub: 'Frame your next big idea',
    color: '#62e4cf',
  },
  {
    number: '05',
    filterGroup: 'growth',
    title: 'Website Development',
    category: 'Web engineering',
    description: 'Placeholder for landing pages, e-commerce builds, maintenance, and ongoing website support.',
    tags: ['Landing pages', 'E-commerce', 'Support'],
    visual: 'development',
    symbol: '</>',
    previewTitle: 'Built for what comes next',
    previewSub: 'Fast · Flexible · Reliable',
    color: '#75c5ff',
  },
  {
    number: '06',
    filterGroup: 'growth',
    title: 'CRM / GHL Support',
    category: 'Connected operations',
    description: 'Placeholder for GoHighLevel setup, pipeline organization, automations, and client database support.',
    tags: ['GoHighLevel', 'Pipelines', 'Automation'],
    visual: 'crm',
    symbol: '↔',
    previewTitle: 'Keep every lead in motion',
    previewSub: 'One connected client journey',
    color: '#d9b879',
  },
];

const WORK_FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'content', label: 'Content & video' },
  { id: 'design', label: 'Brand & design' },
  { id: 'growth', label: 'Growth systems' },
];

export default function WorksPage() {
  const pageRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleWorkCount = activeFilter === 'all'
    ? SERVICE_WORKS.length
    : SERVICE_WORKS.filter((work) => work.filterGroup === activeFilter).length;

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cleanups = [];
    const context = gsap.context(() => {
      gsap.from('.works-hero-content', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.12,
      });

      gsap.to('.works-hero-glow', {
        yPercent: 30,
        scale: 1.12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.works-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.to('.works-hero-orbit', {
        rotate: 24,
        yPercent: -14,
        ease: 'none',
        scrollTrigger: {
          trigger: '.works-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      const cards = page.querySelectorAll('[data-work-card]');
      cards.forEach((card, index) => {
        const from = {
          autoAlpha: 0,
          y: index % 2 === 0 ? 56 : 78,
          x: index % 2 === 0 ? -18 : 18,
        };
        gsap.fromTo(card, from, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });

        gsap.to(card.querySelector('[data-parallax-layer]'), {
          yPercent: index % 2 === 0 ? -10 : 10,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        const preview = card.querySelector('[data-preview]');
        const onMove = (event) => {
          if (event.pointerType === 'touch') return;
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.setProperty('--pointer-x', `${x * 100}%`);
          card.style.setProperty('--pointer-y', `${y * 100}%`);
          gsap.to(preview, {
            rotateY: (x - 0.5) * 5,
            rotateX: (y - 0.5) * -4,
            duration: 0.45,
            ease: 'power2.out',
          });
        };
        const onLeave = () => {
          gsap.to(preview, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.65,
            ease: 'power3.out',
          });
        };
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', onMove);
          card.removeEventListener('pointerleave', onLeave);
        });
      });

      gsap.from('.works-end-content', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.works-end',
          start: 'top 82%',
          once: true,
        },
      });
    }, page);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeFilter]);

  return (
    <div className={styles.page} ref={pageRef}>
      <Navbar />
      <main>
        <section className={`${styles.hero} works-hero`}>
          <div className={`${styles.heroGlow} works-hero-glow`} aria-hidden="true" />
          <div className={`${styles.heroOrbit} works-hero-orbit`} aria-hidden="true" />
          <div className={styles.heroGrid} aria-hidden="true" />
          <div className={`${styles.heroContent} works-hero-content`}>
            <p className={styles.eyebrow}><span /> Top-Notch Solutions / Portfolio Preview</p>
            <h1>Ideas made<br /><span>visible.</span></h1>
            <p className={styles.heroDescription}>
              Explore the work we do across content, design, technology, and business support.
              Each tile is a portfolio placeholder ready for a future project showcase.
            </p>
            <a className={styles.scrollCue} href="#service-work">
              <span className={styles.scrollCueLine} />
              Scroll to explore
              <span className={styles.scrollCueCount}>{SERVICE_WORKS.length} previews</span>
            </a>
          </div>
          <div className={styles.heroCoordinates} aria-hidden="true">
            <span>TOP / 2026</span>
            <span>CREATIVE OPERATIONS</span>
          </div>
        </section>

        <section id="service-work" className={styles.workSection} aria-labelledby="works-heading">
          <div className={styles.workHeader}>
            <div>
              <p className={styles.eyebrow}>The portfolio / 01—{String(SERVICE_WORKS.length).padStart(2, '0')}</p>
              <h2 id="works-heading">Selected<br /><span>works.</span></h2>
            </div>
            <p className={styles.workIntro}>
              Explore concept previews across content, design, and growth. These placeholders will be
              replaced with approved project work as the portfolio grows.
            </p>
          </div>

          <div className={styles.galleryControls}>
            <p className={styles.viewingLabel}>
              <span>Viewing</span>
              {WORK_FILTERS.find((filter) => filter.id === activeFilter)?.label}
            </p>
            <div className={styles.workFilters} role="group" aria-label="Filter portfolio work">
              {WORK_FILTERS.map((filter) => (
                <button
                  className={styles.filterButton}
                  type="button"
                  key={filter.id}
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <p className={styles.resultCount} aria-live="polite">
              {String(visibleWorkCount).padStart(2, '0')} concept {visibleWorkCount === 1 ? 'preview' : 'previews'}
            </p>
          </div>

          <div className={styles.workGrid}>
            {SERVICE_WORKS.map((work) => (
              <article
                className={styles.workCard}
                data-work-card
                hidden={activeFilter !== 'all' && work.filterGroup !== activeFilter}
                key={work.number}
                style={{ '--work-accent': work.color }}
              >
                <PortfolioPreview
                  number={work.number}
                  total={SERVICE_WORKS.length}
                  visual={work.visual}
                  symbol={work.symbol}
                  title={work.previewTitle}
                  subtitle={work.previewSub}
                  color={work.color}
                />

                <div className={styles.cardInfo}>
                  <div className={styles.cardTopline}>
                    <span>{work.category}</span>
                    <span>{work.number}</span>
                  </div>
                  <h3>{work.title}</h3>
                  <p>{work.description}</p>
                  <ul className={styles.tags} aria-label={`${work.title} service areas`}>
                    {work.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <div className={styles.cardGlow} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.endSection} works-end`}>
          <div className={`${styles.endContent} works-end-content`}>
            <p className={styles.eyebrow}>Have a project in mind?</p>
            <h2>Let’s make your<br /><span>next idea real.</span></h2>
            <Link href="/#contact" className={styles.endLink}>
              Work with us <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className={styles.endGlow} aria-hidden="true" />
        </section>
      </main>
    </div>
  );
}