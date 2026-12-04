import styles from './WebsiteDesignShowcase.module.css';

const WEBSITE_CONCEPTS = [
  {
    number: '01',
    type: 'DESKTOP WEBSITE',
    title: 'Business Homepage',
    description: 'A future home for your brand story and services.',
    layout: 'homepage',
    accent: '#5EE7FF',
  },
  {
    number: '02',
    type: 'CAMPAIGN PAGE',
    title: 'Service Landing Page',
    description: 'A focused page concept for a clear next step.',
    layout: 'landing',
    accent: '#D6B36A',
  },
  {
    number: '03',
    type: 'RESPONSIVE DESIGN',
    title: 'Mobile Experience',
    description: 'A polished, mobile-first experience for every screen.',
    layout: 'mobile',
    accent: '#4F8DFF',
  },
];

export default function WebsiteDesignShowcase() {
  return (
    <section className={styles.section} aria-labelledby="website-design-title">
      <div className={styles.header}>
        <div>
          <span className={styles.kicker}>
            <span aria-hidden="true"/>
            WEB DESIGN / COMING SOON
          </span>
          <h3 id="website-design-title">
            Website Design <span>&amp; Development</span>
          </h3>
          <p>We don&apos;t have website projects to showcase yet. These abstract wireframes are placeholders for future work.</p>
        </div>
        <span className={styles.status}>NO LIVE PROJECTS YET</span>
      </div>

      <div className={styles.grid}>
        {WEBSITE_CONCEPTS.map((concept) => (
          <article
            key={concept.number}
            className={styles.card}
            style={{ '--site-accent': concept.accent }}
          >
            <div className={styles.browser}>
              <div className={styles.browserBar}>
                <span className={styles.browserDots} aria-hidden="true"><i/><i/><i/></span>
                <span>YOUR WEBSITE / CONCEPT</span>
                <span>{concept.number}</span>
              </div>

              <div className={styles.mockPage} data-layout={concept.layout} aria-hidden="true">
                <div className={styles.mockNav}>
                  <span className={styles.mockLogo}/>
                  <span className={styles.mockNavLinks}><i/><i/><i/></span>
                  <span className={styles.mockNavButton}/>
                </div>
                <div className={styles.mockHero}>
                  <span className={styles.mockEyebrow}/>
                  <span className={styles.mockHeading}><i/><i/></span>
                  <span className={styles.mockParagraph}><i/><i/><i/></span>
                  <span className={styles.mockCta}/>
                  <span className={styles.mockVisual}>
                    <i/><i/><i/>
                  </span>
                </div>
                <div className={styles.mockCards}>
                  <i/><i/><i/>
                </div>
                <span className={styles.mockFold}/>
              </div>
            </div>

            <div className={styles.cardInfo}>
              <span>{concept.type}</span>
              <h4>{concept.title}</h4>
              <p>{concept.description}</p>
              <div className={styles.placeholderLabel}>
                <i aria-hidden="true"/>
                PLACEHOLDER / NO PROJECT IMAGE
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
