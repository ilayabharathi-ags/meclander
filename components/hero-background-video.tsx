'use client';
import { useEffect, useState } from 'react';
import { sitePath } from '@/lib/site-path';
export default function HeroBackgroundVideo() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setEnabled(!preference.matches);
    };
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
    <>
      <div className="first-hero-video-frame" aria-hidden="true">
        {enabled && (
          <video
            className="first-hero-video"
            src={sitePath('/hero-background.webm')}
            autoPlay
            muted
            loop
            playsInline
          />
        )}
      </div>

    </>
  );
}
