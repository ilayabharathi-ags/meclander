"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type Milestone = {
  code: string;
  phase: string;
  title: string;
  highlight: string;
  summary: string;
  markers: string[];
  metricValue: string;
  metricLabel: string;
};

const MILESTONES: Milestone[] = [
  {
    code: "01",
    phase: "Institutional Charter",
    title: "Anna University Affiliation &",
    highlight: "AICTE Foundation",
    summary:
      "Established in Chennai on Tambaram Road, Vellarai with TNEA Counselling Code 1203—uniting state university engineering rigor with an intentional builder culture.",
    markers: [
      "TNEA Counselling Code 1203 established",
      "Six undergraduate B.E. & B.Tech. branches chartered",
      "Transparent campus & regulatory governance",
    ],
    metricValue: "1203",
    metricLabel: "Official TNEA State Counselling Code",
  },
  {
    code: "02",
    phase: "Curriculum Transformation",
    title: "200+ Studio Hours from",
    highlight: "Semester One",
    summary:
      "Redesigned the four-year degree arc so undergraduates ship CLI utilities, full-stack products, and evaluated AI workflows long before graduation year.",
    markers: [
      "50+ modern AI & engineering tools integrated",
      "Live code walkthroughs alongside semester exams",
      "Cross-branch Startup++ prototyping cohorts",
    ],
    metricValue: "200+",
    metricLabel: "Guided Hands-On AI & Studio Hours",
  },
  {
    code: "03",
    phase: "Industry & Residency Network",
    title: "Portfolio Outcomes &",
    highlight: "120+ Hiring Partners",
    summary:
      "Built direct practitioner clinics, capstone defense juries, and pre-final year internship tracks connecting graduates with global product & tech firms.",
    markers: [
      "64+ industry-aligned project briefs completed",
      "Pre-final year internships & placement mentorship",
      "92% graduate placement readiness milestone",
    ],
    metricValue: "120+",
    metricLabel: "Hiring & Internship Organization Partners",
  },
  {
    code: "04",
    phase: "2026 National Recognition",
    title: "Award-Winning Campus",
    highlight: "Momentum in 2026",
    summary:
      "Honored in 2026 across Times Education Icons, The Times of India, and Imarticus Learning for sustainable infrastructure and engineering excellence.",
    markers: [
      "The Times of India · Emerging Engineering College Award 2026",
      "Times Education Icons · Infrastructure & Sustainable Campus 2026",
      "Imarticus Learning · Award of Excellence (8 August 2026)",
    ],
    metricValue: "03",
    metricLabel: "Major Institutional Honors in 2026",
  },
];

/**
 * Section 04 · History & Milestones: scroll-driven sticky timeline inspired by MEC's 4-Year Curriculum showcase.
 */
export default function AboutMilestones() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const dist = el.offsetHeight - window.innerHeight;
      if (dist <= 0) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const p = Math.min(1, Math.max(0, (window.scrollY - top) / dist));
      setProgress(p);
      const next = Math.min(MILESTONES.length - 1, Math.floor(p * MILESTONES.length));
      setActiveIndex(next);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const jumpTo = (index: number) => {
    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024 || reducedMotion) {
      setActiveIndex(index);
      return;
    }
    const dist = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const ratio = (index + 0.15) / MILESTONES.length;
    window.scrollTo({ top: top + dist * ratio, behavior: "smooth" });
    setActiveIndex(index);
  };

  const current = MILESTONES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="history-milestones"
      aria-labelledby="milestones-heading"
      className="ab-milestones-runway relative border-t border-[var(--mec-border)] bg-[#080a07] text-[var(--mec-text)] lg:h-[270svh]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-center px-[var(--mec-page-gutter)] py-20 lg:sticky lg:top-0 lg:h-[100svh] lg:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6 border-b border-[var(--mec-border)] pb-6">
          <div>
            <p className="home-section-label mb-3 text-[var(--mec-accent)]">
              04 · History &amp; Milestones
            </p>
            <h2 id="milestones-heading" className="text-balance text-white">
              From charter to <span className="text-[var(--lime)]">national recognition.</span>
            </h2>
          </div>

          <div className="hidden items-center gap-3 lg:flex" aria-hidden="true">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa393] tabular-nums">
              Milestone {current.code} / 0{MILESTONES.length}
            </span>
            <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[#1b2218]">
              <div
                className="h-full origin-left bg-[var(--lime)] transition-transform duration-150"
                style={{ transform: `scaleX(${Math.max(0.12, progress)})` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-14">
          {/* Interactive Milestone Selector List */}
          <ol className="flex flex-col gap-2.5" aria-label="Institutional milestones">
            {MILESTONES.map((m, idx) => {
              const active = idx === activeIndex;
              return (
                <li key={m.code}>
                  <button
                    type="button"
                    onClick={() => jumpTo(idx)}
                    aria-current={active ? "step" : undefined}
                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)] ${
                      active
                        ? "border-[var(--lime)] bg-[#131910] text-white"
                        : "border-[var(--mec-border)] bg-[#0c0f0a] text-[var(--mec-secondary-text)] hover:border-[#4b5642] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          active ? "text-[var(--lime)]" : "text-[#7a8374]"
                        }`}
                      >
                        {m.code}
                      </span>
                      <div>
                        <span className="block text-sm font-semibold text-inherit">
                          {m.phase}
                        </span>
                        <span className="block text-xs text-[#9ea797]">{m.metricLabel}</span>
                      </div>
                    </div>
                    <span
                      className={`text-sm font-semibold tabular-nums ${
                        active ? "text-[var(--lime)]" : "text-[#8e9788]"
                      }`}
                    >
                      {m.metricValue}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Animated Active Milestone Stage */}
          <div className="relative flex min-h-[340px] flex-col justify-between rounded-3xl border border-[#2d3627] bg-[#0e120c] p-7 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.code}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="rounded-full border border-[rgb(198_255_53/30%)] bg-[#161c12] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--lime)]">
                      Milestone {current.code} · {current.phase}
                    </span>
                    <span className="text-3xl font-semibold text-[var(--lime)] tabular-nums md:text-4xl">
                      {current.metricValue}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white text-balance md:text-4xl">
                    {current.title}{" "}
                    <span className="text-[var(--lime)]">{current.highlight}</span>
                  </h3>

                  <p className="mt-4 max-w-[58ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                    {current.summary}
                  </p>
                </div>

                <ul className="grid grid-cols-1 gap-3 border-t border-[var(--mec-border)] pt-6 sm:grid-cols-3">
                  {current.markers.map((marker) => (
                    <li
                      key={marker}
                      className="flex items-start gap-2.5 text-sm leading-snug text-[#d8dfd2]"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[var(--lime)]"
                        aria-hidden="true"
                      />
                      <span>{marker}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
