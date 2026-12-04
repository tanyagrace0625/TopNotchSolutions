'use client';

import { useEffect, useRef } from 'react';
import styles from './PageMotion.module.css';

export default function PageMotion({ children, className }) {
  const pageRef = useRef(null);
  const exitRef = useRef(null);

  useEffect(() => {
    const resetExit = () => {
      exitRef.current?.cancel();
      exitRef.current = null;
    };

    window.addEventListener('pageshow', resetExit);
    return () => {
      window.removeEventListener('pageshow', resetExit);
      resetExit();
    };
  }, []);

  function handleNavigation(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!pageRef.current?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const link = event.target instanceof Element && event.target.closest('a[href]');
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;

    const destination = new URL(link.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname && destination.search === window.location.search) return;

    event.preventDefault();
    if (exitRef.current) return;

    const animation = pageRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 200,
      easing: 'ease-in',
      fill: 'forwards',
    });
    exitRef.current = animation;
    animation.finished.then(() => window.location.assign(destination.href), () => {});
  }

  return (
    <div ref={pageRef} className={[styles.page, className].filter(Boolean).join(' ')} onClickCapture={handleNavigation}>
      {children}
    </div>
  );
}
