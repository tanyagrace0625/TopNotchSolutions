'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Team.module.css';

gsap.registerPlugin(ScrollTrigger);

const LEADERSHIP = [
  { name: 'Zandra Solis', role: 'Chief Business Officer', photo: 'zandra-solis' },
  { name: 'Alexandra Pine', role: 'Chief Executive Officer', photo: 'alexandra-pine' },
  { name: 'Andrea Pine', role: 'Chief Operating Officer', photo: 'andrea-pine' },
];

const TEAM = [
  { name: 'Hailie Jade Ruiz', role: 'Executive Assistant', photo: 'hailie-jade-ruiz' },
  { name: 'Tanya Grace Gonzaga', role: 'Web & Automation', photo: 'tanya-grace-gonzaga' },
  { name: 'Jasmine Figueroa', role: 'Bookkeeper', photo: 'jasmine-rose-figueroa' },
  { name: 'Krystel Leonardo', role: 'Bookkeeper', photo: 'krystel-leonardo' },
  { name: 'Roselle Ballescas', role: 'Creative Designer', photo: 'roselle-ballescas' },
  { name: 'Mary Rose Albero', role: 'Creative Designer', photo: 'mary-rose-albero' },
  { name: 'Jenny Ramos', role: 'Creative Designer', photo: 'jenny-ramos' },
];

function TeamList({ people, label, variant }) {
  return (
    <ul className={`${styles.list} ${styles[variant]}`} aria-label={label} role="list">
      {people.map(({ name, role, photo }, index) => (
        <li
          className={styles.member}
          data-enter-direction={variant === 'leadership'
            ? index % 2 === 0 ? 'down' : 'up'
            : index % 2 === 0 ? 'right' : 'left'}
          key={photo}
        >
          <div className={styles.details}>
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.role}>{role}</p>
          </div>
          <div className={styles.portrait}>
            <Image src={`/team-portraits/${photo}.webp`} alt="" fill sizes="(max-width: 860px) 33vw, 260px" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Team() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(section.querySelector(`.${styles.intro}`), {
        autoAlpha: 0,
        y: 24,
      }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom top',
          toggleActions: 'play reverse play reverse',
        },
      });

      section.querySelectorAll('[data-enter-direction]').forEach((member) => {
        const direction = member.dataset.enterDirection;
        const from = { autoAlpha: 0, scale: 0.98 };

        if (direction === 'down') from.y = -64;
        if (direction === 'up') from.y = 64;
        if (direction === 'right') from.x = -72;
        if (direction === 'left') from.x = 72;

        gsap.fromTo(member, from, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: member,
            start: 'top 88%',
            end: 'bottom 12%',
            toggleActions: 'play reverse play reverse',
          },
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section id="team" ref={sectionRef} className={`${styles.section} section-padding`} aria-labelledby="team-heading">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="team-heading" className="text-h1">Meet Our <span className="text-gradient">Team.</span></h2>
          <p className="text-large text-muted">Behind Top-Notch Solutions is a team of creative and digital professionals working together to help businesses grow. Different skills, one connected standard.</p>
        </div>
        <div className={styles.roster}>
          <div className={styles.stage}>
            <div className={styles.backdrop} aria-hidden="true" />
            <div className={styles.dots} aria-hidden="true" />
            <TeamList people={LEADERSHIP} label="Leadership" variant="leadership" />
          </div>
          <TeamList people={TEAM} label="Team members" variant="staff" />
        </div>
      </div>
    </section>
  );
}
