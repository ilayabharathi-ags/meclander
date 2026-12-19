"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft as ArrowLeft, ChevronRight as ArrowRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type TestimonialEntry = { id: string; name: string; role: string; quote: string; description?: string; image?: string; avatarSprite?: { src: string; index: number; count: number } };

const sampleTestimonials: TestimonialEntry[] = [
  {
    id: "1",
    name: "Marcus Rodriguez",
    role: "Product Lead",
    image:
      "https://res.cloudinary.com/harshitproject/image/upload/v1746774430/member-one.png",
    quote:
      "The best investment we've made for our frontend architecture in years.",
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "CEO of DataFlow",
    image:
      "https://res.cloudinary.com/harshitproject/image/upload/v1746774430/member-five.png",
    quote:
      "SolaceUI transformed our design workflow. What used to take weeks now takes days.",
  },

  {
    id: "3",
    name: "Olivia Koe",
    role: "Design Director",
    image:
      "https://res.cloudinary.com/harshitproject/image/upload/v1774017708/member-six.png",
    quote:
      "Simply beautiful components that are easy to customize and integrate.",
  },
  {
    id: "4",
    name: "David Kim",
    role: "Founder",
    image:
      "https://res.cloudinary.com/harshitproject/image/upload/v1746774430/member-two.png",
    quote: "Our development velocity has doubled since adopting SolaceUI.",
  },
  {
    id: "5",
    name: "Amara Okonkwo",
    role: "CTO",
    image:
      "https://res.cloudinary.com/harshitproject/image/upload/v1746774430/member-three.png",
    quote:
      "Accessibility and performance out of the box. Truly impressive work.",
  },
];

