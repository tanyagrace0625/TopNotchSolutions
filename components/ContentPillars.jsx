'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { portfolioProjects, portfolioVideos, roseCarousel } from '@/lib/portfolio-media';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VideoReelsShowcase from './VideoReelsShowcase';
import CarouselSamplesShowcase from './CarouselSamplesShowcase';
import WebsiteDesignShowcase from './WebsiteDesignShowcase';

gsap.registerPlugin(ScrollTrigger);

const DISCIPLINES = [
  { day: '01', pillar: 'Brand Identity', color: '#D6B36A' },
  { day: '02', pillar: 'Sample Videos', color: '#5EE7FF' },
  { day: '03', pillar: 'Funnels & Leads', color: '#4F8DFF' },
  { day: '04', pillar: 'Email Marketing', color: '#70C9FF' },
  { day: '05', pillar: 'Analytics', color: '#2F7BFF' },
];

const { identity, campaign, graphic, funnels, newsletter, email } = portfolioProjects;

function previews(project, indexes = project.images.keys()) {
  return Array.from(indexes, index => ({ ...project.images[index], color: project.color }));
}

const SHOWCASE_ROWS = [
  {
    id: roseCarousel.id,
    title: roseCarousel.title,
    subtitle: roseCarousel.description,
    duration: '96s',
    items: previews(roseCarousel),
  },
  {
    title: 'Brand & Visual Design',
    subtitle: 'Identity systems, campaign graphics, and visual designs.',
    duration: '48s',
    items: [...previews(identity, [0, 1]), ...previews(campaign, [0, 1]), ...previews(graphic, [0, 2])],
  },
  {
    title: 'Video & Social Content',
    subtitle: 'Preview the six video samples, with full playback below.',
    duration: '54s',
    items: portfolioVideos.map(video => ({ src: video.poster, title: video.title, color: video.color })),
  },
  {
    title: 'Growth & Digital Systems',
    subtitle: 'Selected funnels, newsletters, email designs, and reporting.',
    duration: '51s',
    items: [...previews(funnels, [0, 2]), ...previews(newsletter, [0, 2]), ...previews(email, [0, 1])],
  },
];

