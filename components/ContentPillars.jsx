'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PortfolioPreview from './PortfolioPreview';
import VideoReelsShowcase from './VideoReelsShowcase';
import CarouselSamplesShowcase from './CarouselSamplesShowcase';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    day: '01',
    pillar: 'Brand Identity',
    emoji: '✦',
    visual: 'design',
    previewTitle: 'Build a recognizable brand',
    previewSub: 'Strategy · Visual system',
    color: '#D6B36A',
    desc: 'Clear visual systems that make a business recognizable, credible, and easy to remember.',
    example: 'Your brand should feel as thoughtful and intentional as the business behind it.',
  },
  {
    day: '02',
    pillar: 'Sample Videos',
    emoji: '▶',
    visual: 'video',
    previewTitle: 'Give your story movement',
    previewSub: 'Short-form · Social · Ads',
    color: '#5EE7FF',
    desc: 'Short-form edits and visual stories designed to earn attention and communicate your message quickly.',
    example: 'Every frame should move the audience closer to understanding your value.',
  },
  {
    day: '03',
    pillar: 'Funnels & Leads',
    emoji: '↗',
    visual: 'funnels',
    previewTitle: 'Turn interest into action',
    previewSub: 'Reach · Nurture · Convert',
    color: '#4F8DFF',
    desc: 'Conversion-focused journeys that turn interest into meaningful conversations and qualified opportunities.',
    example: 'A good funnel gives the right person a clear next step.',
  },
  {
    day: '04',
    pillar: 'Newsletter & Email',
    emoji: '✉',
    visual: 'content',
    previewTitle: 'Stay part of the conversation',
    previewSub: 'Useful · Personal · Timely',
    color: '#70C9FF',
    desc: 'Useful, well-structured email content that keeps your audience connected to your business.',
    example: 'Stay relevant by giving people a reason to hear from you again.',
  },
  {
    day: '05',
    pillar: 'Analytics',
    emoji: '◒',
    visual: 'research',
    previewTitle: 'Make the signal clearer',
    previewSub: 'Measure · Learn · Refine',
    color: '#2F7BFF',
    desc: 'Readable performance insights that help you understand what is working and where to focus next.',
    example: 'Better decisions begin with a clearer view of the signal in the noise.',
  },
  {
    day: '06',
    pillar: 'Graphic Design',
    emoji: '◇',
    visual: 'creative',
    previewTitle: 'Make every touchpoint count',
    previewSub: 'Visuals · Campaigns · Brand',
    color: '#9CCBFF',
    desc: 'Campaign graphics and branded visual assets that make every touchpoint feel considered.',
    example: 'Creative consistency turns separate pieces into one recognizable presence.',
  },
];

const DISCIPLINES = [
  { day: '01', pillar: 'Brand Identity', color: '#D6B36A' },
  { day: '02', pillar: 'Sample Videos', color: '#5EE7FF' },
  { day: '03', pillar: 'Funnels & Leads', color: '#4F8DFF' },
  { day: '04', pillar: 'Email Marketing', color: '#70C9FF' },
  { day: '05', pillar: 'Analytics', color: '#2F7BFF' },
];

