"use client";
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

import OutcomeVideoCarousel from "@/components/ui/outcome-video-carousel";

import "./stats-bento.css";


import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { campusVideos } from "@/lib/campus-videos";

import { sampleStartups } from "@/lib/sample-startups";

type CampusVideoItem = (typeof campusVideos)[number];

function StatsVideoCard({
  item,
  index,
  videoKey,
  isPlaying,
  hasStarted,
  homeTheme,
  startupProfiles,
  onRegisterVideo,
  onPlayStart,
  onPauseOrEnd,
  onToggle,
  onFullscreenStateChange,
}: {
  item: CampusVideoItem;
  index: number;
  videoKey: string;
  isPlaying: boolean;
  hasStarted: boolean;
  homeTheme: boolean;
  startupProfiles: boolean;
  onRegisterVideo: (key: string, node: HTMLVideoElement | null) => void;
  onPlayStart: (key: string) => void;
  onPauseOrEnd: (key: string) => void;
  onToggle: (key: string) => void;
  onFullscreenStateChange: (key: string, fullscreen: boolean) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <article
      ref={cardRef}
      data-mec-video-surface="true"
      className="mec-video-frame group relative snap-start overflow-hidden rounded-3xl bg-neutral-900"
    >
      {!hasStarted && (
        <Image
          src={item.poster}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          loading={homeTheme ? "eager" : "lazy"}
          sizes={homeTheme ? "(width < 768px) clamp(14rem, 72vw, 18.5rem), 414px" : "(width < 768px) clamp(176px, 58vw, 224px), 414px"}
          className="object-cover"
        />
      )}
      <video
        ref={(node) => {
          localVideoRef.current = node;
          onRegisterVideo(videoKey, node);
        }}
        src={item.video}
        className="absolute inset-0 size-full object-cover"
        playsInline
        data-playing={isPlaying || undefined}
        preload="none"
        aria-label={item.title}
        onPlay={() => onPlayStart(videoKey)}
        onEnded={() => onPauseOrEnd(videoKey)}
        onPause={() => onPauseOrEnd(videoKey)}
      >
        <track kind="captions" />
      </video>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
      <button
        type="button"
        onClick={() => onToggle(videoKey)}
        className="absolute inset-0 flex items-center justify-center"
        aria-label={`${isPlaying ? "Pause" : "Play"} ${item.title}`}
      >
        {!isPlaying && <VideoPlayGlyph />}
      </button>
      {startupProfiles ? (
        <div hidden={isPlaying} className="startup-video-caption hidden min-[761px]:block pointer-events-none absolute inset-x-4 bottom-4 p-5 text-white">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl text-neutral-950" style={{ backgroundColor: sampleStartups[index].color }}>
              {sampleStartups[index].mark}
            </span>
            <h3 className="type-h4">{sampleStartups[index].name}</h3>
          </div>
          <p className="mt-2 line-clamp-2 text-white/75">
            {sampleStartups[index].description}
          </p>
        </div>
      ) : (
        <h3 hidden={isPlaying} className="pointer-events-none absolute inset-x-6 bottom-6 text-white">
          {item.title}
        </h3>
      )}
      <VideoFullscreenControl
        containerRef={cardRef}
        videoRef={localVideoRef}
        playing={isPlaying}
        label={item.title}
        onFullscreenChange={(fullscreen) => onFullscreenStateChange(videoKey, fullscreen)}
      />
    </article>
  );
}

