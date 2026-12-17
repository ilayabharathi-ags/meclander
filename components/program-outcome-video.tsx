'use client';

import { playSiteVideo } from '@/components/ui/site-video-player';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
} from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import {
  FallbackVideoFullscreenPortal,
  VideoBackButton,
  useVideoFullscreen,
} from '@/components/ui/video-fullscreen-control';
import { campusVideos } from '@/lib/campus-videos';
import { outcomeCompanyLogos } from '@/lib/company-logos';
import {
  DEFAULT_OUTCOME_CONFIG,
  type OutcomeSectionConfig,
  type OutcomeStatMetric,
} from '@/lib/outcome-metrics';
import { sitePath } from '@/lib/site-path';
import type { Program } from '@/lib/programs';
import './program-outcome-video.css';

interface OutcomeVideoItem {
  id: string;
  number: string;
  cardTitle: string;
  videoUrl: string;
  posterUrl: string;
}

const OUTCOME_STAT_IDS = [
  'internships',
  'industry-mentors',
  'real-projects',
  'hackathons-won',
];

const OUTCOME_VIDEOS: OutcomeVideoItem[] = [
  {
    id: campusVideos[0].id,
    number: '01',
    cardTitle: 'Technology Entrepreneurship',
    videoUrl: campusVideos[0].video,
    posterUrl: campusVideos[0].poster,
  },
  {
    id: campusVideos[1].id,
    number: '02',
    cardTitle: 'Product Owner / Manager',
    videoUrl: campusVideos[1].video,
    posterUrl: campusVideos[1].poster,
  },
  {
    id: campusVideos[2].id,
    number: '03',
    cardTitle: 'Software Engineering',
    videoUrl: campusVideos[2].video,
    posterUrl: campusVideos[2].poster,
  },
];

const PHONE_DECK_INPUT = [0, 0.14, 0.44, 0.56, 0.86, 1];
const PHONE_DECK_KEYFRAMES: {
  y: string[];
  scale: number[];
  opacity: number[];
  zIndex: number;
}[] = [
  {
    y: ['0px', '0px', '-11px', '-11px', '-14px', '-14px'],
    scale: [1, 1, 0.94, 0.94, 0.88, 0.88],
    opacity: [1, 1, 0.48, 0.48, 0, 0],
    zIndex: 1,
  },
  {
    y: ['104%', '104%', '0%', '0%', '-11px', '-11px'],
    scale: [0.96, 0.96, 1, 1, 0.94, 0.94],
    opacity: [1, 1, 1, 1, 0.48, 0.48],
    zIndex: 2,
  },
  {
    y: ['104%', '104%', '104%', '104%', '0%', '0%'],
    scale: [0.96, 0.96, 0.96, 0.96, 1, 1],
    opacity: [1, 1, 1, 1, 1, 1],
    zIndex: 3,
  },
];
const PHONE_SCROLL_STOPS = [0.06, 0.5, 0.94];

function PhoneOutcomeDeckCard({
  index,
  isActive,
  scrollProgress,
  children,
}: {
  index: number;
  isActive: boolean;
  scrollProgress: MotionValue<number>;
  children: React.ReactNode;
}) {
  const frames = PHONE_DECK_KEYFRAMES[index] ?? PHONE_DECK_KEYFRAMES[2];
  const y = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.y);
  const scale = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.scale);
  const opacity = useTransform(scrollProgress, PHONE_DECK_INPUT, frames.opacity);

  return (
    <motion.div
      className="outcome-video__deck-slot"
      data-active={isActive ? 'true' : undefined}
      style={{
        y,
        scale,
        opacity,
        zIndex: frames.zIndex,
        transformOrigin: 'top center',
      }}
      inert={!isActive || undefined}
      aria-hidden={!isActive || undefined}
    >
      {children}
    </motion.div>
  );
}

