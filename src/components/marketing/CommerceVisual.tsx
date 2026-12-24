'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const START_TIME = 0.5; // Skip the source video's empty opening frames.

/** The supplied Muse website edit; the social edit and editable source stay offline. */
export default function CommerceVisual() {
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => { setReduced(media.matches); if (media.matches) { setRequested(false); } };
    const updateVisibility = () => setHidden(document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (frameRef.current) { observer.observe(frameRef.current); }
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) { return; }
    if (visible && !hidden && !paused && (!reduced || requested)) {
      void video.play().catch(() => setPaused(true));
    } else {
      video.pause();
    }
  }, [visible, hidden, paused, reduced, requested]);

  const isPaused = paused || (reduced && !requested);
  return (
    <div className="commerce-muse-wrap"><div ref={frameRef} className="commerce-muse" role="group" aria-label="Illustration: an order is placed, stock updates, and a shipping label is prepared for a botanical body oil.">
      <Image className="commerce-muse-poster" src="/images/marketing/commerce/commerce-poster.webp" alt="" fill priority sizes="(max-width: 1024px) 100vw, 50vw" />
      <video
        ref={videoRef}
        className={ready ? 'commerce-muse-video is-ready' : 'commerce-muse-video'}
        src="/images/marketing/commerce/commerce-website.mp4"
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onLoadedMetadata={(event) => { event.currentTarget.currentTime = START_TIME; }}
        onSeeked={() => setReady(true)}
        onEnded={(event) => {
          const video = event.currentTarget;
          setReady(false);
          video.currentTime = START_TIME;
          if (visible && !hidden && !paused && (!reduced || requested)) { void video.play().catch(() => setPaused(true)); }
        }}
      />
      <button type="button" className="commerce-muse-control" aria-label={isPaused ? 'Play commerce animation' : 'Pause commerce animation'} onClick={() => {
        if (isPaused) { setRequested(reduced); setPaused(false); } else { setPaused(true); }
      }}>
        <span aria-hidden="true">{isPaused ? '▶' : 'Ⅱ'}</span>
      </button>
    </div><p className="commerce-muse-caption"><strong>Botanical Body Oil · $32</strong><br />Order confirmed · Inventory updated · Label prepared</p></div>
  );
}