export const StatsBento = ({ label = "Internship Outcome", threeColumns = false, startupProfiles = false, homeTheme = false }: { homeTheme?: boolean; label?: ReactNode; threeColumns?: boolean; startupProfiles?: boolean }) => {
  const headingId = useId();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [startedIds, setStartedIds] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const fullscreenIdsRef = useRef<Record<string, boolean>>({});

  const carouselRef = useRef<HTMLDivElement>(null);
  const glideStepRef = useRef<((direction: -1 | 1) => void) | null>(null);
  const displayedVideos = homeTheme ? [...campusVideos, ...campusVideos, ...campusVideos] : campusVideos;

  useEffect(() => {
    const track = carouselRef.current;
    if (!homeTheme || !track) return;
    let cycleWidth = 0;
    let centerOffset = 0;
    const measure = () => {
      const cards = track.querySelectorAll<HTMLElement>("article");
      if (!cards[campusVideos.length]) return;
      const nextWidth = cards[campusVideos.length].offsetLeft - cards[0].offsetLeft;
      const trackBounds = track.getBoundingClientRect();
      const cardBounds = cards[0].getBoundingClientRect();
      const nextCenterOffset = window.innerWidth < 768
        ? cardBounds.left - trackBounds.left + track.scrollLeft
        : cardBounds.left - trackBounds.left + track.scrollLeft + cardBounds.width / 2 - track.clientWidth / 2;
      const position = cycleWidth ? (track.scrollLeft - centerOffset) / cycleWidth : 1;
      cycleWidth = nextWidth;
      centerOffset = nextCenterOffset;
      track.scrollLeft = position * cycleWidth + centerOffset;
    };
    const wrap = () => {
      if (!cycleWidth) return;
      const shift = track.scrollLeft < cycleWidth * .5 ? 1 : track.scrollLeft > cycleWidth * 1.5 ? -1 : 0;
      if (!shift) return;
      track.scrollLeft += shift * cycleWidth;
      // Keep the visible copy playing when the track moves to an equivalent cycle.
      Object.entries(videoRefs.current).filter(([, video]) => video && !video.paused).forEach(([key, video]) => {
        if (!video || video.paused) return;
        const destination = videoRefs.current[String(Number(key) + shift * campusVideos.length)];
        if (!destination) return;
        destination.currentTime = video.currentTime;
        destination.muted = video.muted;
        destination.volume = video.volume;
        video.pause();
        void destination.play().catch(() => setPlayingId(null));
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener("scroll", wrap, { passive: true });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerCanHover = window.matchMedia("(hover: hover)");
    let visible = false;
    let frame = 0;
    let lastTime = 0;
    let distance = 0;
    let resumeAfter = 0;
    let glideRemaining = 0;
    let glideElapsed = 0;
    let glideTotal = 0;
    let glidePrevEased = 0;
    let glideFrac = 0;
    const GLIDE_DURATION_MS = 340;

    const delayResume = () => { resumeAfter = performance.now() + 2000; };
    const advance = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      if (glideRemaining !== 0) {
        glideElapsed = Math.min(GLIDE_DURATION_MS, glideElapsed + elapsed);
        const progress = GLIDE_DURATION_MS > 0 ? glideElapsed / GLIDE_DURATION_MS : 1;
        const nextEased = 1 - (1 - progress) ** 3;
        const rawDelta = glideTotal * (nextEased - glidePrevEased) + glideFrac;
        const pixels = rawDelta >= 0 ? Math.floor(rawDelta) : Math.ceil(rawDelta);
        glideFrac = rawDelta - pixels;
        if (pixels !== 0) track.scrollLeft += pixels;
        glideRemaining -= pixels;
        glidePrevEased = nextEased;
        if (progress >= 1) {
          glideRemaining = 0;
          glideTotal = 0;
          glidePrevEased = 0;
          glideFrac = 0;
        }
      } else if (time >= resumeAfter && !document.hidden &&
          !document.fullscreenElement &&
          !Object.values(fullscreenIdsRef.current).some(Boolean) &&
          !track.querySelector(":focus-visible") &&
          !track.querySelector("video[data-playing]") &&
          !(pointerCanHover.matches && track.matches(":hover"))) {
        distance += elapsed * 0.18;
        const pixels = Math.floor(distance);
        if (pixels > 0) track.scrollLeft += pixels;
        distance -= pixels;
      }
      frame = requestAnimationFrame(advance);
    };
    const syncMotion = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTime = 0;
      if (visible && !motion.matches) frame = requestAnimationFrame(advance);
    };
    glideStepRef.current = (direction: -1 | 1) => {
      const cards = track.querySelectorAll<HTMLElement>("article");
      const step = cards.length >= 2
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : Math.max(240, track.clientWidth * 0.85);
      delayResume();
      distance = 0;
      if (motion.matches) {
        track.scrollLeft += direction * step;
        return;
      }
      const leftover = glideTotal * (1 - glidePrevEased);
      glideTotal = leftover + direction * step;
      glideRemaining = glideTotal;
      glideElapsed = 0;
      glidePrevEased = 0;
      glideFrac = 0;
      visible = true;
      if (!frame) {
        lastTime = 0;
        frame = requestAnimationFrame(advance);
      }
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    });
    visibility.observe(track);
    motion.addEventListener("change", syncMotion);
    track.addEventListener("pointerdown", delayResume);
    track.addEventListener("touchmove", delayResume, { passive: true });
    track.addEventListener("wheel", delayResume, { passive: true });

    return () => {
      glideStepRef.current = null;
      observer.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", syncMotion);
      track.removeEventListener("scroll", wrap);
      track.removeEventListener("pointerdown", delayResume);
      track.removeEventListener("touchmove", delayResume);
      track.removeEventListener("wheel", delayResume);
    };
  }, [homeTheme]);

  const stepCarousel = (direction: -1 | 1) => {
    if (glideStepRef.current) {
      glideStepRef.current(direction);
      return;
    }
    const track = carouselRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>("article");
    const step = cards.length >= 2
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : Math.max(240, track.clientWidth * 0.85);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * step,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const toggleVideo = async (id: string) => {
    const selectedVideo = videoRefs.current[id];
    if (!selectedVideo) return;

    Object.entries(videoRefs.current).forEach(([videoId, video]) => {
      if (videoId !== id) video?.pause();
    });

    if (selectedVideo.paused) {
      try {
        await selectedVideo.play();
        setPlayingId(id);
      } catch {
        setPlayingId(null);
      }
    } else {
      selectedVideo.pause();
      setPlayingId(null);
    }
  };

  return (
    <section aria-labelledby={homeTheme ? headingId : undefined} data-home-theme={homeTheme || undefined} className={homeTheme
      ? "mec-wide-layout bg-card px-[var(--mec-page-gutter)] pb-24 text-foreground"
      : threeColumns
      ? "grid min-h-screen w-full items-center overflow-hidden bg-card px-[var(--mec-page-gutter)] py-24 text-foreground"
      : "stats-bento-campus flex flex-col justify-center bg-card px-[var(--mec-page-gutter)] py-14 text-foreground lg:min-h-screen lg:py-24"}>
      <div className="min-w-0 w-full">
      {homeTheme ? (
        <header className="mx-auto mb-7 max-w-4xl text-center md:mb-12">
          <p className="home-section-label">Campus life</p>
          <h2 id={headingId} className="stats-home-heading">{label}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
            Watch students celebrate campus traditions, share their experiences, and build projects at bootcamps.
          </p>
        </header>
      ) : <div className="mb-8 flex w-full flex-col items-center text-center md:mb-14">
        <p className="type-eyebrow mb-2.5 text-muted-foreground md:mb-3">
          {label}
        </p>
        <h2 className="max-w-5xl text-foreground">
          More than a degree.<br />A launchpad
        </h2>
        <p className="mt-3.5 max-w-3xl text-muted-foreground md:mt-5">
          Learn through industry-led programs, ambitious projects and a campus experience designed to turn potential into real-world impact.
        </p>
      </div>}

      {threeColumns ? (
        <OutcomeVideoCarousel videos={campusVideos} />
      ) : (
      <div className={homeTheme ? "w-full" : "grid w-full grid-cols-1 gap-6 md:gap-8 lg:grid-cols-[25rem_minmax(0,1fr)]"}>
        {!homeTheme && <div className={threeColumns ? "stats-bento-grid grid min-w-0 w-full grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4" : "stats-bento-grid grid w-full grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4 lg:w-[25rem]"}>
        <div className="stats-bento-card stats-bento-card--hero relative col-span-2 flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card sm:col-span-6 sm:rounded-3xl">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,#808080_0_1px,transparent_1px_0.625rem)] opacity-25 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)]" />
          <div className="relative flex flex-col items-start gap-2.5 sm:gap-4">
            <span className="stats-bento-pill">
              Project-Based Learning
            </span>
            <h3 className="stats-bento-hero-value text-primary">64+</h3>
          </div>
          <p className="stats-bento-desc relative max-w-[34ch] text-muted-foreground">
            Industry-aligned projects that help students build, test and ship ideas from their first year.
          </p>
        </div>

        <div className="stats-bento-card stats-bento-card--growth col-span-2 flex items-center justify-between gap-4 rounded-2xl border border-border bg-card sm:col-span-6 sm:rounded-3xl">
          <div className="min-w-0">
            <p className="stats-bento-kicker">Placement Growth</p>
            <p className="stats-bento-stat-value text-foreground">+240%</p>
          </div>
          <div className="stats-bento-bars flex h-10 shrink-0 items-end gap-1 sm:h-11" aria-hidden="true">
            {[18, 26, 42, 34, 58, 50, 76, 68, 86, 94, 100].map((height, index) => (
              <div key={index} className="w-1.5 rounded-full bg-primary" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="stats-bento-card stats-bento-card--awards col-span-1 flex flex-col justify-between rounded-2xl border border-border bg-card sm:col-span-2 sm:justify-center sm:rounded-3xl sm:text-center">
          <p className="stats-bento-compact-value text-foreground">12</p>
          <p className="stats-bento-kicker stats-bento-kicker--awards">Industry Awards</p>
        </div>

        <div className="stats-bento-card stats-bento-card--rating col-span-1 rounded-2xl border border-border bg-card sm:col-span-4 sm:rounded-3xl">
          <div className="stats-bento-star flex shrink-0 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-foreground shadow-sm" aria-hidden="true">★</div>
          <p className="stats-bento-compact-value whitespace-nowrap text-foreground">
            4.9 <span className="stats-bento-scale">/ 5.0</span>
          </p>
          <p className="stats-bento-kicker stats-bento-kicker--rating">Student Experience</p>
        </div>
        </div>}

        <div
          className="min-w-0 w-full"
          aria-label="Life at MEC videos"
        >
          <div ref={carouselRef} className={`flex h-full items-stretch gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${homeTheme ? "stats-infinite-track" : "snap-x snap-mandatory"}`}>
            {displayedVideos.map((item, displayIndex) => {
              const index = displayIndex % campusVideos.length;
              const videoKey = String(displayIndex);

              return (
                <StatsVideoCard
                  key={videoKey}
                  item={item}
                  index={index}
                  videoKey={videoKey}
                  isPlaying={playingId === videoKey}
                  hasStarted={Boolean(startedIds[videoKey])}
                  homeTheme={homeTheme}
                  startupProfiles={startupProfiles}
                  onRegisterVideo={(key, node) => { videoRefs.current[key] = node; }}
                  onPlayStart={(key) => {
                    setStartedIds((current) => current[key] ? current : { ...current, [key]: true });
                    setPlayingId(key);
                  }}
                  onPauseOrEnd={(key) => setPlayingId((current) => current === key ? null : current)}
                  onToggle={(key) => void toggleVideo(key)}
                  onFullscreenStateChange={(key, fullscreen) => {
                    if (fullscreen) fullscreenIdsRef.current[key] = true;
                    else delete fullscreenIdsRef.current[key];
                  }}
                />
              );
            })}
          </div>
          <div className="stats-video-nav" role="group" aria-label="Scroll campus videos">
            <button
              type="button"
              className="stats-video-nav-btn"
              aria-label="Previous video"
              onClick={() => stepCarousel(-1)}
            >
              <ChevronLeft className="stats-video-nav-icon" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="stats-video-nav-btn"
              aria-label="Next video"
              onClick={() => stepCarousel(1)}
            >
              <ChevronRight className="stats-video-nav-icon" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      )}
      </div>
    </section>
  );
};

export default StatsBento;