export default function ContentPillars() {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillars__header', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 78%', once: true },
      });
      gsap.from('.pillars__schedule', {
        x: 36,
        opacity: 0,
        duration: 0.8,
        delay: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 78%', once: true },
      });

      gsap.to('.pillars__bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.4 },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  const renderShowcaseCards = (items) => items.map((item) => (
    <article
      key={item.src}
      className="pillars__showcase-card"
      style={{ '--showcase-accent': item.color }}
    >
      <div className="pillars__showcase-art">
        <Image src={item.src} alt="" fill sizes="(max-width: 768px) 270px, 340px" />
      </div>
      <div className="pillars__showcase-caption">{item.title}</div>
    </article>
  ));

  return (
    <section className="pillars section-padding" ref={ref}>
      <div className="pillars__bg bg-grid"/>

      <div className="container">
        {/* Header */}
        <div className="pillars__header">
          <div className="section-label">Portfolio Highlights</div>
          <div className="pillars__header-grid">
            <div>
              <h2 className="text-h1">
                Work That Makes<br/>
                <span className="text-gradient">Your Brand Visible.</span>
              </h2>
              <p className="text-muted pillars__sub">
                A selection of the strategic, creative, and growth-focused work we bring together for ambitious businesses.
              </p>
              <a href="#video-reels" className="pillars__portfolio-link">
                Watch video samples
                <span aria-hidden="true">↓</span>
              </a>
            </div>

            {/* Weekly schedule */}
            <div className="pillars__schedule glass-card">
              <Image className="pillars__schedule-cover" src="/portfolio/cover/cover-01.webp" alt="" fill sizes="(max-width: 768px) 90vw, 380px" />
              <div className="pillars__sch-title">Selected disciplines</div>
              {DISCIPLINES.map((item) => (
                <div key={item.day} className="pillars__sch-row">
                  <span className="pillars__sch-day">{item.day}</span>
                  <div className="pillars__sch-tag" style={{ color: item.color, background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                    {item.pillar}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <CarouselSamplesShowcase />

        <div className="pillars__showcase" aria-label="Portfolio highlights">
          {SHOWCASE_ROWS.map((row, index) => (
            <section id={row.id} className="pillars__showcase-row" key={row.title} aria-labelledby={`showcase-title-${index}`}>
              <div className="pillars__showcase-heading">
                <div>
                  <h3 id={`showcase-title-${index}`}>{row.title}</h3>
                  <p>{row.subtitle}</p>
                </div>
              </div>
              <div className="pillars__showcase-viewport">
                <div className="pillars__showcase-track" style={{ '--showcase-duration': row.duration }}>
                  <div className="pillars__showcase-group">{renderShowcaseCards(row.items)}</div>
                  <div className="pillars__showcase-group" aria-hidden="true">{renderShowcaseCards(row.items)}</div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <VideoReelsShowcase />

        <WebsiteDesignShowcase />
      </div>

      <style>{`
        .pillars {
          position: relative;
          background:
            radial-gradient(ellipse at 82% 18%, rgba(37,99,235,.16), transparent 34%),
            linear-gradient(150deg, #080f24, #0b1429 55%, #07101f);
          overflow: hidden;
          isolation: isolate;
        }
        .pillars__bg {
          position: absolute;
          inset: -12% 0;
          opacity: .25;
          background-image:
            linear-gradient(rgba(143,214,255,.14) 1px, transparent 1px),
            linear-gradient(90deg, rgba(143,214,255,.14) 1px, transparent 1px),
            radial-gradient(ellipse at 50% 50%, rgba(47,123,255,.18), transparent 68%);
          background-size: 58px 58px, 58px 58px, auto;
          mask-image: radial-gradient(ellipse at center, black 10%, transparent 82%);
          pointer-events: none;
          z-index: -1;
        }
        .pillars > .container { position: relative; z-index: 1; }
        .pillars__header { margin-bottom: 48px; position: relative; z-index: 1; }
        .pillars__header-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(300px, .85fr);
          gap: clamp(32px, 5vw, 72px);
          align-items: center;
          margin-top: 24px;
        }
        .pillars__sub { margin-top: 16px; margin-bottom: 24px; line-height: 1.7; }
        .pillars__portfolio-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: #b8e4ff;
          font: 700 .88rem var(--font-accent);
          text-decoration: none;
          transition: color .25s ease, gap .25s ease;
        }
        .pillars__portfolio-link span { color: #5ee7ff; font-size: 1.15rem; }
        .pillars__portfolio-link:hover { color: white; gap: 15px; }

        .pillars__schedule-cover { object-fit: cover; opacity: .16; pointer-events: none; }
        .pillars__schedule { position: relative; overflow: hidden; isolation: isolate; }
        .pillars__schedule > :not(img) { position: relative; }
        .pillars__schedule {
          padding: 22px 26px;
          border-color: rgba(136,190,255,.16);
          border-radius: 18px;
          background:
            radial-gradient(ellipse at 100% 0%, rgba(76,156,255,.12), transparent 55%),
            linear-gradient(135deg, rgba(20,43,82,.64), rgba(7,19,40,.78));
          box-shadow: inset 0 1px rgba(255,255,255,.05), 0 24px 64px rgba(0,0,0,.2);
        }
        .pillars__sch-title { font-family: var(--font-heading); font-weight: 700; font-size: 0.86rem; margin-bottom: 12px; }
        .pillars__sch-row { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--color-border); }
        .pillars__sch-row:last-child { border-bottom: none; }
        .pillars__sch-day { font-family: var(--font-accent); font-weight: 700; font-size: 0.8rem; width: 40px; color: var(--color-muted); flex-shrink: 0; }
        .pillars__sch-tag { padding: 3px 12px; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 600; font-family: var(--font-accent); }

        .pillars__showcase { display: flex; flex-direction: column; gap: 42px; margin: 0 0 76px; }
        .pillars__showcase-row { min-width: 0; scroll-margin-top: calc(var(--navbar-height) + 20px); }
        .pillars__showcase-heading {
          display: flex; align-items: end; justify-content: space-between; gap: 20px;
          margin-bottom: 16px;
        }
        .pillars__showcase-heading h3 {
          color: var(--color-white);
          font: 700 clamp(1.05rem, 2vw, 1.35rem) var(--font-heading);
          letter-spacing: -.035em;
        }
        .pillars__showcase-heading p { margin-top: 5px; color: var(--color-muted); font-size: .8rem; line-height: 1.5; }
        .pillars__showcase-heading > span {
          flex-shrink: 0; padding: 6px 9px;
          border: 1px solid rgba(136,190,255,.16);
          border-radius: var(--radius-full);
          background: rgba(15,35,67,.48);
          color: #a7c7ed;
          font: 700 .58rem var(--font-accent);
          letter-spacing: .1em;
        }
        .pillars__showcase-viewport {
          overflow: hidden;
          position: relative;
          margin-inline: calc((100% - 100vw) / 2);
          padding: 4px max(24px, calc((100vw - 1200px) / 2)) 12px;
          mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
        }
        .pillars__showcase-track {
          display: flex;
          width: max-content;
          animation: pillars-marquee-right var(--showcase-duration, 50s) linear infinite;
          will-change: transform;
        }
        .pillars__showcase-row:nth-child(even) .pillars__showcase-track {
          animation-direction: reverse;
        }
        .pillars__showcase-viewport:hover .pillars__showcase-track { animation-play-state: paused; }
        .pillars__showcase-group { display: flex; flex: 0 0 auto; gap: 16px; padding-right: 16px; }
        .pillars__showcase-card {
          flex: 0 0 clamp(250px, 27vw, 340px);
          overflow: hidden;
          border: 1px solid rgba(145,195,255,.17);
          border-radius: 15px;
          background: linear-gradient(145deg, rgba(18,39,73,.84), rgba(7,16,33,.93));
          box-shadow: inset 0 1px rgba(255,255,255,.045), 0 18px 42px rgba(0,0,0,.2);
          backdrop-filter: blur(14px);
          transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
        }
        .pillars__showcase-card:hover {
          transform: translateY(-4px);
          border-color: color-mix(in srgb, var(--showcase-accent) 48%, transparent);
          box-shadow: inset 0 1px rgba(255,255,255,.06), 0 22px 48px rgba(0,0,0,.28), 0 0 28px color-mix(in srgb, var(--showcase-accent) 12%, transparent);
        }
        .pillars__showcase-art {
          position: relative;
          height: 184px;
          overflow: hidden;
          background: linear-gradient(145deg, rgba(19,39,70,.95), rgba(8,17,34,.97));
        }
        .pillars__showcase-art img {
          object-fit: contain;
          padding: 8px;
        }
        .pillars__showcase-caption {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
          padding: 12px 15px;
          color: #e8f0fc;
          font: 650 .82rem var(--font-heading);
        }
        @keyframes pillars-marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        @media (max-width: 1024px) {
          .pillars__header-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .pillars__header { margin-bottom: 32px; }
          .pillars__header-grid { gap: 26px; }
          .pillars__showcase { gap: 32px; margin-bottom: 56px; }
          .pillars__showcase-heading { flex-direction: column; align-items: flex-start; gap: 8px; }
          .pillars__showcase-heading > span { font-size: .48rem; }
          .pillars__showcase-viewport { margin-inline: -24px; padding-inline: 24px; }
          .pillars__showcase-card { flex-basis: 270px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pillars__portfolio-link { transition: none; }
          .pillars__showcase-viewport { overflow-x: auto; }
          .pillars__showcase-track { animation: none; transform: none; }
        }
      `}</style>
    </section>
  );
}
