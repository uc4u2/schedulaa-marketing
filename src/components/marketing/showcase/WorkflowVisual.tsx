'use client';

import { useEffect, useRef, useState } from 'react';
import { BookingScene, TeamScene, WebsiteScene } from './ProductShowcase';
import PaymentScene from './PaymentScene';
import '@/styles/marketing-showcase/base.css';
import '@/styles/marketing-showcase/muse.css';
import '@/styles/marketing-showcase/inset.css';
import '@/styles/marketing-showcase/home.css';
import '@/styles/marketing-showcase/placement.css';
import '@/styles/marketing-showcase/b2.css';
import '@/styles/marketing-showcase/payment.css';

export default function WorkflowVisual({ scene }: { scene: 'website' | 'booking' | 'payments' | 'team' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!ref.current) { return; }
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => { const sync = () => setHidden(document.hidden); sync(); document.addEventListener('visibilitychange', sync); return () => document.removeEventListener('visibilitychange', sync); }, []);
  return <div ref={ref} className="homepage-showcase b2-showcase"><div className="oc-section od2" data-scene={scene} data-visible={visible} data-paused={!visible || hidden} data-enhanced="true" style={{ padding: 0, background: 'transparent', '--story-duration': '5000ms' } as React.CSSProperties}><div className="oc-stage-inner" style={{ borderRadius: 24, overflow: 'hidden' }}>{scene === 'website' ? <WebsiteScene /> : scene === 'booking' ? <BookingScene /> : scene === 'payments' ? <PaymentScene /> : <TeamScene />}</div></div></div>;
}
