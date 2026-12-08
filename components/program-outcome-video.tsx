'use client';

import { useEffect, useRef, useState } from 'react';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { campusVideos } from '@/lib/campus-videos';
import type { Program } from '@/lib/programs';
import './program-outcome-video.css';

interface OutcomeVideoItem {
  number: string;
  cardLabel: string;
  cardTitle: string;
  cardDescription: string;
  videoUrl: string;
  posterUrl: string;
}

export default function ProgramOutcomeVideo({ program }: { program: Program }) {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            (entry.target as HTMLVideoElement).pause();
          }
        });
      },
      { threshold: 0.45 },
    );

    videoRefs.current.forEach((video) => {
      if (video) observer.observe(video);
    });

    return () => observer.disconnect();
  }, []);

  async function togglePlayback(index: number) {
    const video = videoRefs.current[index];
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }

    videoRefs.current.forEach((other) => {
      if (other !== video) other?.pause();
    });

    try {
      await video.play();
    } catch {
      setPlayingIndex(null);
    }
  }

  const items: OutcomeVideoItem[] = [
    {
      number: '01',
      cardLabel: 'The start-up path',
      cardTitle: 'Technology Entrepreneurship',
      cardDescription: 'Don’t just code — turn bold ideas into products & rise like a true technopreneur.',
      videoUrl: campusVideos[0].video,
      posterUrl: campusVideos[0].poster,
    },
    {
      number: '02',
      cardLabel: 'The leadership path',
      cardTitle: 'Product Owner/Manager',
      cardDescription: 'Align product vision with tech & business goals to build products users love.',
      videoUrl: campusVideos[1].video,
      posterUrl: campusVideos[1].poster,
    },
    {
      number: '03',
      cardLabel: 'The code-centric path',
      cardTitle: 'Software Engineering',
      cardDescription: 'Transform requirements into robust code that powers scalable, real-world software.',
      videoUrl: campusVideos[2].video,
      posterUrl: campusVideos[2].poster,
    },
  ];

  return (
    <section className="outcome-video" aria-labelledby="outcome-video-title">
      <div className="outcome-video__inner">
        <header className="outcome-video__header">
          <p className="outcome-video__eyebrow type-eyebrow">The Outcome</p>
          <h2 id="outcome-video-title">
            Real Outcomes. Real <em>Possibilities.</em>
          </h2>
          <p className="outcome-video__swipe-hint">Swipe for more videos</p>
          <p className="outcome-video__lead">
            See how our {program.title} students turn learning into startups, careers and global opportunities.
          </p>
        </header>

        <div className="outcome-video__list">
          {items.map((item, index) => {
            const isPlaying = playingIndex === index;

            return (
              <article
                key={item.number}
                className="outcome-video__player-card"
                data-playing={isPlaying ? 'true' : undefined}
              >
                <video
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={item.videoUrl}
                  poster={item.posterUrl}
                  playsInline
                  preload="none"
                  className="outcome-video__video"
                  aria-label={item.cardTitle}
                  onPlay={() => setPlayingIndex(index)}
                  onPause={() =>
                    setPlayingIndex((current) => (current === index ? null : current))
                  }
                  onEnded={() => setPlayingIndex(null)}
                >
                  <track kind="captions" />
                </video>

                <div className="outcome-video__card-scrim" aria-hidden="true" />

                <button
                  type="button"
                  className="outcome-video__control"
                  aria-label={`${isPlaying ? 'Pause' : 'Play'} ${item.cardTitle} story`}
                  onClick={() => void togglePlayback(index)}
                >
                  <VideoPlayGlyph playing={isPlaying} />
                </button>

                {!isPlaying && (
                  <div className="outcome-video__card-overlay" aria-hidden="true">
                    <span className="outcome-video__card-badge">{item.cardLabel}</span>
                    <strong>{item.cardTitle}</strong>
                    <p>{item.cardDescription}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
