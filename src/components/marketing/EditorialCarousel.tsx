'use client';

import { useRef } from 'react';
import './editorial.css';

export default function EditorialCarousel({ children }: { children: React.ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const move = (direction: number) => {
    const first = rail.current?.querySelector<HTMLElement>('article');
    if (first) { rail.current?.scrollBy({ left: direction * (first.offsetWidth + 24), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
  };
  return <div className="editorial-carousel"><div className="editorial-controls"><button type="button" aria-label="Previous articles" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next articles" onClick={() => move(1)}>→</button></div><div ref={rail} className="editorial-rail" tabIndex={0} role="region" aria-label="Business insights articles">{children}</div></div>;
}
