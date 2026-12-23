'use client';

import { useEffect } from 'react';

/** Scope launcher visibility to the local B2 review, without changing other pages. */
export default function B2FloatingControls() {
  useEffect(() => {
    const surfaces = document.querySelectorAll('.b2-unified, .features-modern > section:first-child, .features-modern .b2-showcase');
    if (!surfaces.length) {
      return;
    }
    const visibility = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => visibility.set(entry.target, entry.isIntersecting));
      document.body.dataset.b2ShowcaseVisible = String([...visibility.values()].some(Boolean));
    }, { threshold: 0 });
    surfaces.forEach(surface => observer.observe(surface));
    document.body.dataset.b2Preview = 'true';
    return () => {
      observer.disconnect();
      delete document.body.dataset.b2Preview;
      delete document.body.dataset.b2ShowcaseVisible;
    };
  }, []);
  return null;
}
