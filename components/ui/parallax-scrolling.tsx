'use client';
import { CampusLifeHelloEffect } from '@/components/ui/apple-hello-effect';

import { useEffect, useRef } from 'react';

import { campusVideos } from '@/lib/campus-videos';
import './parallax-scrolling.css';

const campusFilm = campusVideos[0];

export function ParallaxComponent() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    void video.current?.play().catch(() => {});
  }, []);

  return (
    <section id="campus-in-action" className="mec-parallax" aria-labelledby="campus-parallax-title">
      <video
        ref={video}
        className="mec-campus-hero-video"
        src={campusFilm.video}
        poster={campusFilm.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="mec-parallax-fade" aria-hidden="true" />
      <div className="mec-parallax-title">
        <h1 id="campus-parallax-title">
          <span className="sr-only">Campus life.</span>
          <CampusLifeHelloEffect className="mec-parallax-hello" speed={0.85} />
        </h1>
      </div>
    </section>
  );
}
