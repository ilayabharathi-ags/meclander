'use client';

import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { campusVideos } from '@/lib/campus-videos';
import { sampleStartups } from '@/lib/sample-startups';
import { sitePath } from '@/lib/site-path';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';
import './our-startup-video.css';

const startupPillars = [
  {
    title: 'Validate real problems',
    description: 'Turn classroom observations into testable prototypes with early user feedback.',
  },
  {
    title: 'Build & ship with AI',
    description: 'Move from idea to live MVP using modern developer tools and rapid sprint cycles.',
  },
  {
    title: 'Pitch to founders',
    description: 'Defend product decisions before startup mentors, operators, and demo-day juries.',
  },
];

const startupMetrics = [
  {
    value: '32+',
    kicker: 'Pilot stage',
    label: 'Student prototypes in live campus pilots',
    featured: true,
    visual: 'spark' as const,
  },
  {
    value: '86%',
    kicker: 'Demo day',
    label: 'Venture sprints reaching live demo day',
    featured: false,
    visual: 'progress' as const,
  },
  {
    value: '64+',
    kicker: 'Real builds',
    label: 'Industry-aligned student projects',
    featured: false,
    visual: 'segments' as const,
  },
  {
    value: '29+',
    kicker: 'Network',
    label: 'Startup & VC ecosystem partners',
    featured: false,
    visual: 'bars' as const,
  },
];

const productMeta: Record<string, { category: string; primary: string; accent: string }> = {
  OrbitNest: { category: 'Team workspace', primary: '#1f2226', accent: '#8bbf00' },
  LoopMint: { category: 'Inventory ops', primary: '#0f766e', accent: '#2dd4bf' },
  SparkVale: { category: 'Energy analytics', primary: '#b45309', accent: '#f59e0b' },
  NexaBloom: { category: 'Guided learning', primary: '#166534', accent: '#84cc16' },
  PixelSprout: { category: 'Design studio', primary: '#1d4ed8', accent: '#60a5fa' },
  BuildBerry: { category: 'Project planning', primary: '#be123c', accent: '#fb7185' },
  FluxForge: { category: 'Automation', primary: '#0e7490', accent: '#22d3ee' },
  BrightDock: { category: 'Career discovery', primary: '#9a3412', accent: '#fb923c' },
};

