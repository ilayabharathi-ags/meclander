'use client';
import { CampusLifeHelloEffect } from '@/components/ui/apple-hello-effect';
import { campusVideos } from '@/lib/campus-videos';
import ResponsiveBackgroundVideo from '@/components/ui/responsive-background-video';
import { sitePath } from '@/lib/site-path';
import './parallax-scrolling.css';

const campusFilm = campusVideos[0];

export function ParallaxComponent() {
  return (
    <section id="campus-in-action" className="mec-parallax mec-wide-layout" aria-labelledby="campus-parallax-title">
      <ResponsiveBackgroundVideo
        className="mec-campus-hero-video"
        desktopSrc={sitePath('/mec-campus-hero-desktop.mp4')}
        mobileSrc={sitePath('/mec-campus-hero-mobile.mp4')}
        poster={sitePath('/images/campus-media/hero-poster-video.webp')}
        label={campusFilm.title}
      >
        <track kind="captions" />
      </ResponsiveBackgroundVideo>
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
