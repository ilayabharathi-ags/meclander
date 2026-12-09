"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote, Sparkles } from "lucide-react";
import VideoPlayer from "@/components/ui/video-player";
import { clubs } from "@/components/campus-life/content";
import { campusStudentQuotes } from "@/components/campus-life/campus-student-quotes";
import { sitePath } from "@/lib/site-path";

/**
 * Section 08 · Campus Life: campus walkthrough film, interactive clubs selector, and student voices.
 */
export default function AboutCampusLife() {
  const [activeClub, setActiveClub] = useState(clubs[0].name);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const reducedMotion = useReducedMotion();

  const currentClub = clubs.find((c) => c.name === activeClub) ?? clubs[0];
  const activeQuote = campusStudentQuotes[quoteIdx];

  return (
    <section
      id="campus-life"
      aria-labelledby="campus-life-heading"
      className="border-t border-[var(--mec-border)] bg-black px-[var(--mec-page-gutter)] py-20 text-[var(--mec-text)] md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <p className="home-section-label mb-4 text-[var(--mec-accent)]">
              08 · Campus Life
            </p>
            <h2 id="campus-life-heading" className="text-balance text-white">
              Community, clubs &amp; life{" "}
              <span className="text-[var(--lime)]">beyond the code.</span>
            </h2>
          </div>
          <p className="max-w-[52ch] text-left text-[var(--mec-secondary-text)] text-pretty">
            From Open Source builders and Startup++ cohorts to Pongal festivities, Mad Rascals, staff-vs-student football, and hostel friendships that feel like family.
          </p>
        </header>

        {/* Campus Film + Student Voices Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:items-stretch">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[var(--mec-border)] bg-[#0b0e09] p-5 md:p-6">
            <VideoPlayer
              src="https://www.madrascollege.ac.in/bucket/popup-videos/campus-tour.mp4"
              poster={sitePath("/hero-poster.webp")}
              title="Madras Engineering College campus life walkthrough"
              className="!inline-size-full !w-full !aspect-video"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <span className="text-sm text-[var(--mec-secondary-text)]">
                Campus tour film · Tambaram Road studios &amp; student commons
              </span>
              <Link
                href="/campus-life"
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--lime)] underline-offset-4 hover:underline"
              >
                Full Campus Life
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Interactive Student Voices Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#2d3627] bg-[#0e120c] p-7 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lime)]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Student Voices
              </span>
              <fieldset className="flex items-center gap-1.5 border-0 p-0">
                <legend className="sr-only">Select student quote</legend>
                {campusStudentQuotes.map((q, idx) => (
                  <button
                    key={q.name}
                    type="button"
                    aria-label={`Read quote from ${q.name}`}
                    aria-pressed={idx === quoteIdx}
                    onClick={() => setQuoteIdx(idx)}
                    className={`h-2 rounded-full transition-[width,background-color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)] ${
                      idx === quoteIdx ? "w-8 bg-[var(--lime)]" : "w-3 bg-[#364030] hover:bg-[#526049]"
                    }`}
                  />
                ))}
              </fieldset>
            </div>

            <AnimatePresence mode="wait">
              <motion.figure
                key={activeQuote.name}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="my-8"
              >
                <Quote className="mb-4 size-7 text-[var(--lime)]" aria-hidden="true" />
                <blockquote>
                  <p className="text-2xl font-semibold leading-snug text-white md:text-3xl">
                    “{activeQuote.quote}”
                  </p>
                </blockquote>
                <figcaption className="mt-6 border-t border-[var(--mec-border)] pt-5">
                  <div className="text-base font-semibold text-white">{activeQuote.name}</div>
                  <div className="text-sm text-[var(--mec-secondary-text)]">
                    {activeQuote.course}
                  </div>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact-us?interest=Campus+Life"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold !text-[#10120d] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
              >
                Plan a campus visit
                <ArrowUpRight className="size-4 !text-[#10120d]" aria-hidden="true" />
              </Link>
              <Link
                href="/startup"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--mec-border)] bg-[#141a10] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
              >
                Explore Startup++
              </Link>
            </div>
          </div>
        </div>

        {/* Interactive Campus Clubs & Circles Bar */}
        <div className="mt-10 rounded-3xl border border-[var(--mec-border)] bg-[#0b0e09] p-6 md:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--lime)]">
                Student Clubs &amp; Circles
              </p>
              <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="MEC Campus Clubs">
                {clubs.map((club) => {
                  const selected = club.name === currentClub.name;
                  return (
                    <button
                      key={club.name}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveClub(club.name)}
                      className="relative min-h-10 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)]"
                    >
                      {selected ? (
                        <motion.span
                          layoutId={reducedMotion ? undefined : "campus-club-pill"}
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-[var(--lime)]"
                          aria-hidden="true"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 rounded-full border border-[#2a3125] bg-[#11160e]"
                        />
                      )}
                      <span className={`relative z-10 ${selected ? "text-[#10120d]" : "text-[#c5cec0] hover:text-white"}`}>
                        {club.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentClub.name}
                initial={reducedMotion ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl border-t border-[var(--mec-border)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
              >
                <p className="text-lg font-semibold text-white">
                  {currentClub.name} — <span className="text-[var(--lime)]">{currentClub.note}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--mec-secondary-text)]">
                  {currentClub.detail}
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#98a192]">
                  {currentClub.topics}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
