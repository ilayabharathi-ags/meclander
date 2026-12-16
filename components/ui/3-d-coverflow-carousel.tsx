"use client";
import { VideoPlayButton, VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

// Keep the supplied CDN images directly rendered without an image optimization service.
/* eslint-disable @next/next/no-img-element */

import { sampleStartups } from "@/lib/sample-startups";

import { X, ChevronLeft as ChevronLeftIcon, ChevronRight as ChevronRightIcon } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import React, { useState, useEffect, useCallback, useRef } from "react";

export interface CarouselItem {
  tag?: string;
  titleLine1: string;
  titleLine2?: string;
  desc?: string;
  img: string;
  videoUrl?: string;
  captionsUrl?: string;
  ctaText?: string;
  ctaUrl?: string;
}

function CoverFlowSlidePlayer({
  src,
  captionsUrl,
  title,
  onClose,
}: {
  src: string;
  captionsUrl?: string;
  title: string;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => setPlaying(false));
  }, [src]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    try {
      await video.play();
    } catch {
      setPlaying(false);
    }
  };

  return (
    <div ref={containerRef} data-mec-video-surface="true" className="absolute inset-0 z-40 bg-black">
      <video
        ref={videoRef}
        src={src}
        autoPlay
        playsInline
        preload="auto"
        aria-label={title}
        className="h-full w-full object-contain"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={onClose}
      >
        <track kind="captions" src={captionsUrl} srcLang="en" label="English" default />
      </video>
      <VideoPlayButton playing={playing} label={title} onClick={() => void togglePlay()} />
      {!isFullscreen && (
        <button
          type="button"
          aria-label="Close video"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="absolute right-3 top-3 z-30 rounded-full bg-black/70 p-2 text-white"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
      <VideoFullscreenControl
        containerRef={containerRef}
        videoRef={videoRef}
        playing={playing}
        label={title}
        onFullscreenChange={setIsFullscreen}
      />
    </div>
  );
}

export interface CoverFlowCarouselProps {
  items?: CarouselItem[];
  sectionLabel?: string;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
  onCtaClick?: (item: CarouselItem) => void;
}

export const defaultDishes: CarouselItem[] = [
  {
    "titleLine1": "Pongal",
    "img": "https://www.madrascollege.ac.in/bucket/pongal.jpeg",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/pongal.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Madrascals",
    "img": "https://www.madrascollege.ac.in/bucket/madrascals.jpeg",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/madrascals.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Football",
    "img": "https://www.madrascollege.ac.in/bucket/football.jpeg",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/football.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Student Life",
    "img": "https://www.madrascollege.ac.in/bucket/student-life-one.png",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/student-life.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Campus Tour",
    "img": "https://www.madrascollege.ac.in/bucket/campus-thumbnail.avif",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Roadies",
    "img": "https://www.madrascollege.ac.in/bucket/roadies.jpeg",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/roadies.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "CampusOne App Launch",
    "img": "https://www.madrascollege.ac.in/bucket/arun.avif",
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/campusone-app-launch.mp4",
    "ctaText": "Watch video"
  }
];

export function CoverFlowCarousel({
  items = defaultDishes,
  sectionLabel = "Start Up stories",
  autoplay = true,
  autoplayDelay = 2200,
  className = "",
  onCtaClick,
}: CoverFlowCarouselProps) {
  const [slideIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();
  const touchStartX = useRef(0);
  const total = items.length;
  const currentIndex = total > 0 ? slideIndex % total : 0;

  const nextSlide = useCallback(() => {
    setPlayingIndex(null);
    if (total > 1) setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setPlayingIndex(null);
    if (total > 1) setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (idx: number) => {
    setPlayingIndex(null);
    if (total > 0) setCurrentIndex(idx % total);
  };

  useEffect(() => {
    if (!autoplay || playingIndex !== null || isHovered || isFocused || reduceMotion || total <= 1) return;
    const timer = setTimeout(nextSlide, autoplayDelay);
    return () => clearTimeout(timer);
  }, [autoplay, autoplayDelay, isHovered, isFocused, reduceMotion, nextSlide, total, playingIndex, slideIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prevSlide(); }
    if (e.key === "ArrowRight") { e.preventDefault(); nextSlide(); }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) nextSlide();
      else prevSlide();
    }
  };

  if (!items || items.length === 0) return null;

  return (
    // Touch swipes and hover/focus only supplement the accessible navigation buttons.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      className={`relative w-full min-h-[47.5rem] flex items-center justify-center overflow-hidden py-12 ${className}`}
      style={{
        backgroundColor: "var(--mec-background)",
        color: "var(--mec-text)",
        fontFamily: "inherit",
      }}
      aria-label={sectionLabel || "Featured carousel"}
      aria-roledescription="carousel"
      onFocusCapture={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
          setIsFocused(true);
        }
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsFocused(false);
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setIsHovered(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative mec-container z-10 flex flex-col items-center">
        <header className="mx-auto mb-16 max-w-3xl text-center text-foreground">
          {sectionLabel && <p className="mb-4 uppercase text-primary">{sectionLabel}</p>}
          <h2 className="">We don&apos;t<br /><span className="home-heading-highlight">just talk.</span></h2>
          <p className="home-intro-description mx-auto mt-6 max-w-2xl text-muted-foreground">MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
        </header>

        <div className="relative w-full overflow-x-clip" style={{ containerType: "inline-size" }}>
        {/* 3D Coverflow Stage */}
        <div
          className="relative w-full flex justify-center items-center mb-8 select-none"
          style={{ perspective: "87.5rem", height: "calc(min(100cqw, var(--video-frame-width)) / (var(--video-frame-ratio)) + 1.25rem)" }}
        >
          {items.map((item, idx) => {
            const startup = sampleStartups[idx % sampleStartups.length];
            const offset = (idx - currentIndex + total) % total;

            let transform = "translateX(0px) scale(0.4) rotateY(0deg)";
            let opacity = 0;
            let zIndex = 0;

            let isCenter = false;

            if (offset === 0) {
              isCenter = true;
              transform = "translateX(0px) scale(1) rotateY(0deg)";
              opacity = 1;
              zIndex = 30;

            } else if (offset === 1) {
              transform = "translateX(16cqw) scale(0.84) rotateY(-24deg)";
              opacity = 1;
              zIndex = 20;

            } else if (offset === 2) {
              transform = "translateX(30cqw) scale(0.68) rotateY(-38deg)";
              opacity = 1;
              zIndex = 10;

            } else if (offset === 3 && total >= 7) {
              transform = "translateX(42cqw) scale(0.52) rotateY(-45deg)";
              opacity = 1;
              zIndex = 5;

            } else if (offset === total - 3 && total >= 7) {
              transform = "translateX(-42cqw) scale(0.52) rotateY(45deg)";
              opacity = 1;
              zIndex = 5;

            } else if (offset === total - 1) {
              transform = "translateX(-16cqw) scale(0.84) rotateY(24deg)";
              opacity = 1;
              zIndex = 20;

            } else if (offset === total - 2) {
              transform = "translateX(-30cqw) scale(0.68) rotateY(38deg)";
              opacity = 1;
              zIndex = 10;

            }

            return (
              <div
                key={idx}
                className="mec-video-frame"

                style={{
                  position: "absolute",
                  alignSelf: "center",
                  borderRadius: "1.125rem",
                  overflow: "hidden",
                  backgroundColor: "#171311",
                  transform,
                  opacity,
                  zIndex,
                  transformOrigin: "center center",
                  transition: reduceMotion ? "none" : "all 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                  boxShadow: isCenter
                    ? "none"
                    : "0 0.9375rem 2.1875rem rgba(0,0,0,0.5)",
                  cursor: isCenter ? "default" : "pointer",
                }}
              >
                {!isCenter && opacity > 0 && (
                  <button type="button" tabIndex={-1} aria-label={`Show ${item.titleLine1}`} className="absolute inset-0 z-30 cursor-pointer" onClick={() => goToSlide(idx)} />
                )}
                {/* Photo */}
                <img
                  src={item.img}
                  alt={item.titleLine1}
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                {isCenter && playingIndex !== idx && (
                  <button
                    type="button"
                    aria-label={`Play ${item.titleLine1}`}
                    title={item.videoUrl ? "Play video" : "Video not added yet"}
                    disabled={!item.videoUrl}
                    onClick={() => onCtaClick ? onCtaClick(item) : setPlayingIndex(idx)}
                    className="absolute inset-0 z-30 grid place-items-center disabled:cursor-default"
                  >
                    <VideoPlayGlyph />
                  </button>
                )}
                {isCenter && playingIndex === idx && item.videoUrl && (
                  <CoverFlowSlidePlayer
                    src={item.videoUrl}
                    captionsUrl={item.captionsUrl}
                    title={item.titleLine1}
                    onClose={() => setPlayingIndex(null)}
                  />
                )}

                {/* Startup details stay hidden during video playback. */}
                <div hidden={playingIndex === idx} className="startup-video-caption hidden min-[761px]:block pointer-events-none absolute inset-x-4 bottom-4 z-20 p-5 text-left text-white">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl text-neutral-950" style={{ backgroundColor: startup.color }}>
                      {startup.mark}
                    </span>
                    <h3 className="type-h4">{startup.name}</h3>
                  </div>
                  <p className="mt-2 line-clamp-2 text-white/75">{startup.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <button
          onKeyDown={handleKeyDown}
          onClick={prevSlide}
          type="button"
          aria-label="Previous slide"
          style={{
            position: "absolute",
            left: "0",
            top: "50%",
            transform: "translateY(-50%)",
            width: "2.875rem",
            height: "2.875rem",
            borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(0.5rem)",
            cursor: "pointer",
            boxShadow: "0 0.5rem 1.5rem rgba(0,0,0,0.4)",
            zIndex: 40,
            transition: "all 200ms ease",
          }}
        >
          <ChevronLeftIcon />
        </button>

        <button
          onKeyDown={handleKeyDown}
          onClick={nextSlide}
          type="button"
          aria-label="Next slide"
          style={{
            position: "absolute",
            right: "0",
            top: "50%",
            transform: "translateY(-50%)",
            width: "2.875rem",
            height: "2.875rem",
            borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(0.5rem)",
            cursor: "pointer",
            boxShadow: "0 0.5rem 1.5rem rgba(0,0,0,0.4)",
            zIndex: 40,
            transition: "all 200ms ease",
          }}
        >
          <ChevronRightIcon />
        </button>

        </div>
      </div>
    </section>
  );
}

export const Component = CoverFlowCarousel;
export default CoverFlowCarousel;