export default function Testimonial3({
  entries,
}: {
  entries?: [TestimonialEntry, TestimonialEntry, TestimonialEntry, ...TestimonialEntry[]];
}) {
  const testimonials = entries ?? sampleTestimonials;
  const isSample = !entries;

  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(1);
  const [direction, setDirection] = useState<"next" | "previous">();

  const handleNext = () => {
    setDirection("next");
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection("previous");
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); handlePrev(); }
    if (event.key === "ArrowRight") { event.preventDefault(); handleNext(); }
  };

  const total = testimonials.length;
  const offsets = total < 5 ? [-1, 0, 1] : [-2, -1, 0, 1, 2];
  const visibleItems = offsets.map((offset) => ({
    ...testimonials[(currentIndex + offset + total) % total],
    offset,
  }));

  return (
    <section
      id={isSample ? "about-testimonials" : "student-testimonials"}
      aria-labelledby={isSample ? "testimonial-heading" : "student-testimonials-heading"}
      className={cn("w-full bg-card flex flex-col items-center justify-center overflow-hidden", !isSample && "mec-light-section", isSample ? "py-20" : "py-20 lg:py-28")}
      style={{ "--color-primary": isSample ? "var(--mec-accent)" : "var(--lime)" } as React.CSSProperties}
    >
      <header className="mb-12 px-[var(--mec-page-gutter)] text-center md:mb-16">
        <p className="home-section-label">
          {isSample ? "Sample testimonials" : "Student stories"}
        </p>
        <h2 id={isSample ? "testimonial-heading" : "student-testimonials-heading"} className="text-foreground dark:text-white">
          {isSample ? (
            <>Trusted By The<br />Best People</>
          ) : (
            <>What our<br /><span className="student-stories-highlight">students say</span></>
          )}
        </h2>
        {!isSample && (
          <p className="home-section-description mx-auto max-w-2xl text-muted-foreground">
            Hear from MEC students building real projects, pitching startup ideas, and making the most of campus life.
          </p>
        )}
      </header>

      <div className={cn("relative w-full flex items-stretch justify-center", isSample ? "px-4 md:px-8 max-w-[112.5rem]" : "px-[var(--mec-page-gutter)] max-w-[calc(100rem+2*var(--mec-page-gutter))]")}>
        <div className={cn("flex flex-row items-stretch justify-center w-full", !isSample && "relative md:gap-3")}>
          {visibleItems.map((item, index) => {
            const isCenter = item.offset === 0;

            return (
              <React.Fragment key={item.id}>
                {/* Outer cards join the row on wide screens. */}
                {isSample && index > 0 && (
                  <div className={cn("hidden w-3 relative shrink-0", visibleItems.length === 5 && (index === 1 || index === 4) ? "xl:block" : "md:block")}>
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] bg-[length:0.625rem_0.625rem] text-neutral-300 dark:text-muted-foreground opacity-50 h-full w-full" />
                  </div>
                )}

                <div
                  aria-hidden={!isCenter}
                  data-story-card=""
                  data-story-peek={!isSample && !isCenter ? (item.offset < 0 ? "previous" : "next") : undefined}
                  data-story-enter={!isSample && isCenter ? direction : undefined}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          willChange: "transform, opacity",
                          transition: "opacity 350ms ease, transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }
                  }
                  className={cn(
                    "relative flex flex-col justify-between border p-6 2xl:p-8 min-h-[22.5rem] w-full md:w-0 md:flex-1 min-w-0 shrink-0 overflow-hidden",
                    !isSample && "md:min-h-[23.75rem] lg:p-9 xl:min-h-[25rem]",
                    !isSample && isCenter && "max-md:w-[calc(100%-2rem)]",
                    isCenter
                      ? cn("bg-(--color-primary) border-(--color-primary) z-20", "text-primary-foreground")
                      : cn("hidden bg-card dark:bg-neutral-950 border-border dark:border-neutral-800 text-muted-foreground dark:text-neutral-300 z-0", Math.abs(item.offset) === 2 ? "xl:flex" : "md:flex"),
                  )}
                >
                  {/* Overlay for side divs */}
                  {!isCenter && item.offset < 0 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-card/90 via-card/40 to-transparent dark:from-black/90 dark:via-black/40 dark:to-transparent z-10 pointer-events-none transition-opacity duration-200" />
                  )}
                  {!isCenter && item.offset > 0 && (
                    <div className="absolute inset-0 bg-gradient-to-l from-card/90 via-card/40 to-transparent dark:from-black/90 dark:via-black/40 dark:to-transparent z-10 pointer-events-none transition-opacity duration-200" />
                  )}

                  <div
                    className={cn(
                      "   mb-8",
                      !isSample && "",
                      !isCenter && "blur-[1px] opacity-70",
                    )}
                  >
                    “{item.quote}”
                  </div>

                  {item.description && (
                    <p className={cn("mb-8 max-w-sm   ", isCenter ? "text-primary-foreground" : "text-muted-foreground")}>
                      {item.description}
                    </p>
                  )}

                  <div className="flex items-center gap-4 mt-auto">
                    <div
                      className={cn(
                        "relative flex size-12 shrink-0 items-center justify-center overflow-hidden",
                        !isSample && "rounded-full lg:size-16",
                        isCenter
                          ? "border-2 border-black"
                          : "border-2 border-(--color-primary)",
                      )}
                    >
                      <span aria-hidden="true" className="">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                      {item.avatarSprite ? (
                        <span aria-hidden={!isSample || undefined} className="absolute inset-0 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.avatarSprite.src}
                            alt=""
                            width={128 * item.avatarSprite.count}
                            height={128}
                            loading="lazy"
                            decoding="async"
                            className="pointer-events-none absolute top-0 h-full max-w-none"
                            style={{ width: `${item.avatarSprite.count * 100}%`, left: `${-item.avatarSprite.index * 100}%`, maxWidth: 'none', maxHeight: 'none' }}
                          />
                        </span>
                      ) : item.image && !failedImages.includes(item.id) && <Image
                        onError={() => setFailedImages((previous) => previous.includes(item.id) ? previous : [...previous, item.id])}
                        unoptimized
                        src={item.image}
                        alt={isSample ? item.name : ""}
                        width={48}
                        height={48}
                        loading="lazy"
                        sizes={isSample ? "48px" : "(min-width: 1024px) 64px, 48px"}
                        className={cn("absolute inset-0 size-full object-cover", isSample && "object-top")}
                      />}
                    </div>
                    <div className="flex flex-col text-left">
                      <span
                        className={cn(
                          " ",
                          isCenter
                            ? "text-inherit"
                            : "text-foreground dark:text-white",
                        )}
                      >
                        {item.name}
                      </span>
                      <span
                        className={cn(
                          "",
                          isCenter ? "text-primary-foreground" : "text-muted-foreground",
                        )}
                      >
                        {item.role}
                      </span>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {currentIndex + 1} of {testimonials.length}. {testimonials[currentIndex].quote} — {testimonials[currentIndex].name}, {testimonials[currentIndex].role}
      </p>
      {/* Navigation Actions */}
      <div className="mt-6 flex items-center gap-3 bg-transparent">
        <button
          type="button"
          onKeyDown={handleKeyDown}
          onClick={handlePrev}
          className="group p-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lime)] hover:bg-secondary dark:hover:bg-neutral-800 transition-colors"
          aria-label="Previous testimonial"
        >
          <ArrowLeft className="w-6 h-6 text-neutral-400 dark:text-neutral-400 group-hover:text-(--color-primary) transition-colors" />
        </button>
        <button
          type="button"
          onKeyDown={handleKeyDown}
          onClick={handleNext}
          className="group p-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--lime)] hover:bg-secondary dark:hover:bg-neutral-800 transition-colors"
          aria-label="Next testimonial"
        >
          <ArrowRight className="w-6 h-6 text-neutral-400 dark:text-neutral-400 group-hover:text-(--color-primary) transition-colors" />
        </button>
      </div>
    </section>
  );
}