function ProductMark({ name }: { name: string }) {
  const palette = productMeta[name] ?? { primary: '#1f2226', accent: '#8bbf00' };

  switch (name) {
    case 'OrbitNest':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <circle cx="18" cy="18" r="13" stroke={palette.primary} strokeWidth="2.2" />
          <ellipse cx="18" cy="18" rx="13" ry="5.5" transform="rotate(-32 18 18)" stroke={palette.primary} strokeWidth="1.8" opacity="0.5" />
          <circle cx="18" cy="18" r="4.2" fill={palette.accent} />
          <circle cx="27.2" cy="11.8" r="2.2" fill={palette.primary} />
        </svg>
      );
    case 'LoopMint':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <rect x="6" y="11" width="16" height="14" rx="7" stroke={palette.primary} strokeWidth="2.4" />
          <rect x="14" y="11" width="16" height="14" rx="7" stroke={palette.accent} strokeWidth="2.4" />
          <circle cx="18" cy="18" r="2.5" fill={palette.primary} />
        </svg>
      );
    case 'SparkVale':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <path d="M18 4L30 18L18 32L6 18L18 4Z" stroke={palette.primary} strokeWidth="2" strokeLinejoin="round" />
          <path d="M19.5 11L13.5 19H18L16.5 25L22.5 17H18L19.5 11Z" fill={palette.accent} />
        </svg>
      );
    case 'NexaBloom':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <rect x="14" y="6" width="8" height="10" rx="4" fill={palette.primary} />
          <rect x="14" y="20" width="8" height="10" rx="4" fill={palette.primary} opacity="0.72" />
          <rect x="6" y="14" width="10" height="8" rx="4" fill={palette.accent} />
          <rect x="20" y="14" width="10" height="8" rx="4" fill={palette.accent} opacity="0.82" />
          <circle cx="18" cy="18" r="2.6" fill="#fff" />
        </svg>
      );
    case 'PixelSprout':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <rect x="7" y="17" width="10" height="10" rx="2.5" fill={palette.primary} />
          <rect x="19" y="17" width="10" height="10" rx="2.5" fill={palette.accent} />
          <rect x="19" y="7" width="10" height="8" rx="2.5" stroke={palette.primary} strokeWidth="2" />
          <path d="M12 15V10.5C12 8.5 13.5 7 15.5 7" stroke={palette.accent} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'BuildBerry':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <rect x="7" y="20" width="10" height="9" rx="3" fill={palette.primary} />
          <rect x="19" y="20" width="10" height="9" rx="3" fill={palette.accent} />
          <rect x="13" y="8" width="10" height="9" rx="3" fill={palette.primary} opacity="0.85" />
          <circle cx="18" cy="12.5" r="2" fill="#fff" />
        </svg>
      );
    case 'FluxForge':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <path d="M7 11H21L27 17L21 23H7" stroke={palette.primary} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 17H29" stroke={palette.accent} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M15 26H24" stroke={palette.primary} strokeWidth="2.2" strokeLinecap="round" opacity="0.45" />
          <circle cx="9.5" cy="17" r="2.2" fill={palette.accent} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="startup-product-svg">
          <rect x="7" y="21" width="22" height="7" rx="3.5" fill={palette.primary} />
          <circle cx="18" cy="12.5" r="5" fill={palette.accent} />
          <circle cx="18" cy="12.5" r="2" fill="#fff" />
          <rect x="11" y="23.5" width="6" height="2" rx="1" fill="#fff" opacity="0.7" />
        </svg>
      );
  }
}

