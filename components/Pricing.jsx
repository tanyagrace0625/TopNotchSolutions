import Link from 'next/link';
import { Boxes, MessageSquareText, SlidersHorizontal, Target } from 'lucide-react';
import styles from './Pricing.module.css';

const quoteFactors = [
  {
    icon: Target,
    title: 'Scope of work',
    description: 'We start with your goals and the deliverables that will move your business forward.',
  },
  {
    icon: Boxes,
    title: 'Specialist support',
    description: 'Your quote reflects the mix of design, content, web, and growth expertise your project calls for.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Room to adjust',
    description: 'As your priorities change, we can revisit the scope and agree on what support makes sense next.',
  },
];

export default function Pricing({ standalone = false }) {
  const Heading = standalone ? 'h1' : 'h2';

  return (
    <section
      id="pricing"
      className={standalone ? `${styles.section} ${styles.standalone}` : styles.section}
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <header className={styles.header}>
          <p className={`section-label ${styles.label}`}>Pricing</p>
          <Heading id="pricing-heading" className={styles.title}>
            A custom quote for <span className="text-gradient">the work you need.</span>
          </Heading>
          <p className={styles.intro}>
            Tell us what you&apos;re working toward. We&apos;ll recommend a clear scope and quote
            based on the work and the support you need.
          </p>
        </header>

        <div className={styles.factors}>
          {quoteFactors.map(({ icon: Icon, title, description }) => (
            <article className={styles.card} key={title}>
              <div className={styles.icon}><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className={styles.quote}>
          <div>
            <h3>Have a project in mind?</h3>
            <p>Share a few details about your business, your goals, and your timeline.</p>
          </div>
          <Link href={standalone ? '/#contact' : '#contact'} className={styles.button}>
            <MessageSquareText size={18} aria-hidden="true" />
            Request a custom quote
          </Link>
        </div>
      </div>
    </section>
  );
}
