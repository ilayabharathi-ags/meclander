"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./hero-quote-testimonial.css";

type QuoteEntry = {
  id: string;
  quote: string;
  role: string;
  name: string;
  avatar: string;
};

const SAMPLE_QUOTES: QuoteEntry[] = [
  {
    id: "sarah-chen",
    quote: "This changed everything for me.",
    role: "Designer at Figma",
    name: "Sarah Chen",
    avatar:
      "https://cdn.21st.dev/assets/mirror/da/da434276d51c85ff15ac27eabca303c18b8044390be5aad668d18d5fb43cc373.png",
  },
  {
    id: "marcus-webb",
    quote: "Simplicity is the ultimate sophistication.",
    role: "Creative Lead at Vercel",
    name: "Marcus Webb",
    avatar:
      "https://cdn.21st.dev/assets/mirror/db/dbe8ba771425288545e355ee4da179d1c7564860aa6f61e02c3c617695487c11.png",
  },
  {
    id: "elena-frost",
    quote: "Pure craftsmanship in every single detail.",
    role: "Head of Product at Stripe",
    name: "Elena Frost",
    avatar:
      "https://cdn.21st.dev/assets/mirror/93/93c76c47af7fc3821e1f5d22b087263d5db480b664f5b24a27cbf6ddc0c2c11d.jpg",
  },
];

function QuoteMark({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 20"
      fill="currentColor"
      className={className}
    >
      <path d="M2 11C2 6.2 4.6 2.8 8.6 1.5L9.5 3.6C7.1 4.5 5.8 6.4 5.6 9H8.2C9.1 9 9.8 9.7 9.8 10.6V16.4C9.8 17.3 9.1 18 8.2 18H3.6C2.7 18 2 17.3 2 16.4V11Zm11 0C13 6.2 15.6 2.8 19.6 1.5L20.5 3.6C18.1 4.5 16.8 6.4 16.6 9H19.2C20.1 9 20.8 9.7 20.8 10.6V16.4C20.8 17.3 20.1 18 19.2 18H14.6C13.7 18 13 17.3 13 16.4V11Z" />
    </svg>
  );
}

/**
 * Interactive single-quote showcase with expandable author pills placed right below the homepage hero.
 */
export default function HeroQuoteTestimonial() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedAvatars, setFailedAvatars] = useState<string[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const active = SAMPLE_QUOTES[activeIndex];

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % SAMPLE_QUOTES.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SAMPLE_QUOTES.length) % SAMPLE_QUOTES.length;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    setActiveIndex(nextIndex);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="hero-quote"
      className="hero-quote-section"
      aria-labelledby="hero-quote-heading"
    >
      <h2 id="hero-quote-heading" className="sr-only">
        Featured voices
      </h2>

      <figure className="hero-quote-figure" data-sample="true">
        <div className="hero-quote-stage" aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] } }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -4, transition: { duration: 0.11, ease: "easeOut" } }}
              className="w-full"
            >
              <blockquote className="hero-quote-blockquote">
                <QuoteMark className="hero-quote-mark hero-quote-mark--open" />
                <p className="hero-quote-text type-h2">{active.quote}</p>
                <QuoteMark className="hero-quote-mark hero-quote-mark--close rotate-180" />
              </blockquote>
              <p className="hero-quote-role type-eyebrow">{active.role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <fieldset className="hero-quote-avatars">
          <legend className="sr-only">Select featured quote</legend>
          {SAMPLE_QUOTES.map((item, index) => {
            const isActive = index === activeIndex;
            const initials = item.name
              .split(" ")
              .map((part) => part[0])
              .join("");
            const hasFailed = failedAvatars.includes(item.id);

            return (
              <motion.button
                key={item.id}
                ref={(element) => {
                  buttonRefs.current[index] = element;
                }}
                type="button"
                layout={!reducedMotion}
                transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                aria-pressed={isActive}
                aria-label={`${item.name}, ${item.role}`}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleButtonKeyDown(event, index)}
                className={`hero-quote-button ${isActive ? "hero-quote-button--active" : ""}`}
              >
                <span className="hero-quote-avatar-ring">
                  <span aria-hidden="true">{initials}</span>
                  {!hasFailed && (
                    <Image
                      unoptimized
                      loading="eager"
                      src={item.avatar}
                      alt=""
                      width={34}
                      height={34}
                      onError={() =>
                        setFailedAvatars((prev) =>
                          prev.includes(item.id) ? prev : [...prev, item.id],
                        )
                      }
                      className="hero-quote-avatar-img"
                    />
                  )}
                </span>
                {isActive && <span className="hero-quote-pill-name">{item.name}</span>}
              </motion.button>
            );
          })}
        </fieldset>

        <figcaption className="hero-quote-caption">
          Sample testimonials — replace before launch
        </figcaption>
      </figure>
    </section>
  );
}
