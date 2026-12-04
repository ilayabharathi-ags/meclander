"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type TestimonialEntry = { id: string; name: string; role: string; quote: string; description?: string; image?: string };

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

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const reducedMotion = useReducedMotion();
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
      className={cn("w-full bg-white flex flex-col items-center justify-center overflow-hidden", isSample ? "py-20" : "py-20 lg:py-28")}
      style={{ "--color-primary": isSample ? "#003AF9" : "var(--home-highlight, #d8ff80)" } as React.CSSProperties}
    >
      <div className="text-center mb-12 space-y-2">
        {isSample && <p className="mb-4 text-xs uppercase tracking-[0.2em] text-neutral-500">Sample testimonials</p>}
        <h2 id={isSample ? "testimonial-heading" : "student-testimonials-heading"} className={cn("text-4xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white", !isSample && "lg:text-6xl xl:text-7xl")}>
          {isSample ? <>Trusted By The<br />Best People</> : <>What our<br />students say</>}
        </h2>
      </div>

      <div className={cn("relative w-full px-4 md:px-8 flex items-stretch justify-center", isSample ? "max-w-[1800px]" : "max-w-[1440px]")}>
        <div className={cn("flex flex-row items-stretch justify-center w-full", !isSample && "md:gap-3")}>
          {visibleItems.map((item, index) => {
            const isCenter = item.offset === 0;

            return (
              <React.Fragment key={item.id}>
                {/* Outer cards join the row on wide screens. */}
                {isSample && index > 0 && (
                  <div className={cn("hidden w-3 relative shrink-0", visibleItems.length === 5 && (index === 1 || index === 4) ? "xl:block" : "md:block")}>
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
                    !isSample && "md:min-h-[380px] lg:p-9 xl:min-h-[400px]",
                    isCenter
                      ? cn("bg-(--color-primary) border-(--color-primary) z-20", isSample ? "text-white" : "text-[#172014]")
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
                      !isSample && "lg:text-3xl",
                      !isCenter && "blur-[1px] opacity-70",
                    )}
                  >
                    “{item.quote}”
                  </div>

                  {item.description && (
                    <p className={cn("mb-8 max-w-sm text-base leading-relaxed lg:text-lg", isCenter ? (isSample ? "text-blue-100" : "text-[#38462f]") : "text-neutral-600")}>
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
                      <span aria-hidden="true" className="text-sm font-semibold">{item.name.split(" ").map((part) => part[0]).join("")}</span>
                      {item.image && !failedImages.includes(item.id) && <Image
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
                          "font-bold text-lg",
                          isCenter
                            ? "text-inherit"
                            : "text-neutral-900 dark:text-white",
                        )}
                      >
                        {item.name}
                      </span>
                      <span
                        className={cn(
                          "text-sm",
                          isCenter ? (isSample ? "text-blue-100" : "text-[#38462f]") : "text-neutral-500",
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

