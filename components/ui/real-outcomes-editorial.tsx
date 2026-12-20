'use client';

import Image from 'next/image';
import { campusVideos } from '@/lib/campus-videos';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { MaskedHeading } from '@/components/ui/motion-primitives';
import './real-outcomes-editorial.css';

/* -------------------------------------------------------------------------- */
/* Configurable 3-Card Real Outcomes Video Reel                               */
/* -------------------------------------------------------------------------- */
export const REAL_OUTCOMES_REEL_CARDS = [
  {
    ...campusVideos[0],
    label: 'The start-up path',
    heading: 'Technology Entrepreneurship',
    description:
      "Don't just code - turn bold ideas into products & rise like a true technopreneur.",
  },
  {
    ...campusVideos[1],
    label: 'The leadership path',
    heading: 'Product Owner/Manager',
    description:
      'Align product vision with tech & business goals to build products users love.',
  },
  {
    ...campusVideos[2],
    label: 'The code-centric path',
    heading: 'Software Engineering',
    description:
      'Transform requirements into robust code that powers scalable, real-world software.',
  },
];

export default function RealOutcomesEditorial({
  id = 'career-paths',
}: {
  id?: string;
}) {
  return (
    <section
      id={id}
      className="mec-light-section mec-career-outcomes roe-reel-section"
      aria-labelledby={`${id}-heading`}
    >
      <div className="roe-reel-inner">
        <header className="roe-reel-header">
          <p className="roe-reel-eyebrow">The Outcome</p>
          <h2 id={`${id}-heading`} className="roe-reel-heading">
            <MaskedHeading>Real Outcomes.</MaskedHeading>
            <br />
            <MaskedHeading delayMs={70}>
              Real <span className="roe-reel-highlight">Possibilities.</span>
            </MaskedHeading>
          </h2>
          <p className="roe-reel-description">
            See how our students turn learning into startups, careers and global opportunities.
          </p>
        </header>

        <div className="roe-reel-track" aria-label="Real outcome pathway videos">
          {REAL_OUTCOMES_REEL_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="roe-reel-card"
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
                className="roe-reel-poster"
              />
              <span className="roe-reel-scrim" aria-hidden="true" />
              <span className="roe-reel-play" aria-hidden="true">
                <VideoPlayGlyph />
              </span>
              <span className="roe-reel-copy">
                <span className="roe-reel-label">{card.label}</span>
                <span className="roe-reel-title">{card.heading}</span>
                <span className="roe-reel-text">{card.description}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
