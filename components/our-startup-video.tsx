'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { sitePath } from '@/lib/site-path';
import './our-startup-video.css';

/* -------------------------------------------------------------------------- */
/* Configurable Theme Tokens                                                  */
/* -------------------------------------------------------------------------- */
export const STARTUP_SHOWCASE_TOKENS = {
  background: '#FFFFFF',
  ink: '#09090B',
  body: '#52525B',
  watermarkIdle: '#B4B4BC',
  watermarkHover: '#18181B',
} as const;

/* -------------------------------------------------------------------------- */
/* Configurable Stats & Featured Video                                        */
/* -------------------------------------------------------------------------- */
export const STARTUP_STATS = [
  { value: '32+', label: 'STARTUPS' },
  { value: '150+', label: 'STUDENTS' },
] as const;

export const FEATURED_STARTUP_VIDEO = {
  title: 'Hear it from Our student',
  posterUrl: sitePath('/images/campus-media/our-student.webp'),
  videoUrl: 'https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4',
} as const;

/* -------------------------------------------------------------------------- */
/* Configurable Startup Logos (drop in imageSrc later to replace SVG marks)   */
/* -------------------------------------------------------------------------- */
export interface StartupLogoItem {
  name: string;
  imageSrc?: string; // Optional PNG/SVG URL (automatically grayscale monochrome)
  renderMark: () => ReactNode;
}

const MARQUEE_ROW_ONE: StartupLogoItem[] = [
  {
    name: 'OrbitNest',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2.8" />
        <ellipse cx="20" cy="20" rx="14" ry="6" transform="rotate(-32 20 20)" stroke="currentColor" strokeWidth="2" opacity="0.7" />
        <circle cx="20" cy="20" r="3.8" fill="currentColor" />
        <circle cx="30" cy="12.5" r="2.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'LoopMint',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <rect x="4" y="11" width="20" height="18" rx="9" stroke="currentColor" strokeWidth="3" />
        <rect x="16" y="11" width="20" height="18" rx="9" stroke="currentColor" strokeWidth="3" opacity="0.6" />
        <circle cx="20" cy="20" r="2.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'SparkVale',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <path d="M20 4L35 20L20 36L5 20L20 4Z" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M20 12L23.2 17.8L29 20L23.2 22.2L20 28L16.8 22.2L11 20L16.8 17.8L20 12Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'NexaBloom',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <rect x="15.5" y="5" width="9" height="12" rx="4.5" fill="currentColor" />
        <rect x="15.5" y="23" width="9" height="12" rx="4.5" fill="currentColor" opacity="0.68" />
        <rect x="5" y="15.5" width="12" height="9" rx="4.5" fill="currentColor" opacity="0.82" />
        <rect x="23" y="15.5" width="12" height="9" rx="4.5" fill="currentColor" opacity="0.58" />
      </svg>
    ),
  },
];

const MARQUEE_ROW_TWO: StartupLogoItem[] = [
  {
    name: 'PixelSprout',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <rect x="6" y="20" width="11" height="11" rx="2" fill="currentColor" />
        <rect x="23" y="20" width="11" height="11" rx="2" fill="currentColor" opacity="0.55" />
        <rect x="23" y="9" width="11" height="8" rx="2" stroke="currentColor" strokeWidth="2.4" />
        <path d="M11.5 17V12.5C11.5 10 13.5 8.5 16 8.5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'BuildBerry',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <rect x="6" y="22" width="12" height="11" rx="3" fill="currentColor" />
        <rect x="22" y="22" width="12" height="11" rx="3" fill="currentColor" opacity="0.55" />
        <rect x="14" y="8" width="12" height="11" rx="3" fill="currentColor" opacity="0.85" />
        <circle cx="20" cy="13.5" r="2.2" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'FluxForge',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <path d="M6 12H25L32 19L25 26H6" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 19H34" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" opacity="0.6" />
        <path d="M16 30H26" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.45" />
      </svg>
    ),
  },
  {
    name: 'BrightDock',
    renderMark: () => (
      <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className="ss-logo-mark">
        <rect x="6" y="24" width="28" height="8" rx="4" fill="currentColor" />
        <circle cx="20" cy="14" r="6" fill="currentColor" opacity="0.7" />
      </svg>
    ),
  },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: StartupLogoItem[];
  direction: 'left' | 'right';
}) {
  // Repeat each group enough times so every half-track exceeds ultra-wide screens seamlessly
  const baseGroup = [...items, ...items];

  const renderItem = (logo: StartupLogoItem, key: string) => (
    <span key={key} className="ss-logo-item">
      {logo.imageSrc ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo.imageSrc}
          alt={logo.name}
          className="ss-logo-img"
          loading="lazy"
          decoding="async"
        />
      ) : (
        logo.renderMark()
      )}
      <span className="ss-logo-wordmark">{logo.name}</span>
    </span>
  );

  return (
    <div className="ss-marquee-viewport">
      <div
        className={
          direction === 'left'
            ? 'ss-marquee-track ss-marquee-track--left'
            : 'ss-marquee-track ss-marquee-track--right'
        }
      >
        <div className="ss-marquee-group">
          {baseGroup.map((logo, idx) => renderItem(logo, `a-${logo.name}-${idx}`))}
        </div>
        <div className="ss-marquee-group" aria-hidden="true">
          {baseGroup.map((logo, idx) => renderItem(logo, `b-${logo.name}-${idx}`))}
        </div>
      </div>
    </div>
  );
}

