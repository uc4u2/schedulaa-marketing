'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import './client360.css';

/** An illustrative customer record; no customer or production data is loaded. */
export default function Client360Visual() {
  const root = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) { return; }
    let visible = false;
    const sync = () => setPlaying(visible && !document.hidden);
    if (!('IntersectionObserver' in window)) { visible = true; sync(); return; }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: .1 });
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync); };
  }, []);
  return <div ref={root} className="client-scene" data-playing={playing} aria-label="Illustration of a customer profile for Sophia Bennett">
    <div className="client-scene-search"><span aria-hidden="true">⌕</span> Search customers <b>Sophia Bennett</b><div className="client-scene-match"><Image src="/images/marketing/client360/avatar.webp" width={36} height={36} alt="" /><span><b>Sophia Bennett</b><small>View customer profile</small></span><i aria-hidden="true">→</i></div></div>
    <div className="client-scene-profile"><div className="client-scene-person"><Image src="/images/marketing/client360/avatar.webp" width={72} height={72} alt="" /><div><small>CLIENT PROFILE</small><strong>Sophia Bennett</strong><span>Bloom Wellness Studio</span></div></div><div className="client-scene-stats"><div><small>APPOINTMENTS</small><b>8 visits</b></div><div><small>APPOINTMENT PAYMENTS</small><b>$960.00</b></div></div><div className="client-scene-next"><span>Upcoming appointment</span><b>Hydrating Facial</b><small>Thursday, May 14 · 10:30 AM</small></div></div>
    <div className="client-scene-activity-row"><div className="client-scene-activity"><span>RECENT ACTIVITY</span><b>Appointment completed</b><small>Hydrating Facial · $120.00</small></div><div className="client-scene-activity"><span>INVOICE #1084</span><b>$150.00</b><small>Paid</small></div></div>
  </div>;
}
