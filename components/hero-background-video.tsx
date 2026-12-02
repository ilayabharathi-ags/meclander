'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
export default function HeroBackgroundVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setEnabled(!preference.matches);
      setPlaying(false);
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
            ref={video}
            className="first-hero-video"
            src={sitePath('/hero-background.webm')}
            autoPlay
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
        )}
      </div>
      {enabled && (
        <button
          type="button"
          className="first-hero-video-toggle"
          aria-label={playing ? 'Pause background video' : 'Play background video'}
          onClick={() => {
            const media = video.current;
            if (!media) return;
            if (media.paused) void media.play().catch(() => {});
            else media.pause();
          }}
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
