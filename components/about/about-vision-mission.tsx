"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Compass, Sparkles } from "lucide-react";

const PILLARS = [
  {
    code: "01",
    kind: "Our Mission",
    icon: Compass,
    statement: (
      <>
        Connect what students <span className="text-[var(--lime)]">know</span> with what they can{" "}
        <span className="text-[var(--lime)]">do.</span>
      </>
    ),
    detail:
      "Through practical studio sprints, computer science fundamentals, and product thinking from day one, we develop the technical discipline, confidence, and judgment needed to turn ideas into working software.",
    outcomes: ["Studio sprints every semester", "AI-first tool mastery", "Code-reviewed portfolios"],
  },
  {
    code: "02",
    kind: "Our Vision",
    icon: Sparkles,
    statement: (
      <>
        Curious engineers. Confident creators.{" "}
        <span className="text-[var(--lime)]">Responsible changemakers.</span>
      </>
    ),
    detail:
      "A technical campus community that leads with integrity and applies engineering thoughtfully — inside product teams, research labs, founders’ tables, and society.",
    outcomes: ["Integrity & security first", "Built for real-world ambiguity", "Career & venture ready"],
  },
];

/**
 * Section 02 · Vision & Mission: scroll-tracked asymmetric editorial manifesto stage.
 */
export default function AboutVisionMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <section
      ref={sectionRef}
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="relative border-t border-[var(--mec-border)] bg-[#060805] px-[var(--mec-page-gutter)] py-20 text-[var(--mec-text)] md:py-28"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-20">
        {/* Sticky Editorial Rail */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="home-section-label mb-4 text-[var(--mec-accent)]">
            02 · Vision &amp; Mission
          </p>
          <h2 id="vision-mission-heading" className="text-balance text-white">
            A belief worth <span className="text-[var(--lime)]">building on.</span>
          </h2>
          <p className="mt-5 max-w-[44ch] text-left text-[var(--mec-secondary-text)] text-pretty">
            Every lab, curriculum sprint, mentor review, and student club at MEC exists to bridge academic rigor with real engineering craft.
          </p>

          <div className="mt-8 hidden items-center gap-4 lg:flex" aria-hidden="true">
            <div className="relative h-24 w-1 overflow-hidden rounded-full bg-[#1e241b]">
              <motion.div
                className="h-full w-full origin-top rounded-full bg-[var(--lime)]"
                style={{ scaleY: reducedMotion ? 1 : scaleY }}
              />
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#90998a]">
              Purpose that compounds across 8 semesters
            </span>
          </div>
        </div>

        {/* Dual Kinetic Manifesto Panels */}
        <div className="space-y-8">
          {PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.code}
                initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: reducedMotion ? 0 : idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl border border-[var(--mec-border)] bg-[#0c100a] p-8 transition-colors duration-150 hover:border-[rgb(198_255_53/45%)] md:p-10"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-10 items-center justify-center rounded-xl border border-[rgb(198_255_53/30%)] bg-[#141a10] text-[var(--lime)]"
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--lime)]">
                      {item.kind}
                    </h3>
                  </div>
                  <span className="text-sm font-semibold text-[#6e7767] tabular-nums">
                    /{item.code}
                  </span>
                </div>

                <p className="text-2xl font-semibold leading-snug tracking-tight text-white text-balance md:text-4xl md:leading-[1.18]">
                  {item.statement}
                </p>

                <p className="mt-5 max-w-[58ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                  {item.detail}
                </p>

                <ul className="mt-7 flex flex-wrap gap-2.5 border-t border-[var(--mec-border)] pt-6">
                  {item.outcomes.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#2a3125] bg-[#121710] px-3.5 py-1.5 text-xs font-medium text-[#d5ddd0]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
