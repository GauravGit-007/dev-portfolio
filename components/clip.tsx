'use client';

import { useEffect, useRef, useState } from 'react';
import { Media } from '@/lib/types';

export function Clip({ media, bare }: { media: Media; bare?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  // Play only while visible, and never on its own for people who asked for less motion.
  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !stopped.current) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    stopped.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const button = <button type="button" onClick={toggle}>{playing ? 'Pause' : 'Play'}</button>;

  if (!media.src.endsWith('.mp4')) {
    return (
      <figure className="clip">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.src} alt={media.alt} />
        {!bare && <figcaption>{media.caption}</figcaption>}
      </figure>
    );
  }

  return (
    <figure className="clip">
      <video ref={ref} src={media.src} poster={media.poster} aria-label={media.alt} muted loop playsInline preload="none"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      {bare ? button : <figcaption><span>{media.caption}</span>{button}</figcaption>}
    </figure>
  );
}
