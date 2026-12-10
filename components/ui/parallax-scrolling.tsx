'use client';
import { CampusLifeHelloEffect } from '@/components/ui/apple-hello-effect';
import { VideoPlayButton } from '@/components/ui/video-play-button';

import Image from 'next/image';
import { useRef, useState } from 'react';

import { campusVideos } from '@/lib/campus-videos';
import { sitePath } from '@/lib/site-path';
import './parallax-scrolling.css';

const campusFilm = campusVideos[0];

export function ParallaxComponent() {
  const video = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayback = async () => {
    const el = video.current;
    if (!el) return;
    if (!el.paused) {
      el.pause();
      return;
    }
    try {
      await el.play();
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <section id="campus-in-action" className="mec-parallax" aria-labelledby="campus-parallax-title">
      {!hasStarted && (
        <Image
          src={sitePath('/hero-poster.webp')}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          priority
          sizes="100vw"
          className="mec-campus-hero-video object-[center_42%]"
        />
      )}
      <video
        ref={video}
        className="mec-campus-hero-video"
        src={campusFilm.video}
        muted
        loop
        playsInline
        preload="none"
        aria-label={campusFilm.title}
        onPlay={() => {
          setHasStarted(true);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <track kind="captions" />
      </video>
      <div className="mec-parallax-fade" aria-hidden="true" />
      <VideoPlayButton
        label={campusFilm.title}
        playing={isPlaying}
        onClick={() => void togglePlayback()}
        className={isPlaying
          ? 'z-[3] pb-20 opacity-0 transition-opacity hover:opacity-100 focus-visible:opacity-100 sm:pb-28'
          : 'z-[3] pb-20 sm:pb-28'}
      />
      <div className="mec-parallax-title">
        <h1 id="campus-parallax-title">
          <span className="sr-only">Campus life.</span>
          <CampusLifeHelloEffect className="mec-parallax-hello" speed={0.85} />
        </h1>
      </div>
    </section>
  );
}