function MetricVisual({ kind }: { kind: 'spark' | 'progress' | 'segments' | 'bars' }) {
  if (kind === 'spark') {
    return (
      <svg className="startup-stat-spark" viewBox="0 0 72 20" fill="none" aria-hidden="true">
        <path
          d="M2 16L18 13L34 11L50 6L70 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="3" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'progress') {
    return (
      <span className="startup-stat-progress" aria-hidden="true">
        <span className="startup-stat-progress-fill" style={{ width: '86%' }} />
      </span>
    );
  }
  if (kind === 'segments') {
    return (
      <span className="startup-stat-segments" aria-hidden="true">
        <i data-active="true" />
        <i data-active="true" />
        <i data-active="true" />
        <i data-active="true" />
        <i />
      </span>
    );
  }
  return (
    <span className="startup-stat-bars" aria-hidden="true">
      <i style={{ height: '38%' }} />
      <i style={{ height: '58%' }} />
      <i style={{ height: '74%' }} />
      <i style={{ height: '100%' }} data-active="true" />
    </span>
  );
}

const showcaseVideo = campusVideos[7];

export default function OurStartupVideo() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeProduct = sampleStartups[selectedIndex] ?? sampleStartups[0];
  const activeMeta = productMeta[activeProduct.name] ?? {
    category: 'Student product',
    primary: '#1f2226',
    accent: '#8bbf00',
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
    } else {
      try {
        playSiteVideo(video);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <section
      id="our-startup-video"
      className="mec-light-section our-startup-video-section"
      aria-labelledby="our-startup-video-heading"
    >
      <div className="startup-showcase-inner">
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

        <div className="startup-showcase-grid">
          <div className="startup-showcase-left">
            <p className="startup-lead">
              MEC shifts engineering education away from passive theory toward shipping real products, early user validation, and founder-led ventures.
            </p>

            <ul className="startup-pillars">
              {startupPillars.map((pillar) => (
                <li key={pillar.title} className="startup-pillar-item">
                  <span className="startup-pillar-icon" aria-hidden="true">
                    <Check strokeWidth={2.2} />
                  </span>
                  <div className="startup-pillar-copy">
                    <p className="startup-pillar-title">{pillar.title}</p>
                    <p className="startup-pillar-desc">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="startup-metrics" aria-label="Startup ecosystem metrics">
              {startupMetrics.map((metric) => (
                <div
                  key={metric.kicker}
                  className={
                    metric.featured
                      ? 'startup-stat-card startup-stat-card--featured'
                      : 'startup-stat-card'
                  }
                >
                  <div className="startup-stat-top">
                    <span className="startup-stat-kicker">{metric.kicker}</span>
                    <MetricVisual kind={metric.visual} />
                  </div>
                  <dd className="startup-stat-value">{metric.value}</dd>
                  <dt className="startup-stat-label">{metric.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="startup-showcase-mid">
            <div className="startup-products-head">
              <p className="startup-products-kicker">Student product logos</p>
              <span className="startup-products-note">Sample preview</span>
            </div>

            <div className="startup-products-grid" role="group" aria-label="Student product logos">
              {sampleStartups.map((startup, index) => {
                const isSelected = index === selectedIndex;
                const meta = productMeta[startup.name];
                return (
                  <button
                    key={startup.name}
                    type="button"
                    aria-pressed={isSelected}
                    className={
                      isSelected
                        ? 'startup-product-tile startup-product-tile--active'
                        : 'startup-product-tile'
                    }
                    onClick={() => setSelectedIndex(index)}
                  >
                    <span className="startup-product-mark-wrap">
                      <ProductMark name={startup.name} />
                    </span>
                    <span className="startup-product-name">{startup.name}</span>
                    <span className="startup-product-category">
                      {meta?.category ?? 'Student product'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="startup-product-spotlight" aria-live="polite" data-sample="true">
              <div className="startup-spotlight-head">
                <span className="startup-spotlight-mark">
                  <ProductMark name={activeProduct.name} />
                </span>
                <div className="startup-spotlight-meta">
                  <strong>{activeProduct.name}</strong>
                  <span>{activeMeta.category}</span>
                </div>
              </div>
              <p className="startup-spotlight-desc">{activeProduct.description}</p>
            </div>
          </div>

          <div className="startup-showcase-right">
            <div
              ref={frameRef}
              data-mec-video-surface="true"
              className="startup-video-frame"
            >
              {!hasStarted && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={showcaseVideo.poster}
                  srcSet={`${sitePath('/images/campus-media/boot-camp-380.webp')} 380w, ${sitePath('/images/campus-media/boot-camp-420.webp')} 420w, ${showcaseVideo.poster} 608w`}
                  sizes="(max-width: 767px) 90vw, (max-width: 1279px) 42vw, 370px"
                  alt=""
                  aria-hidden="true"
                  width={608}
                  height={1080}
                  loading="lazy"
                  decoding="async"
                  className="startup-video-poster"
                />
              )}

              <video
                ref={videoRef}
                className="startup-video-el"
                src={showcaseVideo.video}
                playsInline
                preload="none"
                aria-label="Vibe coding Bootcamp at MEC"
                onPlay={() => {
                  setHasStarted(true);
                  setIsPlaying(true);
                }}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
              >
                <track kind="captions" />
              </video>

              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? 'Pause Vibe coding Bootcamp video' : 'Play Vibe coding Bootcamp video'}
                className="startup-video-trigger"
              >
                {!isPlaying && <VideoPlayGlyph />}
              </button>

              {!isPlaying && (
                <div className="startup-video-caption">
                  <span className="startup-video-kicker">
                    <i aria-hidden="true" />
                    Campus build sprint
                  </span>
                  <p className="startup-video-title">Vibe coding Bootcamp</p>
                  <p className="startup-video-sub">Student teams shipping real prototypes</p>
                </div>
              )}

              <VideoFullscreenControl
                containerRef={frameRef}
                videoRef={videoRef}
                playing={isPlaying}
                label="Vibe coding Bootcamp"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
