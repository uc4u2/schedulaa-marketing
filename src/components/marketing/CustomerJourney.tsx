'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import JourneyArtwork from './JourneyArtwork';
import { shouldSuspendPlayback, wrapIndex } from './showcase/playbackPolicy';
import './customer-journey.css';

const stages = [
  { title: 'Get discovered', label: 'A beautiful first impression', text: 'Bloom Wellness Studio brings its services online, ready for Sophia to discover.', visual: 'Bloom Wellness Studio', detail: 'Facials · Wellness · Book online', href: '/en/website-builder', link: 'Explore Website Builder' },
  { title: 'Get booked', label: 'Find the right appointment', text: 'Sophia chooses a service and an available appointment time that works for her.', visual: 'Hydrating Facial', detail: 'Thursday · 10:30 AM', href: '/en/booking', link: 'Explore Online Booking' },
  { title: 'Get paid', label: 'Make payment convenient', text: 'Offer Sophia a convenient way to pay for a service through a supported payment workflow.', visual: '$120.00', detail: 'Payment received', href: '/en/business-finance/invoices', link: 'Explore Payments' },
  { title: 'Bring them back', label: 'Know your customer', text: 'The team can see Sophia’s appointments and relevant financial activity in her client record.', visual: 'Sophia Bennett', detail: 'Upcoming appointment · May 14', href: '/en/marketing/clients-360', link: 'Explore Client 360' },
];

export default function CustomerJourney() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef<number | null>(null);
  const interactionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const select = (index: number) => setActive(wrapIndex(index, stages.length));
  useEffect(() => {
    if (!root.current) { return; }
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .12 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => { setReduced(motion.matches); setHidden(document.hidden); };
    sync(); motion.addEventListener('change', sync); document.addEventListener('visibilitychange', sync);
    return () => { motion.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); };
  }, []);
  useEffect(() => {
    if (shouldSuspendPlayback({ visible, hidden, reduced, paused, touching: interacting, keyboardFocused: focused })) { return; }
    const timer = window.setTimeout(() => setActive(value => wrapIndex(value + 1, stages.length)), 4500);
    return () => window.clearTimeout(timer);
  }, [active, visible, hidden, reduced, paused, interacting, focused]);
  useEffect(() => () => { if (interactionTimer.current) { clearTimeout(interactionTimer.current); } }, []);
  const preview = (index: number) => { if (paused || reduced || index === active) { return; } select(index); setInteracting(true); if (interactionTimer.current) { clearTimeout(interactionTimer.current); } interactionTimer.current = setTimeout(() => setInteracting(false), 2000); };
  return <section ref={root} className="customer-journey" aria-labelledby="journey-title" onFocusCapture={event => setFocused(event.target.matches(':focus-visible'))} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) { setFocused(false); } }} onTouchStart={event => { touch.current = event.touches[0].clientX; }} onTouchEnd={event => { if (touch.current !== null) { const distance = event.changedTouches[0].clientX - touch.current; if (Math.abs(distance) > 60) { select(active + (distance < 0 ? 1 : -1)); } touch.current = null; } }}><div className="customer-journey-inner"><div className="journey-heading"><h2 id="journey-title">One customer. One connected experience.</h2><p>From discovering your business to booking, paying and coming back, every step works together.</p></div><div className="journey-mobile-nav" aria-label="Customer journey stages">{stages.map((stage,index)=><button key={stage.title} type="button" aria-pressed={active === index} onClick={() => select(index)}>{stage.title}</button>)}</div><div className="journey-grid">{stages.map((stage,index)=><article key={stage.title} className={`journey-card journey-card-${index + 1}`} data-active={active === index} onMouseMove={() => preview(index)}><h3><button type="button" aria-pressed={active === index} onClick={() => select(index)}>{stage.title}<span aria-hidden="true">↗</span></button></h3><JourneyArtwork index={index} compact={active !== index}/><div className="journey-copy"><strong>{stage.label}</strong><p>{stage.text}</p><Link href={stage.href} tabIndex={active === index ? 0 : -1}>{stage.link} <span aria-hidden="true">↗</span></Link></div></article>)}</div><div className="journey-playback"><div className="journey-dots" aria-hidden="true">{stages.map((stage,index)=><span key={stage.title} data-active={active === index}/>)}</div><button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Resume' : 'Pause'} journey</button></div></div></section>;
}
