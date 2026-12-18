'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { preload } from 'react-dom';

type ResponsiveBackgroundVideoProps = {
  className: string;
  desktopSrc: string;
  mobileSrc: string;
  poster: string;
  label?: string;
  children?: ReactNode;
};

export default function ResponsiveBackgroundVideo({
  className, desktopSrc, mobileSrc, poster, label, children,
}: ResponsiveBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);
  const [source, setSource] = useState<string>();

  preload(poster, { as: 'image', fetchPriority: 'high' });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 760px)');
    let ready = false;
    let cancelled = false;

    const syncPlayback = () => {
      if (motion.matches || document.hidden || !inView.current) {
        video.pause();
        if (motion.matches) setSource(undefined);
        return;
      }
      if (ready) {
        setSource(mobile.matches ? mobileSrc : desktopSrc);
        if (video.currentSrc) void video.play().catch(() => {});
      }
    };

    // The still image is the initial hero; fetch the moving version after the
    // poster is available so the critical image and fonts take precedence.
    const markReady = () => {
      if (cancelled || ready) return;
      ready = true;
      syncPlayback();
    };
    const image = new window.Image();
    image.onload = markReady;
    image.onerror = markReady;
    image.src = poster;
    const fallback = window.setTimeout(markReady, 2000);

    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.01 });
    observer.observe(video);
    mobile.addEventListener('change', syncPlayback);
    motion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      image.onload = null;
      image.onerror = null;
      observer.disconnect();
      video.pause();
      mobile.removeEventListener('change', syncPlayback);
      motion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
    };
  }, [desktopSrc, mobileSrc, poster]);

  return (
    <video
      ref={videoRef}
      className={className}
      src={source}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      onPlay={event => {
        if (!inView.current || document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) event.currentTarget.pause();
      }}
    >
      {children}
    </video>
  );
}
