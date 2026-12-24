'use client';

import { Children, useEffect, useRef, useState } from 'react';
import { shouldSuspendPlayback } from './showcase/playbackPolicy';
import './editorial.css';

export default function EditorialCarousel({ children }: { children: React.ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const settleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const items = Children.toArray(children);
  const [, setPosition] = useState(items.length);
  const positionRef = useRef(items.length);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const step = () => {
    const item = rail.current?.querySelector<HTMLElement>('.editorial-item');
    return item ? item.offsetWidth + 24 : 0;
  };
  useEffect(() => {
    if (!rail.current) { return; }
    rail.current.scrollLeft = step() * items.length;
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .1 });
    observer.observe(rail.current);
    return () => observer.disconnect();
  }, [items.length]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { setReduced(media.matches); setHidden(document.hidden); };
    sync(); media.addEventListener('change', sync); document.addEventListener('visibilitychange', sync);
    return () => { media.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);
  const move = (direction: number) => {
    const next = positionRef.current + direction;
    positionRef.current = next;
    setPosition(next);
    rail.current?.scrollTo({ left: next * step(), behavior: reduced ? 'instant' : 'smooth' });
    if (timer.current) { clearTimeout(timer.current); }
    if (next >= items.length * 2 || next < items.length) {
      timer.current = setTimeout(() => { const wrapped = next >= items.length * 2 ? next - items.length : next + items.length; if (rail.current) { rail.current.scrollLeft = wrapped * step(); } positionRef.current = wrapped; setPosition(wrapped); }, reduced ? 0 : 500);
    }
  };
  useEffect(() => {
    if (!items.length || shouldSuspendPlayback({ visible, hidden, reduced, paused, touching: hovered || touching, keyboardFocused: focused })) { return; }
    const id = setTimeout(() => move(1), 5000);
    return () => clearTimeout(id);
  });
  useEffect(() => () => { if (timer.current) { clearTimeout(timer.current); } if (settleTimer.current) { clearTimeout(settleTimer.current); } }, []);
  return <div className="editorial-carousel" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); } }} onTouchStart={() => setTouching(true)} onTouchEnd={() => setTouching(false)} onTouchCancel={() => setTouching(false)}><div className="editorial-controls"><button type="button" aria-label="Previous articles" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next articles" onClick={() => move(1)}>→</button><button type="button" className="editorial-pause" aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? 'Resume' : 'Pause'}</button></div><div ref={rail} className="editorial-rail" tabIndex={0} role="region" aria-label="Business insights articles" onScroll={() => { if (settleTimer.current) { clearTimeout(settleTimer.current); } settleTimer.current = setTimeout(() => { if (!rail.current || !step()) { return; } let next = Math.round(rail.current.scrollLeft / step()); if (next < items.length) { next += items.length; rail.current.scrollLeft = next * step(); } else if (next >= items.length * 2) { next -= items.length; rail.current.scrollLeft = next * step(); } positionRef.current = next; setPosition(next); }, 180); }} onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>{[...items,...items,...items].map((item,index)=><div className="editorial-item" key={index} aria-hidden={index < items.length || index >= items.length * 2} inert={index < items.length || index >= items.length * 2}>{item}</div>)}</div></div>;
}
