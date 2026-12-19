"use client";
import { sitePath } from '@/lib/site-path';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';

// Keep the supplied CDN images directly rendered without an image optimization service.
/* eslint-disable @next/next/no-img-element */

import { sampleStartups } from "@/lib/sample-startups";
import React, { useState, useEffect, useCallback, useRef } from "react";

export interface CarouselItem {
  tag?: string;
  titleLine1: string;
  titleLine2?: string;
  desc?: string;
  img: string;
  imgSrcSet?: string;
  videoUrl?: string;
  captionsUrl?: string;
  ctaText?: string;
  ctaUrl?: string;
}

export interface CoverFlowCarouselProps {
  items?: CarouselItem[];
  sectionLabel?: string;
  showHeader?: boolean;
  embedded?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  className?: string;
  onCtaClick?: (item: CarouselItem) => void;
}

export const defaultDishes: CarouselItem[] = [
  {
    "titleLine1": "Pongal",
    "img": sitePath('/images/campus-media/pongal.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/pongal-380.webp')} 380w, ${sitePath('/images/campus-media/pongal-420.webp')} 420w, ${sitePath('/images/campus-media/pongal.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/pongal.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Madrascals",
    "img": sitePath('/images/campus-media/madrascals.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/madrascals-380.webp')} 380w, ${sitePath('/images/campus-media/madrascals-420.webp')} 420w, ${sitePath('/images/campus-media/madrascals.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/madrascals.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Football",
    "img": sitePath('/images/campus-media/football.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/football-380.webp')} 380w, ${sitePath('/images/campus-media/football-420.webp')} 420w, ${sitePath('/images/campus-media/football.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/football.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Student Life",
    "img": sitePath('/images/campus-media/student-life-one.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/student-life-one-380.webp')} 380w, ${sitePath('/images/campus-media/student-life-one-420.webp')} 420w, ${sitePath('/images/campus-media/student-life-one.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/student-life.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Campus Tour",
    "img": sitePath('/images/campus-media/campus-thumbnail.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/campus-thumbnail-380.webp')} 380w, ${sitePath('/images/campus-media/campus-thumbnail-420.webp')} 420w, ${sitePath('/images/campus-media/campus-thumbnail.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "Roadies",
    "img": sitePath('/images/campus-media/roadies.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/roadies-380.webp')} 380w, ${sitePath('/images/campus-media/roadies-420.webp')} 420w, ${sitePath('/images/campus-media/roadies.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/roadies.mp4",
    "ctaText": "Watch video"
  },
  {
    "titleLine1": "CampusOne App Launch",
    "img": sitePath('/images/campus-media/arun.webp'),
    "imgSrcSet": `${sitePath('/images/campus-media/arun-380.webp')} 380w, ${sitePath('/images/campus-media/arun-420.webp')} 420w, ${sitePath('/images/campus-media/arun.webp')} 608w`,
    "videoUrl": "https://www.madrascollege.ac.in/bucket/popup-videos/campusone-app-launch.mp4",
    "ctaText": "Watch video"
  }
];

export function CoverFlowCarousel({
  items = defaultDishes,
  sectionLabel = "Start Up stories",
  showHeader = true,
  embedded = false,
  autoplay = true,
  autoplayDelay = 2200,
  className = "",
  onCtaClick,
}: CoverFlowCarouselProps) {
  const [slideIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [inView, setInView] = useState(true);
  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const dragActive = useRef(false);
  const didDrag = useRef(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    });
    obs.observe(node);
    return () => obs.disconnect();
  }, []);
  const total = items.length;
  const currentIndex = total > 0 ? slideIndex % total : 0;

  const nextSlide = useCallback(() => {
    if (total > 1) setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total > 1) setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (idx: number) => {
    if (total > 0) setCurrentIndex(idx % total);
  };

  useEffect(() => {
    if (!inView || !autoplay || isHovered || isFocused || isDragging || reduceMotion || total <= 1) return;
    const timer = setTimeout(nextSlide, autoplayDelay);
    return () => clearTimeout(timer);
  }, [inView, autoplay, autoplayDelay, isHovered, isFocused, isDragging, reduceMotion, nextSlide, total, slideIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prevSlide(); }
    if (e.key === "ArrowRight") { e.preventDefault(); nextSlide(); }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    dragActive.current = true;
    didDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragActive.current) return;
    const dx = e.clientX - dragStartX.current;
    const dy = e.clientY - dragStartY.current;
    if (!didDrag.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      didDrag.current = true;
      setIsDragging(true);
    }
    if (didDrag.current && Math.abs(dx) > 55) {
      if (dx < 0) nextSlide();
      else prevSlide();
      dragStartX.current = e.clientX;
    }
  };

  const handlePointerUp = () => {
    dragActive.current = false;
    setIsDragging(false);
    if (didDrag.current) {
      requestAnimationFrame(() => {
        didDrag.current = false;
      });
    }
  };

  if (!items || items.length === 0) return null;

  const Container = embedded ? "div" : "section";

  return (
    // Touch swipes and hover/focus only supplement the accessible navigation buttons.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <Container
      ref={sectionRef as React.RefObject<HTMLDivElement & HTMLElement>}
      className={embedded
        ? `mec-video-coverflow mec-video-coverflow--embedded relative w-full flex items-center justify-center overflow-hidden ${className}`
        : `mec-video-coverflow relative w-full min-h-[47.5rem] flex items-center justify-center overflow-hidden py-12 ${className}`}
      style={embedded ? { fontFamily: "inherit" } : {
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
        handlePointerUp();
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
    >
      <div className="relative mec-container z-10 flex flex-col items-center">
        {showHeader && (
          <header className="mx-auto mb-16 max-w-3xl text-center text-foreground">
            {sectionLabel && <p className="home-section-label">{sectionLabel}</p>}
            <h2 className="">We don&apos;t<br /><span className="home-heading-highlight">just talk.</span></h2>
            <p className="home-intro-description mx-auto mt-6 max-w-2xl text-muted-foreground">MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.</p>
          </header>
        )}

        <div className="relative w-full overflow-x-clip" style={{ containerType: "inline-size" }}>
        {/* 3D Coverflow Stage */}
        <div
          className={embedded
            ? "relative w-full flex justify-center items-center select-none"
            : "relative w-full flex justify-center items-center mb-8 select-none"}
          style={{
            perspective: "87.5rem",
            height: "calc(min(100cqw, var(--video-frame-width)) / (var(--video-frame-ratio)) + 1.25rem)",
            touchAction: "pan-y",
            cursor: isDragging ? "grabbing" : "grab",
          }}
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
              transform = "translateX(15.5cqw) scale(0.84) rotateY(-24deg)";
              opacity = 1;
              zIndex = 20;

            } else if (offset === 2) {
              transform = "translateX(28.5cqw) scale(0.68) rotateY(-38deg)";
              opacity = 1;
              zIndex = 10;

            } else if (offset === 3 && total >= 7) {
              transform = "translateX(38.5cqw) scale(0.52) rotateY(-45deg)";
              opacity = 1;
              zIndex = 5;

            } else if (offset === total - 3 && total >= 7) {
              transform = "translateX(-38.5cqw) scale(0.52) rotateY(45deg)";
              opacity = 1;
              zIndex = 5;

            } else if (offset === total - 1) {
              transform = "translateX(-15.5cqw) scale(0.84) rotateY(24deg)";
              opacity = 1;
              zIndex = 20;

            } else if (offset === total - 2) {
              transform = "translateX(-28.5cqw) scale(0.68) rotateY(38deg)";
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
                  overflow: "hidden",
                  backgroundColor: "#171311",
                  transform,
                  opacity,
                  zIndex,
                  transformOrigin: "center center",
                  transition: reduceMotion ? "none" : "all 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                  boxShadow: "none",
                  cursor: isDragging ? "grabbing" : isCenter ? "default" : "pointer",
                }}
              >
                {!isCenter && opacity > 0 && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label={`Show ${item.titleLine1}`}
                    className="absolute inset-0 z-30 cursor-pointer"
                    onClick={() => {
                      if (!didDrag.current) goToSlide(idx);
                    }}
                  />
                )}
                {/* Photo */}
                <img
                  src={item.img}
                  srcSet={item.imgSrcSet}
                  sizes={
                    idx === 0
                      ? "(max-width: 600px) 273px, 414px"
                      : offset === 1 || offset === total - 1
                        ? "(max-width: 600px) 214px, 353px"
                        : "(max-width: 600px) 159px, 320px"
                  }
                  alt={item.titleLine1}
                  draggable={false}
                  loading="eager"
                  fetchPriority={idx === 0 ? "high" : "low"}
                  decoding="async"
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
                    onClick={() => {
                      if (didDrag.current) return;
                      if (onCtaClick) onCtaClick(item);
                      else if (item.videoUrl) playSiteVideo(item.videoUrl, item.titleLine1, item.captionsUrl);
                    }}
                    className="absolute inset-0 z-30 grid place-items-center disabled:cursor-default"
                  >
                    <VideoPlayGlyph />
                  </button>
                )}
                <div className="startup-video-caption hidden min-[761px]:block pointer-events-none absolute inset-x-4 bottom-4 z-20 p-5 text-left text-white">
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
        </div>
      </div>
    </Container>
  );
}

export const Component = CoverFlowCarousel;
export default CoverFlowCarousel;
