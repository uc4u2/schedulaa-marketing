'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const poster = '/images/marketing/dispatch/dispatch-poster.webp';

export default function DispatchVisual() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [paused, setPaused] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) { return; }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPaused(motion.matches);
    const updateVisibility = () => setHidden(document.hidden);
    updateMotion();
    updateVisibility();
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(video);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) { return; }
    if (paused || hidden || !visible || failed) {
      video.pause();
      return;
    }
    video.muted = true;
    let current = true;
    void video.play().catch(() => {
      if (current) { setPaused(true); }
    });
    return () => { current = false; };
  }, [paused, hidden, visible, failed]);

  return (
    <div className="relative isolate aspect-[8/5] w-full overflow-hidden rounded-[20px] bg-[#102f3b]">
      <Image
        src={poster}
        alt="An AC repair work order assigned to a technician, with the completed field report ready for review."
        fill
        sizes="(max-width: 1023px) 90vw, (max-width: 1640px) 48vw, 760px"
        className="object-contain"
      />
      <video
        ref={videoRef}
        src="/images/marketing/dispatch/dispatch-website.mp4"
        muted
        playsInline
        loop
        preload="none"
        aria-hidden="true"
        className={`relative block size-full object-contain transition-opacity motion-reduce:transition-none ${playing && !failed ? 'opacity-100' : 'opacity-0'}`}
        onPlaying={() => setPlaying(true)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button
          type="button"
          className="absolute top-2 right-2 grid size-10 cursor-pointer place-items-center rounded-full border border-white/70 bg-[#102f3b]/90 text-sm text-white hover:bg-[#102f3b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          aria-label={paused ? 'Play dispatch animation' : 'Pause dispatch animation'}
          onClick={() => setPaused((value) => !value)}
        >
          <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
        </button>
      )}
    </div>
  );
}
