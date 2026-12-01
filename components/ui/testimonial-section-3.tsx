"use client";

import React, { useState, useCallback, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const testimonials = [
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

export default function Testimonial3() {
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(1);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  }, []);

  const reducedMotion = useReducedMotion();
  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); handlePrev(); }
    if (event.key === "ArrowRight") { event.preventDefault(); handleNext(); }
  };

  const visibleItems = useMemo(() => {
    const total = testimonials.length;
    return [-2, -1, 0, 1, 2].map((offset) => ({
      ...testimonials[(currentIndex + offset + total) % total],
      offset,
    }));
  }, [currentIndex]);

  return (
    <section
      id="about-testimonials"
      aria-labelledby="testimonial-heading"
      className="w-full py-20 bg-white flex flex-col items-center justify-center overflow-hidden"
      style={{ "--color-primary": "#003AF9" } as React.CSSProperties}
    >
      <div className="text-center mb-12 space-y-2">
        <p className="mb-4 text-xs uppercase tracking-[0.2em] text-neutral-500">Sample testimonials</p>
        <h2 id="testimonial-heading" className="text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Trusted By The
          <br />
          Best People
        </h2>
      </div>

      <div className="relative w-full max-w-[1800px] px-4 md:px-8 flex items-stretch justify-center">
        <div className="flex flex-row items-stretch justify-center w-full">
          {visibleItems.map((item, index) => {
            const isCenter = item.offset === 0;

            return (
              <React.Fragment key={item.id}>
                {/* Outer cards join the row on wide screens. */}
                {index > 0 && (
                  <div className={cn("hidden w-3 relative shrink-0", index === 1 || index === 4 ? "xl:block" : "md:block")}>
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(315deg,currentColor_0,currentColor_1px,transparent_0,transparent_50%)] bg-[length:10px_10px] text-neutral-300 dark:text-neutral-700 opacity-50 h-full w-full" />
                  </div>
                )}

                <motion.div
                  layout={!reducedMotion}
                  aria-hidden={!isCenter}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: reducedMotion ? 0 : 0.5, type: "spring" }}
                  style={{ willChange: "transform, opacity" }}
                  className={cn(
                    "relative flex flex-col justify-between border p-6 2xl:p-8 min-h-[360px] w-full md:w-0 md:flex-1 min-w-0 shrink-0 rounded-none overflow-hidden",
                    isCenter
                      ? "bg-(--color-primary) border-(--color-primary) text-white z-20"
                      : cn("hidden bg-white dark:bg-neutral-950 border-neutral-300 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 z-0", Math.abs(item.offset) === 2 ? "xl:flex" : "md:flex"),
                  )}
                >
                  {/* Overlay for side divs */}
                  {!isCenter && item.offset < 0 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/40 to-transparent dark:from-black/90 dark:via-black/40 dark:to-transparent z-10 pointer-events-none transition-all duration-300" />
                  )}
                  {!isCenter && item.offset > 0 && (
                    <div className="absolute inset-0 bg-gradient-to-l from-white/90 via-white/40 to-transparent dark:from-black/90 dark:via-black/40 dark:to-transparent z-10 pointer-events-none transition-all duration-300" />
                  )}

                  <div
                    className={cn(
                      "text-xl 2xl:text-2xl font-medium mb-8",
                      !isCenter && "blur-[1px] opacity-70",
                    )}
                  >
                    “{item.quote}”
                  </div>

                  <div className="flex items-center gap-4 mt-auto">
                    <div
                      className={cn(
                        "relative flex w-12 h-12 shrink-0 items-center justify-center overflow-hidden",
                        isCenter
                          ? "border-2 border-black"
                          : "border-2 border-(--color-primary)",
                      )}
                    >
                      <span aria-hidden="true" className="text-sm font-semibold">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                      {!failedImages.includes(item.id) && <Image
                        onError={() => setFailedImages((previous) => previous.includes(item.id) ? previous : [...previous, item.id])}
                        unoptimized
                        src={item.image}
                        alt={item.name}
                        width={48}
                        height={48}
                        loading="lazy"
                        sizes="48px"
                        className="absolute inset-0 size-full object-cover object-top"
                      />}
                    </div>
                    <div className="flex flex-col text-left">
                      <span
                        className={cn(
                          "font-bold text-lg",
                          isCenter
                            ? "text-white"
                            : "text-neutral-900 dark:text-white",
                        )}
                      >
                        {item.name}
                      </span>
                      <span
                        className={cn(
                          "text-sm",
                          isCenter ? "text-blue-100" : "text-neutral-500",
                        )}
                      >
                        {item.role}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {currentIndex + 1} of {testimonials.length}. {testimonials[currentIndex].quote} — {testimonials[currentIndex].name}, {testimonials[currentIndex].role}
      </p>
      {/* Navigation Actions */}
      <div className="flex items-center gap-6 mt-12 bg-transparent">
        <button
          type="button"
          onKeyDown={handleKeyDown}
          onClick={handlePrev}
          className="group p-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Previous testimonial"
        >
          <ArrowLeft className="w-6 h-6 text-neutral-400 dark:text-neutral-400 group-hover:text-(--color-primary) transition-colors" />
        </button>
        <button
          type="button"
          onKeyDown={handleKeyDown}
          onClick={handleNext}
          className="group p-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          aria-label="Next testimonial"
        >
          <ArrowRight className="w-6 h-6 text-neutral-400 dark:text-neutral-400 group-hover:text-(--color-primary) transition-colors" />
        </button>
      </div>
    </section>
  );
}

