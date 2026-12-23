'use client';

import { useEffect } from 'react';

/** Scope launcher visibility to the local B2 review, without changing other pages. */
export default function B2FloatingControls() {
  useEffect(() => {
    const hero = document.querySelector('.b2-unified');
    if (!hero) {
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      document.body.dataset.b2ShowcaseVisible = String(entry.isIntersecting);
    }, { threshold: 0 });
    observer.observe(hero);
    document.body.dataset.b2Preview = 'true';
    return () => {
      observer.disconnect();
      delete document.body.dataset.b2Preview;
      delete document.body.dataset.b2ShowcaseVisible;
    };
  }, []);
  return null;
}
