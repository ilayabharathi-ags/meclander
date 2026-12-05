"use client";

// Keep the supplied CDN images directly rendered without an image optimization service.
/* eslint-disable @next/next/no-img-element */

import { sampleStartups } from "@/lib/sample-startups";

import { Play, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import React, { useState, useEffect, useCallback, useRef } from "react";

// Inline Icons (Zero external dependencies)
const ChevronLeftIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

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
  autoplayDelay = 5000,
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
    const interval = setInterval(nextSlide, autoplayDelay);
    return () => clearInterval(interval);
  }, [autoplay, autoplayDelay, isHovered, isFocused, reduceMotion, nextSlide, total, playingIndex]);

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
      className={`relative w-full min-h-[760px] flex items-center justify-center overflow-hidden py-12 ${className}`}
      style={{
        backgroundColor: "var(--mec-background)",
        color: "var(--mec-text)",
        fontFamily: "inherit",
      }}
      aria-label={sectionLabel || "Featured carousel"}
      aria-roledescription="carousel"
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsFocused(false);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full mx-auto px-[var(--mec-page-gutter)] z-10 flex flex-col items-center">
        <header className="mx-auto mb-16 max-w-3xl text-center text-foreground">
          {sectionLabel && <p className="mb-4 text-xs font-black uppercase tracking-[.18em] text-primary">{sectionLabel}</p>}
          <h2 className="text-5xl font-black leading-[.95] tracking-[-.055em] sm:text-7xl">We don&apos;t<br /><span className="home-heading-highlight">just talk.</span></h2>
          <p className="home-intro-description mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
        </header>

        <div className="relative w-full" style={{ containerType: "inline-size" }}>
        {/* 3D Coverflow Stage */}
        <div
          className="relative w-full flex justify-center items-center mb-8 select-none"
          style={{ perspective: "1400px", height: "calc(clamp(600px, 45.6cqw, 792px) + 20px)" }}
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

                style={{
                  position: "absolute",
                  width: "min(clamp(280px, 25cqw, 440px), 100cqw)",
                  height: "clamp(600px, 45.6cqw, 792px)",
                  borderRadius: "18px",
                  overflow: "hidden",
                  backgroundColor: "#171311",
                  transform,
                  opacity,
                  zIndex,
                  transformOrigin: "center center",
                  transition: reduceMotion ? "none" : "all 800ms cubic-bezier(0.25, 1, 0.5, 1)",
                  boxShadow: isCenter
                    ? "none"
                    : "0 15px 35px rgba(0,0,0,0.5)",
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
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                {isCenter && (
                  <button
                    type="button"
                    aria-label={`Play ${item.titleLine1}`}
                    title={item.videoUrl ? "Play video" : "Video not added yet"}
                    disabled={!item.videoUrl}
                    onClick={() => onCtaClick ? onCtaClick(item) : setPlayingIndex(idx)}
                    className="absolute left-1/2 top-1/2 z-30 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/20 text-white shadow-lg backdrop-blur-sm enabled:cursor-pointer enabled:hover:bg-white/30 disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                  </button>
                )}
                {isCenter && playingIndex === idx && item.videoUrl && (
                  <div className="absolute inset-0 z-40 bg-black">
                    <video src={item.videoUrl} controls autoPlay playsInline preload="none" className="h-full w-full object-contain" onEnded={() => setPlayingIndex(null)}>
                      <track kind="captions" src={item.captionsUrl} srcLang="en" label="English" default />
                    </video>
                    <button type="button" aria-label="Close video" onClick={() => setPlayingIndex(null)} className="absolute right-3 top-3 rounded-full bg-black/70 p-2 text-white">
                      <X className="size-5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Startup details stay hidden during video playback. */}
                <div hidden={playingIndex === idx} className="pointer-events-none absolute inset-x-4 bottom-4 z-20 p-5 text-left text-white">
                  <div className="flex items-center gap-3">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-xl text-sm font-black tracking-[-0.06em] text-neutral-950" style={{ backgroundColor: startup.color }}>
                      {startup.mark}
                    </span>
                    <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em]">{startup.name}</h3>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/75">{startup.description}</p>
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
            left: "0px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(8px)",
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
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
            right: "0px",
            top: "50%",
            transform: "translateY(-50%)",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            backgroundColor: "rgba(0,0,0,0.55)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(8px)",
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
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
