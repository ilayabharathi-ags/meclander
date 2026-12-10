"use client";

import { VideoPlayButton } from '@/components/ui/video-play-button';

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type VideoItem = { id: string; title: string; video: string; poster: string };

export default function OutcomeVideoCarousel({ videos }: { videos: VideoItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moving = useRef(false);
  const visible = useRef(false);
  const selected = useRef(1);
  const [active, setActive] = useState(1);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [startedIndices, setStartedIndices] = useState<Record<number, boolean>>({});

  const pauseAll = useCallback(() => {
    videoRefs.current.forEach((video) => video?.pause());
  }, []);
  const playCenter = useCallback(() => {
    if (visible.current && !moving.current) {
      const video = videoRefs.current[selected.current];
      if (video) void video.play().catch(() => { /* Native controls remain available if autoplay is blocked. */ });
    }
  }, []);
  const goTo = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    pauseAll();
    moving.current = true;
    track.scrollTo({
      left: slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[selected.current] as HTMLElement;
    track.scrollLeft = slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (visible.current) playCenter();
      else pauseAll();
    }, { threshold: 0.5 });
    observer.observe(track);
    return () => {
      observer.disconnect();
      if (timer.current) clearTimeout(timer.current);
      pauseAll();
    };
  }, [pauseAll, playCenter]);

  const onScroll = () => {
    moving.current = true;
    pauseAll();
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let nearest = 0;
      let distance = Infinity;
      Array.from(track.children).forEach((child, index) => {
        const slide = child as HTMLElement;
        const delta = Math.abs(slide.offsetLeft + slide.clientWidth / 2 - center);
        if (delta < distance) { distance = delta; nearest = index; }
      });
      selected.current = nearest;
      setActive(nearest);
      moving.current = false;
      playCenter();
    }, 160);
  };

  return (
    <section aria-roledescription="carousel" aria-label="Start up outcome videos">
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="relative flex w-full snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[max(0px,calc((100%_-_var(--video-frame-width))/2))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {videos.map((item, index) => (
          <div key={item.id} className="mec-video-frame relative snap-center snap-always overflow-hidden rounded-3xl bg-black">
            {!startedIndices[index] && (
              <Image
                src={item.poster}
                alt=""
                aria-hidden="true"
                fill
                unoptimized
                loading="lazy"
                sizes="(max-width: 767px) 92vw, 414px"
                className="object-contain"
              />
            )}
            <video
              ref={(node) => { videoRefs.current[index] = node; }}
              src={item.video}
              muted
              playsInline
              controls={active === index}
              preload="none"
              tabIndex={active === index ? 0 : -1}
              aria-label={item.title}
              onPlay={(event) => {
                if (selected.current !== index || moving.current || !visible.current) event.currentTarget.pause();
                else {
                  setStartedIndices((current) => current[index] ? current : { ...current, [index]: true });
                  setPlayingIndex(index);
                }
              }}
              onPause={() => setPlayingIndex(current => current === index ? null : current)}
              onEnded={() => setPlayingIndex(current => current === index ? null : current)}
              className="absolute inset-0 size-full object-contain"
            />
            {active === index && playingIndex !== index && (
              <VideoPlayButton
                label={item.title}
                onClick={() => {
                  selected.current = index;
                  moving.current = false;
                  visible.current = true;
                  void videoRefs.current[index]?.play().catch(() => {});
                }}
              />
            )}
            {active !== index && <button type="button" onClick={() => goTo(index)} className="absolute inset-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white" aria-label={`Watch ${item.title}`} />}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between gap-3">
        <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-neutral-300 px-3 disabled:opacity-30" aria-label="Previous video"><ChevronLeft className="size-5" /><span className="hidden sm:inline">Previous</span></button>
        <p className="text-center text-neutral-600" aria-live="polite">{videos[active].title} · {active + 1} / {videos.length}</p>
        <button type="button" onClick={() => goTo(active + 1)} disabled={active === videos.length - 1} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-neutral-300 px-3 disabled:opacity-30" aria-label="Next video"><span className="hidden sm:inline">Next</span><ChevronRight className="size-5" /></button>
      </div>
    </section>
  );
}
