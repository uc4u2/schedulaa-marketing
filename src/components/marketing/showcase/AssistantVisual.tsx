'use client';

import { useEffect, useRef, useState } from 'react';
import { AssistantScene } from './ProductShowcase';

export default function AssistantVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!ref.current) { return undefined; }
    if (!('IntersectionObserver' in window)) { setVisible(true); return undefined; }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .05 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => { const sync = () => setHidden(document.hidden); sync(); document.addEventListener('visibilitychange', sync); return () => document.removeEventListener('visibilitychange', sync); }, []);
  return <div ref={ref} className="homepage-showcase b2-showcase"><div className="oc-section od2" data-visible={visible} data-paused={!visible || hidden} data-enhanced="true" style={{padding:0, background:'transparent', '--story-duration':'4500ms'} as React.CSSProperties}><div className="oc-stage-inner" style={{borderRadius:24, overflow:'hidden'}}><AssistantScene /></div></div></div>;
}
