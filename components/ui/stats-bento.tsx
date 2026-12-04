"use client";

import OutcomeVideoCarousel from "@/components/ui/outcome-video-carousel";

import "./stats-bento.css";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { campusVideos } from "@/lib/campus-videos";

import { sampleStartups } from "@/lib/sample-startups";

export const StatsBento = ({ label = "Internship Outcome", threeColumns = false, startupProfiles = false, homeTheme = false }: { homeTheme?: boolean; label?: string; threeColumns?: boolean; startupProfiles?: boolean }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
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
      await selectedVideo.play();
      setPlayingId(id);
    } else {
      selectedVideo.pause();
      setPlayingId(null);
    }
  };

  return (
    <section data-home-theme={homeTheme || undefined} className={threeColumns
      ? "grid min-h-screen w-full grid-cols-[15%_70%_15%] items-center overflow-hidden bg-white py-24 text-neutral-950"
      : "flex min-h-screen flex-col justify-center bg-white px-[var(--mec-page-gutter)] py-24 text-neutral-950"}>
      <div className={threeColumns ? "col-start-2 min-w-0" : "w-full"}>
      <div className="mb-10 flex w-full flex-col items-center text-center md:mb-14">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
          {label}
        </p>
        <h2 className="max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-6xl">
          More than a degree.<br /><span className={homeTheme ? "stats-home-highlight" : undefined}>A launchpad</span>
        </h2>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg">
          Learn through industry-led programs, ambitious projects and a campus experience designed to turn potential into real-world impact.
        </p>
      </div>

      {threeColumns ? (
        <OutcomeVideoCarousel videos={campusVideos} />
      ) : (
      <div className={homeTheme ? "w-full" : "grid w-full grid-cols-1 gap-8 md:grid-cols-[400px_minmax(0,1fr)]"}>
        {!homeTheme && <div className={threeColumns ? "grid min-w-0 w-full grid-cols-1 gap-4 sm:grid-cols-6" : "grid w-full grid-cols-1 gap-4 sm:grid-cols-6 md:w-[400px]"}>
        <div className="relative flex min-h-80 flex-col justify-between overflow-hidden rounded-3xl border border-neutral-300 bg-white p-8 sm:col-span-6 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,#808080_0px_1px,transparent_1px_10px)] opacity-30 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)]" />
          <div className="relative">
            <span className="mb-6 inline-block rounded-full bg-neutral-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-neutral-600">
              Project-Based Learning
            </span>
            <h3 className="text-6xl font-medium tracking-tighter text-neutral-950">64+</h3>
          </div>
          <p className="relative max-w-xs text-sm text-neutral-600">
            Industry-aligned projects that help students build, test and ship ideas from their first year.
          </p>
        </div>

        <div className="flex min-h-48 items-center justify-between rounded-3xl border border-neutral-300 bg-white p-8 sm:col-span-6">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-neutral-600">Placement Growth</p>
            <p className="text-3xl font-medium text-neutral-950">+240%</p>
          </div>
          <div className="flex h-8 items-end gap-1">
            {[10, 20, 40, 30, 60, 50, 80, 70, 90, 100, 110].map((height, index) => (
              <div key={index} className="w-1.5 rounded-full bg-neutral-950" style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>

        <div className="flex min-h-48 flex-col justify-center rounded-3xl border border-neutral-300 bg-white p-6 text-center sm:col-span-2">
          <p className="text-2xl font-medium text-neutral-950">12</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-600">Industry Awards</p>
        </div>

        <div className="flex min-h-48 items-center gap-4 rounded-3xl border border-neutral-300 bg-white p-6 sm:col-span-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-2xl font-semibold text-neutral-950 shadow-sm">★</div>
          <div>
            <p className="text-sm leading-none text-neutral-950">4.9 / 5.0</p>
            <p className="mt-1 text-xs font-semibold text-neutral-600">Student Experience</p>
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
                  className={`group relative aspect-[9/16] min-w-[250px] snap-start overflow-hidden rounded-3xl bg-neutral-900 sm:min-w-[280px] md:min-w-[360px] lg:min-w-[400px] ${homeTheme ? "md:h-auto" : "md:h-full md:aspect-auto"}`}
                >
                  <video
                    ref={(node) => { videoRefs.current[videoKey] = node; }}
                    src={item.video}
                    poster={item.poster}
                    className="size-full object-cover"
                    playsInline
                    data-playing={isPlaying || undefined}
                    preload={homeTheme ? "none" : "metadata"}
                    onPlay={() => setPlayingId(videoKey)}
                    onEnded={() => setPlayingId(null)}
                    onPause={() => setPlayingId((current) => current === videoKey ? null : current)}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />
                  <button
                    type="button"
                    onClick={() => void toggleVideo(videoKey)}
                    className="absolute inset-0 flex items-center justify-center"
                    aria-label={`${isPlaying ? "Pause" : "Play"} ${item.title}`}
                  >
                    <span className="flex size-20 items-center justify-center rounded-full bg-white/90 text-neutral-950 shadow-lg transition-transform group-hover:scale-105 md:size-24">
                      {isPlaying ? <Pause className="size-8 fill-current" /> : <Play className="ml-1 size-8 fill-current" />}
                    </span>
                  </button>
                  {startupProfiles ? (
                    <div hidden={isPlaying} className="pointer-events-none absolute inset-x-4 bottom-4 p-5 text-white">
                      <div className="flex items-center gap-3">
                        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl text-sm font-black tracking-[-0.06em] text-neutral-950" style={{ backgroundColor: sampleStartups[index].color }}>
                          {sampleStartups[index].mark}
                        </span>
                        <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em]">{sampleStartups[index].name}</h3>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">
                        {sampleStartups[index].description}
                      </p>

                    </div>
                  ) : (
                    <h3 className="pointer-events-none absolute inset-x-6 bottom-6 text-xl font-semibold text-white">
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