const SHOWCASE_ROWS = [
  {
    title: 'Brand & Visual Design',
    subtitle: 'Identity systems and campaign graphics made to feel unmistakably yours.',
    duration: '48s',
    items: [
      { title: 'Brand Identity', label: 'VISUAL SYSTEM', headline: 'Make your brand memorable', symbol: 'TN', visual: 'identity', color: '#D6B36A' },
      { title: 'Social Campaign', label: 'CAMPAIGN CREATIVE', headline: 'Show up with intention', symbol: '✦', visual: 'campaign', color: '#5EE7FF' },
      { title: 'Graphic Design', label: 'BRANDED CONTENT', headline: 'One look, every touchpoint', symbol: '✳', visual: 'visual', color: '#4F8DFF' },
      { title: 'Instagram Carousel', label: 'SOCIAL STORY', headline: 'Ideas worth swiping for', symbol: '01', visual: 'carousel', color: '#9CCBFF' },
      { title: 'Marketing Graphics', label: 'VISUAL CAMPAIGN', headline: 'Creative that gets noticed', symbol: '✦', visual: 'campaign', color: '#70C9FF' },
    ],
  },
  {
    title: 'Video & Social Content',
    subtitle: 'Short-form concepts, thumbnails, and motion-first creative.',
    duration: '54s',
    items: [
      { title: 'Short-form Video', label: 'SOCIAL / 9:16', headline: 'Give your story movement', symbol: '▶', visual: 'video', color: '#5EE7FF' },
      { title: 'Video Ad', label: 'CAMPAIGN FILM', headline: 'Make every second count', symbol: '▶', visual: 'video', color: '#4F8DFF' },
      { title: 'YouTube Thumbnail', label: 'VIDEO COVER', headline: 'Earn the first click', symbol: '01', visual: 'thumbnail', color: '#D6B36A' },
      { title: 'Reel Cover', label: 'SOCIAL SERIES', headline: 'A scroll-stopping first frame', symbol: '✦', visual: 'carousel', color: '#9CCBFF' },
      { title: 'Motion Story', label: 'STORY / MOTION', headline: 'Keep your audience watching', symbol: '↗', visual: 'video', color: '#70C9FF' },
    ],
  },
  {
    title: 'Growth & Digital Systems',
    subtitle: 'Thoughtful digital journeys that turn attention into action.',
    duration: '51s',
    items: [
      { title: 'Lead Funnel', label: 'REACH / NURTURE / CONVERT', headline: 'Make the next step clear', symbol: '↗', visual: 'funnels', color: '#4F8DFF' },
      { title: 'Landing Page', label: 'WEB EXPERIENCE', headline: 'Turn visits into momentum', symbol: '↗', visual: 'visual', color: '#5EE7FF' },
      { title: 'Email Marketing', label: 'INBOX / CAMPAIGN', headline: 'Stay part of the conversation', symbol: '✉', visual: 'email', color: '#70C9FF' },
      { title: 'Analytics', label: 'INSIGHT / ACTION', headline: 'See what moves the needle', symbol: '◒', visual: 'analytics', color: '#2F7BFF' },
      { title: 'Content Strategy', label: 'PLAN / CREATE / GROW', headline: 'Build a rhythm that lasts', symbol: '✳', visual: 'identity', color: '#D6B36A' },
    ],
  },
];