export default function OurStartupVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoColRef = useRef<HTMLDivElement>(null);

  // Subtle vertical parallax on the centered portrait frame relative to background marquee (desktop only)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;

    const syncParallax = () => {
      rafId = 0;
      const section = sectionRef.current;
      const videoCol = videoColRef.current;
      if (!section || !videoCol) return;
      if (window.innerWidth < 1024) {
        videoCol.style.transform = '';
        return;
      }
      const rect = section.getBoundingClientRect();
      const span = window.innerHeight + rect.height;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / span));
      const shiftPct = (progress - 0.5) * -7; // +3.5% -> -3.5%
      videoCol.style.transform = `translate3d(0, ${shiftPct.toFixed(2)}%, 0)`;
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(syncParallax);
    };

    syncParallax();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-startup-video"
      className="mec-light-section our-startup-video-section ss-section"
      aria-labelledby="our-startup-video-heading"
    >
      {/* Top centered header */}
      <header className="ss-header">
        <p className="ss-eyebrow">Student Ventures</p>
        <h2 id="our-startup-video-heading" className="ss-heading">
          Our Startup
          <br />
          <span className="ss-heading-highlight">Showcase.</span>
        </h2>
        <p className="ss-subtitle">
          MEC shifts engineering education away from passive theory toward shipping real products and founder-led ventures.
        </p>
      </header>

      {/* Middle stage: desktop watermark marquee behind flanking stats + centered portrait video */}
      <div className="ss-stage">
        <div className="ss-marquee-bg" aria-label="Student venture logos">
          <MarqueeRow items={MARQUEE_ROW_ONE} direction="left" />
          <MarqueeRow items={MARQUEE_ROW_TWO} direction="right" />
        </div>

        <div className="ss-foreground">
          <div className="ss-stat ss-stat--left">
            <span className="ss-stat-value" style={{ fontVariantNumeric: 'tabular-nums' }}>{STARTUP_STATS[0].value}</span>
            <span className="ss-stat-label">{STARTUP_STATS[0].label}</span>
          </div>

          <div ref={videoColRef} className="ss-video-col">
            <button
              type="button"
              className="ss-video-card"
              onClick={() => playSiteVideo(FEATURED_STARTUP_VIDEO.videoUrl, FEATURED_STARTUP_VIDEO.title)}
              aria-label={`Play ${FEATURED_STARTUP_VIDEO.title} video`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FEATURED_STARTUP_VIDEO.posterUrl}
                alt={FEATURED_STARTUP_VIDEO.title}
                loading="lazy"
                decoding="async"
                className="ss-video-poster"
              />
              <span className="ss-video-scrim" aria-hidden="true" />
              <span className="ss-video-label">{FEATURED_STARTUP_VIDEO.title}</span>
              <span className="ss-play-btn" aria-hidden="true"><VideoPlayGlyph /></span>
            </button>
          </div>

          <div className="ss-stat ss-stat--right">
            <span className="ss-stat-value" style={{ fontVariantNumeric: 'tabular-nums' }}>{STARTUP_STATS[1].value}</span>
            <span className="ss-stat-label">{STARTUP_STATS[1].label}</span>
          </div>
        </div>
      </div>

      {/* Mobile / tablet (< lg) marquee placed cleanly below stats */}
      <div className="ss-marquee-mobile" aria-label="Student venture logos">
        <MarqueeRow items={MARQUEE_ROW_ONE} direction="left" />
        <MarqueeRow items={MARQUEE_ROW_TWO} direction="right" />
      </div>

    </section>
  );
}
