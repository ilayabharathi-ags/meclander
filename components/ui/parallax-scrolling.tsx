'use client';

import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { campusVideos } from '@/lib/campus-videos';
import './parallax-scrolling.css';

const campusFilm = campusVideos[0];

export function ParallaxComponent() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      if (motion.matches) video.current?.pause();
      else void video.current?.play().catch(() => {});
    };
    syncMotion();
    motion.addEventListener('change', syncMotion);
    const pauseForMedia = () => video.current?.pause();
    window.addEventListener('mec:media-open', pauseForMedia);
    return () => { motion.removeEventListener('change', syncMotion); window.removeEventListener('mec:media-open', pauseForMedia); };
  }, []);

  const togglePlayback = () => {
    if (!video.current) return;
    if (video.current.paused) void video.current.play().catch(() => {});
    else video.current.pause();
  };

  return (
    <section id="campus-in-action" className="mec-parallax" aria-labelledby="campus-parallax-title">
      <video
        ref={video}
        className="mec-campus-hero-video"
        src={campusFilm.video}
        poster={campusFilm.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <div className="mec-parallax-fade" aria-hidden="true" />
      <div className="mec-parallax-title"><h1 id="campus-parallax-title">Campus life.</h1></div>
      {!failed && <button
        type="button"
        className="mec-campus-video-toggle"
        onClick={togglePlayback}
        aria-label={playing ? 'Pause campus video' : 'Play campus video'}
      >
        {!playing && <span className="mec-campus-play-disc"><Play size={32} aria-hidden="true" /></span>}
      </button>}
    </section>
  );
}
