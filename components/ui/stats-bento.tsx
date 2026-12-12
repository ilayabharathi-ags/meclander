"use client";
import { VideoPlayGlyph } from '@/components/ui/video-play-button';

import OutcomeVideoCarousel from "@/components/ui/outcome-video-carousel";

import "./stats-bento.css";


import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { campusVideos } from "@/lib/campus-videos";
import { sitePath } from "@/lib/site-path";

import { sampleStartups } from "@/lib/sample-startups";

export const StatsBento = ({ label = "Internship Outcome", threeColumns = false, startupProfiles = false, homeTheme = false }: { homeTheme?: boolean; label?: string; threeColumns?: boolean; startupProfiles?: boolean }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [startedIds, setStartedIds] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const carouselRef = useRef<HTMLDivElement>(null);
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
      const nextCenterOffset = cardBounds.left - trackBounds.left + track.scrollLeft + cardBounds.width / 2 - track.clientWidth / 2;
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

    const delayResume = () => { resumeAfter = performance.now() + 1800; };
    const advance = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 0;
      lastTime = time;
      if (time >= resumeAfter && !document.hidden &&
          !track.querySelector(":focus-visible") &&
          !track.querySelector("video[data-playing]") &&
          !(pointerCanHover.matches && track.matches(":hover"))) {
        distance += elapsed * 0.065;
        const pixels = Math.floor(distance);
        if (pixels > 0) track.scrollLeft += pixels;
        distance -= pixels;
      }
      frame = requestAnimationFrame(advance);
    };
    const syncMotion = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !motion.matches) frame = requestAnimationFrame(advance);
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
    <section data-home-theme={homeTheme || undefined} className={homeTheme
      ? "bg-card px-[var(--mec-page-gutter)] pb-24 text-foreground"
      : threeColumns
      ? "grid min-h-screen w-full grid-cols-[15%_70%_15%] items-center overflow-hidden bg-card py-24 text-foreground"
      : "flex min-h-screen flex-col justify-center bg-card px-[var(--mec-page-gutter)] py-24 text-foreground"}>
      <div className={threeColumns ? "col-start-2 min-w-0" : "w-full"}>
      {homeTheme ? (
        <header className="stats-mec-banner">
          <Image src={sitePath('/mec-shield.png')} alt="" width={73} height={100} unoptimized className="stats-mec-banner__watermark" />
          <Image src={sitePath('/mec-shield.png')} alt="" width={73} height={100} unoptimized className="stats-mec-banner__crest" />
          <div className="stats-mec-banner__text">
            <p>Not your typical engineering college</p>
            <h2>Madras Engineering College</h2>
          </div>
        </header>
      ) : <div className="mb-10 flex w-full flex-col items-center text-center md:mb-14">
        <p className="mb-3 uppercase text-muted-foreground">
          {label}
        </p>
        <h2 className="max-w-5xl text-foreground">
          More than a degree.<br />A launchpad
        </h2>
        <p className="mt-5 max-w-3xl text-muted-foreground">
          Learn through industry-led programs, ambitious projects and a campus experience designed to turn potential into real-world impact.
        </p>
      </div>}

      {threeColumns ? (
        <OutcomeVideoCarousel videos={campusVideos} />
      ) : (
      <div className={homeTheme ? "w-full" : "grid w-full grid-cols-1 gap-8 lg:grid-cols-[400px_minmax(0,1fr)]"}>
        {!homeTheme && <div className={threeColumns ? "grid min-w-0 w-full grid-cols-1 gap-4 sm:grid-cols-6" : "grid w-full grid-cols-1 gap-4 sm:grid-cols-6 lg:w-[400px]"}>
        <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8 sm:col-span-6 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,#808080_0px_1px,transparent_1px_10px)] opacity-30 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)]" />
          <div className="relative">
            <span className="mb-6 inline-block rounded-full bg-secondary px-3 py-1 uppercase text-muted-foreground">
              Project-Based Learning
            </span>
            <h3 className="text-primary">64+</h3>
          </div>
          <p className="relative max-w-xs text-muted-foreground">
            Industry-aligned projects that help students build, test and ship ideas from their first year.
          </p>
        </div>

        <div className="flex min-h-48 items-center justify-between rounded-3xl border border-border bg-card p-8 sm:col-span-6">
          <div>
            <p className="mb-1 uppercase text-muted-foreground">Placement Growth</p>
            <p className="text-foreground">+240%</p>
          </div>
          <div className="flex h-8 items-end gap-1">
            {[10, 20, 40, 30, 60, 50, 80, 70, 90, 100, 110].map((height, index) => (
              <div key={index} className="w-1.5 rounded-full bg-primary" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="flex min-h-48 flex-col justify-center rounded-3xl border border-border bg-card p-6 text-center sm:col-span-2">
          <p className="text-foreground">12</p>
          <p className="uppercase text-muted-foreground">Industry Awards</p>
        </div>

        <div className="flex min-h-48 items-center gap-4 rounded-3xl border border-border bg-card p-6 sm:col-span-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground shadow-sm">★</div>
          <div>
            <p className="text-foreground">4.9 / 5.0</p>
            <p className="mt-1 text-muted-foreground">Student Experience</p>
          </div>
        </div>
        </div>}

        <div
          className={homeTheme ? "stats-home-video-bleed" : threeColumns ? "min-w-0 w-full" : "min-w-0 w-[calc(100%+var(--mec-page-gutter))] -mr-[var(--mec-page-gutter)]"}
          aria-label="Life at MEC videos"
        >
          <div ref={carouselRef} className={`flex h-full items-stretch gap-4 overflow-x-auto overscroll-x-contain pr-[var(--mec-page-gutter)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${homeTheme ? "stats-infinite-track" : "snap-x snap-mandatory"}`}>
            {displayedVideos.map((item, displayIndex) => {
              const index = displayIndex % campusVideos.length;
              const videoKey = String(displayIndex);
              const isPlaying = playingId === videoKey;

              return (
                <article
                  key={videoKey}
                  className="mec-video-frame group relative snap-start overflow-hidden rounded-3xl bg-neutral-900"
                >
                  {!startedIds[videoKey] && (
                    <Image
                      src={item.poster}
                      alt=""
                      aria-hidden="true"
                      fill
                      unoptimized
                      loading="lazy"
                      sizes="(max-width: 767px) 92vw, 414px"
                      className="object-cover"
                    />
                  )}
                  <video
                    ref={(node) => { videoRefs.current[videoKey] = node; }}
                    src={item.video}
                    className="absolute inset-0 size-full object-cover"
                    playsInline
                    data-playing={isPlaying || undefined}
                    preload="none"
                    aria-label={item.title}
                    onPlay={() => {
                      setStartedIds((current) => current[videoKey] ? current : { ...current, [videoKey]: true });
                      setPlayingId(videoKey);
                    }}
                    onEnded={() => setPlayingId(null)}
                    onPause={() => setPlayingId((current) => current === videoKey ? null : current)}
                  >
                    <track kind="captions" />
                  </video>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
                  <button
                    type="button"
                    onClick={() => void toggleVideo(videoKey)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${item.title}`}
                  >
                    <VideoPlayGlyph playing={isPlaying} />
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
                    <h3 className="pointer-events-none absolute inset-x-6 bottom-6 text-white">
                      {item.title}
                    </h3>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
      )}
      </div>
    </section>
  );
};

export default StatsBento;