function OutcomeMetricNumber({ metric }: { metric: OutcomeStatMetric }) {
  const numberRef = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(metric.value);

  useEffect(() => {
    const node = numberRef.current;
    if (
      !metric.verified ||
      !node ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    let started = false;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || started) return;
        started = true;
        observer.disconnect();

        const duration = 640;
        const startTime = performance.now();
        const startValue = Math.floor(metric.value * 0.4);

        const step = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplayValue(
            Math.round(startValue + (metric.value - startValue) * eased),
          );
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [metric.value, metric.verified]);

  return (
    <span ref={numberRef}>
      {metric.verified ? displayValue : metric.value}
      {metric.suffix ?? null}
    </span>
  );
}

export default function ProgramOutcomeVideo({
  program: _program,
  config = DEFAULT_OUTCOME_CONFIG,
}: {
  program?: Program;
  config?: OutcomeSectionConfig;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const phoneTrackRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const activeSlideRef = useRef<HTMLDivElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndexRef = useRef(0);
  const isVisibleRef = useRef(false);
  const isFullscreenRef = useRef(false);
  const manualPauseUntilRef = useRef(0);

  const [phoneScroll, setPhoneScroll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [startedSlides, setStartedSlides] = useState<Record<number, boolean>>({});
  const [failedIndex, setFailedIndex] = useState<number | null>(null);

  useEffect(() => {
    const phoneMedia = window.matchMedia('(max-width: 767px)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPhoneScroll(phoneMedia.matches && !motionMedia.matches);
    update();
    phoneMedia.addEventListener('change', update);
    motionMedia.addEventListener('change', update);
    return () => {
      phoneMedia.removeEventListener('change', update);
      motionMedia.removeEventListener('change', update);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: phoneTrackRef,
    offset: ['start start', 'end end'],
  });

  const {
    isFullscreen,
    nativeFullscreen,
    enterFullscreen,
    exitFullscreen,
    fallbackSnapshot,
    closeFallback,
  } = useVideoFullscreen({
    containerRef: activeSlideRef,
    videoRef: activeVideoRef,
    onFullscreenChange: (fs) => {
      isFullscreenRef.current = fs;
    },
  });

  useEffect(() => {
    activeSlideRef.current = slideRefs.current[activeIndex] ?? null;
    activeVideoRef.current = videoRefs.current[activeIndex] ?? null;
  }, [activeIndex]);

  const activeItem = OUTCOME_VIDEOS[activeIndex];
  const statsById = new Map(config.stats.map((metric) => [metric.id, metric]));
  const allVerified = OUTCOME_STAT_IDS.every(
    (id) => statsById.get(id)?.verified !== false,
  );

  const pauseAllVideos = useCallback((exceptIndex?: number) => {
    videoRefs.current.forEach((video, index) => {
      if (video && index !== exceptIndex && !video.paused) {
        video.pause();
      }
    });
  }, []);

  const scrollToSlide = useCallback(
    (index: number, behavior?: ScrollBehavior) => {
      const clamped =
        ((index % OUTCOME_VIDEOS.length) + OUTCOME_VIDEOS.length) %
        OUTCOME_VIDEOS.length;
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      if (phoneScroll) {
        const phoneTrack = phoneTrackRef.current;
        if (!phoneTrack) return;
        const top = phoneTrack.getBoundingClientRect().top + window.scrollY;
        const range = Math.max(phoneTrack.offsetHeight - window.innerHeight, 0);
        pauseAllVideos(clamped);
        setPlayingIndex((current) => (current === clamped ? current : null));
        window.scrollTo({
          top: top + range * (PHONE_SCROLL_STOPS[clamped] ?? 0),
          behavior: behavior ?? (reduced ? 'instant' : 'smooth'),
        });
        return;
      }

      const track = trackRef.current;
      if (!track) return;
      const slideWidth = track.clientWidth;
      if (!slideWidth) return;

      pauseAllVideos();
      setPlayingIndex(null);
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      track.scrollTo({
        left: clamped * slideWidth,
        behavior: behavior ?? (reduced ? 'instant' : 'smooth'),
      });
    },
    [pauseAllVideos, phoneScroll],
  );

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (!phoneScroll) return;
    const next = value < 0.29 ? 0 : value < 0.71 ? 1 : 2;
    if (next !== activeIndexRef.current) {
      pauseAllVideos(next);
      setPlayingIndex((current) => (current !== null && current !== next ? null : current));
      activeIndexRef.current = next;
      setActiveIndex(next);
    }
  });

  useEffect(() => {
    const observedTarget = phoneTrackRef.current;
    const track = trackRef.current;

    const syncScrollOnResize = () => {
      if (phoneScroll || !track) return;
      if (document.fullscreenElement || isFullscreenRef.current) return;
      const slideWidth = track.clientWidth;
      if (!slideWidth) return;
      track.scrollTo({
        left: activeIndexRef.current * slideWidth,
        behavior: 'instant',
      });
    };

    const resizeObserver =
      !phoneScroll && track && typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(syncScrollOnResize)
        : null;
    if (track) resizeObserver?.observe(track);

    const visibilityObserver =
      observedTarget && typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisibleRef.current = entry.isIntersecting;
              if (!entry.isIntersecting && !document.fullscreenElement && !isFullscreenRef.current) {
                pauseAllVideos();
              }
            },
            { threshold: phoneScroll ? 0.1 : 0.35 },
          )
        : null;
    if (observedTarget) visibilityObserver?.observe(observedTarget);

    return () => {
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [pauseAllVideos, phoneScroll]);

  useEffect(() => {
    if (phoneScroll) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerCanHover = window.matchMedia('(hover: hover)');
    const interval = window.setInterval(() => {
      const card = cardRef.current;
      if (
        !card ||
        reduced.matches ||
        !isVisibleRef.current ||
        document.fullscreenElement ||
        isFullscreenRef.current ||
        (pointerCanHover.matches && card.matches(':hover')) ||
        card.matches(':focus-within') ||
        playingIndex !== null ||
        Date.now() < manualPauseUntilRef.current
      ) {
        return;
      }
      scrollToSlide(activeIndexRef.current + 1);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [phoneScroll, playingIndex, scrollToSlide]);

  function handleTrackScroll() {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    manualPauseUntilRef.current = Date.now() + 5000;

    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = setTimeout(() => {
      const slideWidth = track.clientWidth;
      if (!slideWidth) return;
      const nearest = Math.max(
        0,
        Math.min(
          OUTCOME_VIDEOS.length - 1,
          Math.round(track.scrollLeft / slideWidth),
        ),
      );
      if (nearest !== activeIndexRef.current) {
        activeIndexRef.current = nearest;
        setActiveIndex(nearest);
        pauseAllVideos(nearest);
      }
    }, 90);
  }

  async function togglePlayback(index: number) {
    const video = videoRefs.current[index];
    if (!video) return;

    manualPauseUntilRef.current = Date.now() + 6000;

    if (!video.paused) {
      video.pause();
      return;
    }

    pauseAllVideos(index);

    try {
      setFailedIndex((current) => (current === index ? null : current));
      playSiteVideo(video);
    } catch {
      setPlayingIndex(null);
      setFailedIndex(index);
    }
  }

  function handleVideoKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === 'Escape' && playingIndex === index && !document.fullscreenElement && !isFullscreenRef.current) {
      event.preventDefault();
      videoRefs.current[index]?.pause();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      manualPauseUntilRef.current = Date.now() + 6000;
      scrollToSlide(activeIndexRef.current + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      manualPauseUntilRef.current = Date.now() + 6000;
      scrollToSlide(activeIndexRef.current - 1);
    }
  }

  function stepVideo(delta: number) {
    manualPauseUntilRef.current = Date.now() + 6000;
    scrollToSlide(activeIndex + delta);
  }

  function renderSlideContent(item: OutcomeVideoItem, index: number, stackedDeck: boolean) {
    const isPlaying = playingIndex === index;
    const isCurrent = activeIndex === index;

    return (
      <div
        key={item.id}
        ref={(node) => {
          slideRefs.current[index] = node;
          if (isCurrent) activeSlideRef.current = node;
        }}
        data-mec-video-surface="true"
        className="outcome-video__slide"
        data-active={isCurrent ? 'true' : undefined}
        data-playing={isPlaying ? 'true' : undefined}
      >
        {!startedSlides[index] ? (
          <Image
            src={item.posterUrl}
            alt=""
            aria-hidden="true"
            fill
            unoptimized
            loading={stackedDeck || index === 0 ? 'eager' : 'lazy'}
            sizes="(max-width: 960px) 100vw, 480px"
            className="outcome-video__video"
          />
        ) : null}
        <video
          ref={(node) => {
            videoRefs.current[index] = node;
            if (isCurrent) activeVideoRef.current = node;
          }}
          src={item.videoUrl}
          playsInline
          preload="none"
          className="outcome-video__video"
          aria-label={item.cardTitle}
          onPlay={() => {
            setStartedSlides((current) =>
              current[index] ? current : { ...current, [index]: true },
            );
            setPlayingIndex(index);
          }}
          onPause={() =>
            setPlayingIndex((current) =>
              current === index ? null : current,
            )
          }
          onEnded={() =>
            setPlayingIndex((current) =>
              current === index ? null : current,
            )
          }
          onError={() => {
            setPlayingIndex((current) =>
              current === index ? null : current,
            );
            setFailedIndex(index);
          }}
        >
          <track kind="captions" />
        </video>

        <button
          type="button"
          className="outcome-video__control"
          tabIndex={isCurrent ? 0 : -1}
          aria-label={`${isPlaying ? 'Pause' : 'Play'} ${item.cardTitle} story`}
          aria-pressed={isPlaying}
          onClick={() => void togglePlayback(index)}
          onKeyDown={(event) => handleVideoKeyDown(event, index)}
        >
          {!isPlaying && <VideoPlayGlyph />}
        </button>

        {stackedDeck ? (
          <>
            <div
              className="outcome-video__media-footer outcome-video__media-footer--deck"
              hidden={isPlaying}
            >
              <div className="outcome-video__media-meta">
                <div className="outcome-video__media-status">
                  <span className="outcome-video__media-counter">
                    {item.number} / 0{OUTCOME_VIDEOS.length}
                  </span>
                  <div className="outcome-video__dots" aria-hidden="true">
                    {OUTCOME_VIDEOS.map((dotItem, dotIndex) => (
                      <span
                        key={dotItem.id}
                        className={
                          dotIndex === index
                            ? 'outcome-video__dot outcome-video__dot--active'
                            : 'outcome-video__dot'
                        }
                      />
                    ))}
                  </div>
                </div>
                <h3 className="outcome-video__card-title">{item.cardTitle}</h3>
              </div>
            </div>
            {isPlaying && !isFullscreen ? (
              <div className="outcome-video__deck-fs">
                <button
                  type="button"
                  className="outcome-video__pager-btn"
                  aria-label={`Full screen ${item.cardTitle}`}
                  title="Full screen"
                  onClick={() => void enterFullscreen()}
                >
                  <Maximize2
                    className="outcome-video__pager-icon"
                    aria-hidden="true"
                  />
                </button>
              </div>
            ) : null}
          </>
        ) : null}

        {nativeFullscreen && isCurrent ? (
          <VideoBackButton label={item.cardTitle} onBack={exitFullscreen} />
        ) : null}

        {failedIndex === index ? (
          <output className="outcome-video__error">
            Video could not play. Please try again.
          </output>
        ) : null}
      </div>
    );
  }

  return (
    <section
      id="outcomes"
      className="outcome-video mec-wide-layout"
      data-phone-scroll={phoneScroll ? 'true' : undefined}
      aria-labelledby="outcome-video-title"
    >
      <div className="outcome-video__inner">
        <div className="outcome-video__split">
          <div className="outcome-video__left">
            <header className="outcome-video__header">
              <p className="outcome-video__eyebrow type-eyebrow">
                {config.eyebrow}
              </p>
              <h2 id="outcome-video-title" className="outcome-video__title">
                Real Outcomes.
                <br />
                Real{' '}
                <span className="outcome-video__title-accent">
                  Possibilities.
                </span>
              </h2>
              <p className="outcome-video__lead">
                See how our students turn learning into startups, careers and
                global opportunities.
              </p>
            </header>

            <dl
              className="outcome-video__stats-grid"
              data-sample={!allVerified ? 'true' : undefined}
            >
              {OUTCOME_STAT_IDS.map((id) => {
                const metric = statsById.get(id);
                if (!metric) return null;

                return (
                  <div key={id} className="outcome-video__stat" data-stat={id}>
                    <dt className="outcome-video__stat-label">
                      {metric.label}
                      {metric.description && (
                        <span className="outcome-video__stat-description">
                          {metric.description[0]}{' '}
                          <br />
                          {metric.description[1]}
                        </span>
                      )}
                    </dt>
                    <dd className="outcome-video__stat-number">
                      <OutcomeMetricNumber metric={metric} />
                    </dd>
                  </div>
                );
              })}
            </dl>

            <div className="outcome-video__cta-row">
              <a href={config.ctaHref} className="outcome-video__cta">
                <span className="outcome-video__cta-label">
                  {config.ctaLabel}
                </span>
                <ArrowUpRight
                  className="outcome-video__cta-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="outcome-video__logos-marquee" aria-label="Industry logos">
            <div className="outcome-video__logos-track">
              {[false, true].map((isClone) => (
                <ul
                  key={isClone ? 'clone' : 'primary'}
                  className={
                    isClone
                      ? 'outcome-video__logos outcome-video__logos--clone'
                      : 'outcome-video__logos'
                  }
                  aria-hidden={isClone || undefined}
                >
                  {outcomeCompanyLogos.map(([name, file]) => (
                    <li key={file}>
                      <img
                        src={sitePath(`/company-logos/${file}`)}
                        alt={isClone ? '' : name}
                        loading="eager"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <aside
            ref={phoneTrackRef}
            className="outcome-video__media-col"
            aria-label="Student outcome video showcase"
          >
            {phoneScroll ? (
              <div className="outcome-video__phone-sticky">
                <div className="outcome-video__phone-deck">
                  {OUTCOME_VIDEOS.map((item, index) => (
                    <PhoneOutcomeDeckCard
                      key={item.id}
                      index={index}
                      isActive={activeIndex === index}
                      scrollProgress={scrollYProgress}
                    >
                      <article className="outcome-video__media-card outcome-video__media-card--deck">
                        {renderSlideContent(item, index, true)}
                      </article>
                    </PhoneOutcomeDeckCard>
                  ))}
                </div>
              </div>
            ) : (
            <article ref={cardRef} className="outcome-video__media-card">
              <div
                ref={trackRef}
                className="outcome-video__track"
                aria-roledescription="carousel"
                aria-label="Student outcome videos"
                onScroll={handleTrackScroll}
              >
                {OUTCOME_VIDEOS.map((item, index) =>
                  renderSlideContent(item, index, false),
                )}
              </div>

              <div className="outcome-video__media-footer">
                <div className="outcome-video__media-meta" aria-live="polite">
                  <div className="outcome-video__media-status">
                    <span className="outcome-video__media-counter">
                      {activeItem.number} / 0{OUTCOME_VIDEOS.length}
                    </span>
                    <div className="outcome-video__dots">
                      {OUTCOME_VIDEOS.map((item, index) => (
                        <button
                          key={item.id}
                          type="button"
                          className={
                            index === activeIndex
                              ? 'outcome-video__dot outcome-video__dot--active'
                              : 'outcome-video__dot'
                          }
                          aria-label={`View ${item.cardTitle} (${index + 1} of ${OUTCOME_VIDEOS.length})`}
                          aria-pressed={index === activeIndex}
                          onClick={() => {
                            manualPauseUntilRef.current = Date.now() + 6000;
                            scrollToSlide(index);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="outcome-video__card-title">
                    {activeItem.cardTitle}
                  </h3>
                </div>

                <div className="outcome-video__pager">
                  {playingIndex === activeIndex && !isFullscreen ? (
                    <button
                      type="button"
                      className="outcome-video__pager-btn"
                      aria-label={`Full screen ${activeItem.cardTitle}`}
                      title="Full screen"
                      onClick={() => void enterFullscreen()}
                    >
                      <Maximize2
                        className="outcome-video__pager-icon"
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="outcome-video__pager-btn"
                    aria-label="Previous student video"
                    onClick={() => stepVideo(-1)}
                  >
                    <ChevronLeft
                      className="outcome-video__pager-icon"
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    className="outcome-video__pager-btn"
                    aria-label="Next student video"
                    onClick={() => stepVideo(1)}
                  >
                    <ChevronRight
                      className="outcome-video__pager-icon"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
            )}
          </aside>
        </div>
      </div>
      {fallbackSnapshot ? (
        <FallbackVideoFullscreenPortal
          snapshot={fallbackSnapshot}
          label={activeItem.cardTitle}
          onClose={closeFallback}
        />
      ) : null}
    </section>
  );
}