export default function ContentPillars() {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cleanups = [];
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.pillar-card');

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

      cards.forEach((card, index) => {
        gsap.from(card, {
          y: 72 + (index % 2) * 18,
          x: index % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: 0.9,
          delay: (index % 2) * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        });

        gsap.to(card.querySelector('[data-parallax-layer]'), {
          yPercent: index % 2 === 0 ? -12 : 12,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        });

        const art = card.querySelector('[data-preview]');
        const onMove = (event) => {
          if (event.pointerType === 'touch') return;
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;
          card.style.setProperty('--pointer-x', `${x * 100}%`);
          card.style.setProperty('--pointer-y', `${y * 100}%`);
          gsap.to(art, {
            rotateY: (x - 0.5) * 9,
            rotateX: (y - 0.5) * -7,
            duration: 0.4,
            ease: 'power2.out',
          });
        };
        const onLeave = () => {
          gsap.to(art, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.7,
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

      gsap.to('.pillars__bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.4 },
      });
    }, section);

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      ctx.revert();
    };
  }, []);

  const renderShowcaseCards = (items) => items.map((item, index) => (
    <article
      key={`${item.title}-${index}`}
      className="pillars__showcase-card"
      style={{ '--showcase-accent': item.color }}
    >
      <div className={`pillars__showcase-art pillars__showcase-art--${item.visual}`}>
        <span className="pillars__showcase-chip">TOPNOTCH / CONCEPT</span>
        <span className="pillars__showcase-shape pillars__showcase-shape--main"/>
        <span className="pillars__showcase-shape pillars__showcase-shape--ring"/>
        <span className="pillars__showcase-symbol">{item.symbol}</span>
        <div className="pillars__showcase-copy">
          <span>{item.label}</span>
          <strong>{item.headline}</strong>
        </div>
      </div>
      <div className="pillars__showcase-caption">
        <span>{item.title}</span>
        <span aria-hidden="true">↗</span>
      </div>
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
              <Link href="/works" className="pillars__portfolio-link">
                Explore the full portfolio
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            {/* Weekly schedule */}
            <div className="pillars__schedule glass-card">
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

        <div className="pillars__showcase" aria-label="Portfolio concept placeholders">
          {SHOWCASE_ROWS.map((row, index) => (
            <section className="pillars__showcase-row" key={row.title} aria-labelledby={`showcase-title-${index}`}>
              <div className="pillars__showcase-heading">
                <div>
                  <h3 id={`showcase-title-${index}`}>{row.title}</h3>
                  <p>{row.subtitle}</p>
                </div>
                <span>CONCEPT PREVIEWS / 0{index + 1}</span>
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
        <CarouselSamplesShowcase />

        {/* Pillar Cards */}
        <div className="pillars__grid">
          {PILLARS.map((p) => (
            <Link
              key={p.day}
              href="/works"
              className="pillar-card glass-card"
              style={{ '--pc': p.color }}
              aria-label={`View ${p.pillar} work in the portfolio`}
            >
              <PortfolioPreview
                number={p.day}
                total={PILLARS.length}
                visual={p.visual}
                symbol={p.emoji}
                title={p.previewTitle}
                subtitle={p.previewSub}
                color={p.color}
                highlight
              />
              <div className="pillar-card__header" style={{ background: `${p.color}10`, borderBottom: `1px solid ${p.color}20` }}>
                <div>
                  <div className="pillar-card__day" style={{ color: p.color }}>{p.day}</div>
                  <div className="pillar-card__pillar">{p.pillar}</div>
                </div>
              </div>
              <div className="pillar-card__body">
                <p className="pillar-card__desc">{p.desc}</p>
                <div className="pillar-card__example">
                  <div className="pillar-card__ex-label">Sample post:</div>
                  <p className="pillar-card__ex-text">&ldquo;{p.example}&rdquo;</p>
                </div>
              </div>
              <div className="pillar-card__bar" style={{ background: p.color }}/>
            </Link>
          ))}
        </div>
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
        .pillars__showcase-row { min-width: 0; }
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
          display: flex;
          height: 166px;
          overflow: hidden;
          align-items: end;
          isolation: isolate;
          padding: 17px;
          background:
            radial-gradient(ellipse at 82% 18%, color-mix(in srgb, var(--showcase-accent) 24%, transparent), transparent 49%),
            linear-gradient(145deg, rgba(19,39,70,.95), rgba(8,17,34,.97));
        }
        .pillars__showcase-art::before {
          position: absolute; z-index: -1; inset: 0;
          background-image:
            linear-gradient(rgba(185,211,247,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(185,211,247,.07) 1px, transparent 1px);
          background-size: 24px 24px;
          content: '';
          mask-image: linear-gradient(135deg, #000, transparent 88%);
        }
        .pillars__showcase-art::after {
          position: absolute; z-index: -1; inset: 0;
          background: linear-gradient(115deg, transparent 26%, rgba(255,255,255,.055) 50%, transparent 72%);
          content: '';
        }
        .pillars__showcase-chip {
          position: absolute; top: 13px; left: 15px;
          padding: 5px 7px;
          border: 1px solid rgba(193,218,250,.17);
          border-radius: 5px;
          background: rgba(8,18,35,.54);
          color: #b7c9e2;
          font: 700 .48rem var(--font-accent);
          letter-spacing: .1em;
          backdrop-filter: blur(8px);
        }
        .pillars__showcase-shape { position: absolute; z-index: -1; display: block; pointer-events: none; }
        .pillars__showcase-shape--main {
          top: 15px; right: 24px;
          width: 112px; height: 112px;
          border: 1px solid color-mix(in srgb, var(--showcase-accent) 58%, transparent);
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--showcase-accent) 38%, transparent), transparent 68%);
          box-shadow: 0 0 44px color-mix(in srgb, var(--showcase-accent) 18%, transparent);
          transform: rotate(-12deg);
        }
        .pillars__showcase-shape--ring {
          top: 35px; right: 3px;
          width: 82px; height: 82px;
          border: 1px solid color-mix(in srgb, var(--showcase-accent) 35%, transparent);
          border-radius: 50%;
          transform: rotate(28deg) scaleX(.58);
        }
        .pillars__showcase-symbol {
          position: absolute; top: 47px; right: 54px;
          color: color-mix(in srgb, var(--showcase-accent) 76%, white);
          font: 700 1.65rem var(--font-heading);
          letter-spacing: -.08em;
          text-shadow: 0 0 22px color-mix(in srgb, var(--showcase-accent) 45%, transparent);
        }
        .pillars__showcase-copy { display: flex; max-width: 72%; flex-direction: column; gap: 5px; }
        .pillars__showcase-copy > span {
          color: color-mix(in srgb, var(--showcase-accent) 78%, white);
          font: 700 .5rem var(--font-accent);
          letter-spacing: .14em;
        }
        .pillars__showcase-copy strong {
          color: #f3f7ff;
          font: 700 1.05rem var(--font-heading);
          letter-spacing: -.045em;
          line-height: 1.15;
          text-wrap: balance;
        }
        .pillars__showcase-art--video .pillars__showcase-shape--main,
        .pillars__showcase-art--thumbnail .pillars__showcase-shape--main {
          top: 29px; right: 17px; width: 135px; height: 79px;
          border-radius: 12px;
          transform: rotate(-8deg);
        }
        .pillars__showcase-art--video .pillars__showcase-symbol,
        .pillars__showcase-art--thumbnail .pillars__showcase-symbol {
          top: 48px; right: 73px; font-size: 1.3rem;
        }
        .pillars__showcase-art--funnels .pillars__showcase-shape--main {
          top: 31px; right: 32px; width: 77px; height: 77px;
          border-radius: 18px 18px 45px 45px;
          transform: rotate(45deg);
        }
        .pillars__showcase-art--email .pillars__showcase-shape--main {
          top: 37px; right: 21px; width: 128px; height: 78px;
          border-radius: 10px;
          background: linear-gradient(145deg, color-mix(in srgb, var(--showcase-accent) 28%, transparent), rgba(9,20,39,.65));
          transform: rotate(5deg);
        }
        .pillars__showcase-art--email .pillars__showcase-shape--ring {
          top: 64px; right: 47px; width: 74px; height: 1px;
          border: 0; border-radius: 0;
          background: color-mix(in srgb, var(--showcase-accent) 45%, transparent);
          box-shadow: 0 12px color-mix(in srgb, var(--showcase-accent) 32%, transparent), 0 24px color-mix(in srgb, var(--showcase-accent) 24%, transparent);
          transform: none;
        }
        .pillars__showcase-art--analytics .pillars__showcase-shape--main {
          top: auto; right: 25px; bottom: 20px; width: 111px; height: 62px;
          border: 0; border-bottom: 1px solid color-mix(in srgb, var(--showcase-accent) 48%, transparent);
          border-radius: 0;
          background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--showcase-accent) 38%, transparent) 0 10px, transparent 10px 19px);
          clip-path: polygon(0 60%, 20% 38%, 40% 54%, 62% 8%, 80% 34%, 100% 0, 100% 100%, 0 100%);
        }
        .pillars__showcase-art--carousel .pillars__showcase-shape--main {
          top: 28px; right: 28px; width: 81px; height: 95px;
          border-radius: 8px;
          transform: rotate(12deg);
        }
        .pillars__showcase-art--carousel .pillars__showcase-shape--ring {
          top: 22px; right: 44px; width: 73px; height: 95px;
          border-radius: 8px;
          background: rgba(10,21,41,.52);
          transform: rotate(-8deg);
        }
        .pillars__showcase-art--visual .pillars__showcase-shape--main {
          top: 28px; right: 35px; width: 84px; height: 84px;
          border-radius: 20px 50% 20px 50%;
          transform: rotate(22deg);
        }
        .pillars__showcase-art--campaign .pillars__showcase-shape--main {
          top: 24px; right: 31px; width: 91px; height: 91px;
          border-radius: 24px;
          transform: rotate(16deg);
        }
        .pillars__showcase-caption {
          display: flex; align-items: center; justify-content: space-between; gap: 10px;
          padding: 12px 15px;
          color: #e8f0fc;
          font: 650 .82rem var(--font-heading);
        }
        .pillars__showcase-caption > span:last-child { color: var(--showcase-accent); font-size: 1rem; }
        @keyframes pillars-marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }

        .pillars__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px 24px;
          align-items: start;
          position: relative;
          z-index: 1;
        }
        .pillar-card:nth-child(even) { margin-top: 54px; }
        .pillar-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
          padding: 0;
          position: relative;
          min-width: 0;
          color: var(--color-white);
          text-decoration: none;
          border: 1px solid rgba(145,195,255,.12);
          background: linear-gradient(155deg, rgba(17,39,77,.76), rgba(7,17,36,.9));
          box-shadow: inset 0 1px rgba(255,255,255,.04), 0 18px 48px rgba(0,0,0,.18);
          transform-style: preserve-3d;
          transition: border-color .3s ease, box-shadow .3s ease, background .3s ease;
          --pointer-x: 50%;
          --pointer-y: 50%;
        }
        .pillar-card::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 2;
          opacity: 0;
          pointer-events: none;
          background: radial-gradient(circle at var(--pointer-x) var(--pointer-y), color-mix(in srgb, var(--pc) 16%, transparent), transparent 52%);
          transition: opacity .3s ease;
        }
        .pillar-card:hover {
          border-color: color-mix(in srgb, var(--pc) 48%, transparent);
          box-shadow: 0 22px 58px rgba(0,0,0,.3), 0 0 32px color-mix(in srgb, var(--pc) 12%, transparent);
        }
        .pillar-card:hover::before, .pillar-card:focus-visible::before { opacity: 1; }
        .pillar-card:focus-visible { outline: 2px solid var(--pc); outline-offset: 4px; }
        .pillar-card__header {
          display: flex;
          align-items: center;
          padding: 16px 18px 12px;
          border-top: 1px solid rgba(255,255,255,.04);
        }
        .pillar-card__day { font-size: 0.72rem; font-weight: 700; font-family: var(--font-accent); letter-spacing: 0.08em; text-transform: uppercase; }
        .pillar-card__pillar { font-family: var(--font-heading); font-weight: 700; font-size: 1rem; margin-top: 2px; }
        .pillar-card__body { padding: 2px 18px 18px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
        .pillar-card__desc { font-size: 0.8rem; color: var(--color-muted); line-height: 1.6; }
        .pillar-card__example {
          background: rgba(255,255,255,0.025);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          padding: 10px 11px;
        }
        .pillar-card__ex-label { font-size: 0.7rem; font-weight: 600; color: var(--color-muted); font-family: var(--font-accent); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.06em; }
        .pillar-card__ex-text { font-size: 0.8rem; color: var(--color-white); line-height: 1.5; font-style: italic; }
        .pillar-card__bar {
          height: 2px;
          transform: scaleX(.14);
          transform-origin: left;
          transition: transform .45s cubic-bezier(.2,.8,.2,1);
        }
        .pillar-card:hover .pillar-card__bar, .pillar-card:focus-visible .pillar-card__bar { transform: scaleX(1); }

        @media (max-width: 1024px) {
          .pillars__header-grid { grid-template-columns: 1fr; }
          .pillars__grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .pillars__grid { grid-template-columns: 1fr; }
          .pillar-card:nth-child(even) { margin-top: 0; }
          .pillars__header { margin-bottom: 32px; }
          .pillars__header-grid { gap: 26px; }
          .pillars__showcase { gap: 32px; margin-bottom: 56px; }
          .pillars__showcase-heading { flex-direction: column; align-items: flex-start; gap: 8px; }
          .pillars__showcase-heading > span { font-size: .48rem; }
          .pillars__showcase-viewport { margin-inline: -24px; padding-inline: 24px; }
          .pillars__showcase-card { flex-basis: 270px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pillar-card, .pillar-card__bar, .pillars__portfolio-link { transition: none; }
          .pillars__showcase-viewport { overflow-x: auto; }
          .pillars__showcase-track { animation: none; transform: none; }
        }
      `}</style>
    </section>
  );
}
