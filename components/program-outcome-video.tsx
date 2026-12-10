'use client';

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Laptop,
  Layers,
  Trophy,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { campusVideos } from '@/lib/campus-videos';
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

const OUTCOME_STATS = [
  { id: 'internships', icon: Laptop },
  { id: 'industry-mentors', icon: Users },
  { id: 'real-projects', icon: Layers },
  { id: 'hackathons-won', icon: Trophy },
];

const OUTCOME_LOGOS = [
  { name: 'Microsoft', file: 'microsoft-on-white.svg' },
  { name: 'Google', file: 'google.svg' },
  { name: 'Amazon', file: 'amazon-on-white.svg' },
  { name: 'IBM', file: 'ibm.svg' },
];

const bootCampVideo = campusVideos.find(({ id }) => id === 'bootcamp')!;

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
  const overviewVideoRef = useRef<HTMLVideoElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeIndexRef = useRef(0);
  const isVisibleRef = useRef(false);
  const manualPauseUntilRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [startedSlides, setStartedSlides] = useState<Record<number, boolean>>({});
  const [failedIndex, setFailedIndex] = useState<number | null>(null);

  const activeItem = OUTCOME_VIDEOS[activeIndex];
  const stats = OUTCOME_STATS.flatMap(({ id, icon }) => {
    const metric = config.stats.find((stat) => stat.id === id);
    return metric ? [{ metric, icon }] : [];
  });
  const allVerified = stats.every(({ metric }) => metric.verified);

  const pauseAllVideos = useCallback((exceptIndex?: number) => {
    videoRefs.current.forEach((video, index) => {
      if (video && index !== exceptIndex && !video.paused) {
        video.pause();
      }
    });
  }, []);

  const scrollToSlide = useCallback(
    (index: number, behavior?: ScrollBehavior) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped =
        ((index % OUTCOME_VIDEOS.length) + OUTCOME_VIDEOS.length) %
        OUTCOME_VIDEOS.length;
      const slideWidth = track.clientWidth;
      if (!slideWidth) return;

      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      pauseAllVideos();
      setPlayingIndex(null);
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);

      track.scrollTo({
        left: clamped * slideWidth,
        behavior: behavior ?? (reduced ? 'instant' : 'smooth'),
      });
    },
    [pauseAllVideos],
  );

  useEffect(() => {
    const card = cardRef.current;
    const track = trackRef.current;
    if (!card || !track) return;

    const syncScrollOnResize = () => {
      const slideWidth = track.clientWidth;
      if (!slideWidth) return;
      track.scrollTo({
        left: activeIndexRef.current * slideWidth,
        behavior: 'instant',
      });
    };

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(syncScrollOnResize);
    resizeObserver?.observe(track);

    const visibilityObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisibleRef.current = entry.isIntersecting;
              if (!entry.isIntersecting) {
                pauseAllVideos();
              }
            },
            { threshold: 0.4 },
          );
    visibilityObserver?.observe(card);

    return () => {
      resizeObserver?.disconnect();
      visibilityObserver?.disconnect();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [pauseAllVideos]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerCanHover = window.matchMedia('(hover: hover)');
    const interval = window.setInterval(() => {
      const card = cardRef.current;
      if (
        !card ||
        reduced.matches ||
        !isVisibleRef.current ||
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
  }, [playingIndex, scrollToSlide]);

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
      await video.play();
    } catch {
      setPlayingIndex(null);
      setFailedIndex(index);
    }
  }

  function handleVideoKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key === 'Escape' && playingIndex === index) {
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

  return (
    <section
      id="outcomes"
      className="outcome-video"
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

            <div
              className="outcome-video__stats-grid"
              data-sample={!allVerified ? 'true' : undefined}
            >
              {stats.map(({ metric, icon: Icon }) => (
                <article
                  key={metric.id}
                  className="outcome-bento__card"
                  data-featured={metric.id === 'internships' || undefined}
                >
                  <dl className="outcome-bento__stat-meta">
                    <dt className="outcome-bento__stat-label">{metric.label}</dt>
                    <dd className="outcome-bento__stat-number">
                      <OutcomeMetricNumber metric={metric} />
                    </dd>
                  </dl>
                  <Icon className="outcome-bento__icon" aria-hidden="true" />
                </article>
              ))}
            </div>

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

          <div className="outcome-video__middle">
            <ul className="outcome-video__logos" aria-label="Industry logos">
              {OUTCOME_LOGOS.map(({ name, file }) => (
                <li key={file}>
                  <img src={sitePath(`/company-logos/${file}`)} alt={name} loading="lazy" />
                </li>
              ))}
            </ul>
            <figure className="outcome-video__overview">
              <video
                ref={overviewVideoRef}
                src={bootCampVideo.video}
                poster={bootCampVideo.poster}
                aria-labelledby="outcome-video-overview-caption"
                controls
                playsInline
                preload="none"
                onPlay={() => pauseAllVideos()}
              />
              <figcaption id="outcome-video-overview-caption">
                {bootCampVideo.title}
              </figcaption>
            </figure>
          </div>

          <aside
            className="outcome-video__media-col"
            aria-label="Student outcome video showcase"
          >
            <article ref={cardRef} className="outcome-video__media-card">
              <div
                ref={trackRef}
                className="outcome-video__track"
                aria-roledescription="carousel"
                aria-label="Student outcome videos"
                onScroll={handleTrackScroll}
              >
                {OUTCOME_VIDEOS.map((item, index) => {
                  const isPlaying = playingIndex === index;
                  const isCurrent = activeIndex === index;
                  return (
                    <div
                      key={item.id}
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
                          loading="lazy"
                          sizes="(max-width: 960px) 100vw, 480px"
                          className="outcome-video__video"
                        />
                      ) : null}
                      <video
                        ref={(node) => {
                          videoRefs.current[index] = node;
                        }}
                        src={item.videoUrl}
                        playsInline
                        preload="none"
                        className="outcome-video__video"
                        aria-label={item.cardTitle}
                        onPlay={() => {
                          overviewVideoRef.current?.pause();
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
                        <VideoPlayGlyph playing={isPlaying} />
                      </button>

                      {failedIndex === index ? (
                        <output className="outcome-video__error">
                          Video could not play. Please try again.
                        </output>
                      ) : null}
                    </div>
                  );
                })}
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
          </aside>
        </div>
      </div>
    </section>
  );
}
