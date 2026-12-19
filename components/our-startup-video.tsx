'use client';

import Image from 'next/image';
import { campusVideos } from '@/lib/campus-videos';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import './our-startup-video.css';

const startupReelCards = [
  {
    ...campusVideos[0],
    label: 'The start-up path',
    heading: 'Technology Entrepreneurship',
    description: 'Don’t just code - turn bold ideas into products & rise like a true technopreneur.',
  },
  {
    ...campusVideos[1],
    label: 'The leadership path',
    heading: 'Product Owner/Manager',
    description: 'Align product vision with tech & business goals to build products users love.',
  },
  {
    ...campusVideos[2],
    label: 'The code-centric path',
    heading: 'Software Engineering',
    description: 'Transform requirements into robust code that powers scalable, real-world software.',
  },
];

export default function OurStartupVideo() {
  return (
    <section
      id="our-startup-video"
      className="mec-light-section our-startup-video-section"
      aria-labelledby="our-startup-video-heading"
    >
      <div className="startup-reel-inner">
        <header className="startup-reel-header">
          <p className="startup-reel-eyebrow">Startup Showcase</p>
          <h2 id="our-startup-video-heading" className="startup-reel-heading">
            Our Startup<br />
            <span className="startup-reel-highlight">Showcase.</span>
          </h2>
          <p className="startup-reel-description">
            See how our students turn learning into startups, products and real-world opportunities.
          </p>
        </header>

        <div className="startup-reel-track" role="region" aria-label="Startup showcase videos">
          {startupReelCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className="startup-reel-card"
              aria-label={`Play ${card.heading}`}
              onClick={() => playSiteVideo(card.video, card.heading)}
            >
              <Image
                src={card.poster}
                alt={card.title}
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 767px) 82vw, 33vw"
                className="startup-reel-poster"
              />
              <span className="startup-reel-scrim" aria-hidden="true" />
              <span className="startup-reel-play" aria-hidden="true">
                <VideoPlayGlyph />
              </span>
              <span className="startup-reel-copy">
                <span className="startup-reel-label">{card.label}</span>
                <span className="startup-reel-title">{card.heading}</span>
                <span className="startup-reel-text">{card.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
