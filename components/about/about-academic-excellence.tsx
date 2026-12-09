"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Layers3, X } from "lucide-react";
import { programs } from "@/lib/programs";

const COMPARISON_ROWS = [
  { label: "Focus", classroom: "Passive theory memorization", mec: "Build working ideas from semester one" },
  { label: "AI Fluency", classroom: "Late optional seminars", mec: "200+ studio hours with 50+ AI & dev tools" },
  { label: "Mentorship", classroom: "Standard syllabus lectures", mec: "Faculty + Oracle, Freshworks & startup leads" },
  { label: "Assessment", classroom: "Written exams alone", mec: "Live code reviews, capstones & public demos" },
  { label: "Readiness", classroom: "Final-year scramble", mec: "120+ hiring partners & pre-final internships" },
];

/**
 * Section 06 · Academic Excellence: interactive 6-degree curriculum explorer + Theory vs Practice toggle.
 */
export default function AboutAcademicExcellence() {
  const [view, setView] = useState<"degrees" | "pedagogy">("degrees");
  const [selectedSlug, setSelectedSlug] = useState(programs[0].slug);
  const reducedMotion = useReducedMotion();

  const currentProgram = programs.find((p) => p.slug === selectedSlug) ?? programs[0];

  return (
    <section
      id="academic-excellence"
      aria-labelledby="academic-heading"
      className="border-t border-[var(--mec-border)] bg-[#070906] px-[var(--mec-page-gutter)] py-20 text-[var(--mec-text)] md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="home-section-label mb-4 text-[var(--mec-accent)]">
              06 · Academic Excellence
            </p>
            <h2 id="academic-heading" className="text-balance text-white">
              Six specialized degrees built for{" "}
              <span className="text-[var(--lime)]">production craft.</span>
            </h2>
          </div>

          {/* Interactive Mode Switcher with layoutId */}
          <fieldset className="inline-flex rounded-full border border-[var(--mec-border)] bg-[#0e120c] p-1">
            <legend className="sr-only">Academic excellence view mode</legend>
            {[
              { id: "degrees" as const, label: "06 Degree Tracks" },
              { id: "pedagogy" as const, label: "Theory vs. At MEC" },
            ].map((mode) => {
              const active = view === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setView(mode.id)}
                  className="relative min-h-10 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)]"
                >
                  {active ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "academic-view-pill"}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--lime)]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className={`relative z-10 ${active ? "text-[#10120d]" : "text-[#b8c1b1] hover:text-white"}`}>
                    {mode.label}
                  </span>
                </button>
              );
            })}
          </fieldset>
        </header>

        <AnimatePresence mode="wait">
          {view === "degrees" ? (
            <motion.div
              key="degrees-view"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-12"
            >
              {/* Program Selector Rail */}
              <div className="flex flex-col gap-2.5" role="tablist" aria-label="Engineering degree tracks">
                {programs.map((program, idx) => {
                  const active = program.slug === currentProgram.slug;
                  return (
                    <button
                      key={program.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedSlug(program.slug)}
                      className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)] ${
                        active
                          ? "border-[var(--lime)] bg-[#131910] text-white"
                          : "border-[var(--mec-border)] bg-[#0b0e09] text-[var(--mec-secondary-text)] hover:border-[#4b5642] hover:text-white"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--lime)] tabular-nums">
                          0{idx + 1} · {program.degree}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-inherit md:text-lg">
                          {program.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className={`size-4 shrink-0 ${active ? "text-[var(--lime)]" : "text-[#7a8374]"}`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              {/* Active Program Details */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#2d3627] bg-[#0c100a] p-7 md:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProgram.slug}
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[rgb(198_255_53/30%)] bg-[#141a10] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--lime)]">
                        <Layers3 className="size-3.5" aria-hidden="true" />
                        {currentProgram.label}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9aa393]">
                        4-Year Progressive Track
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold text-white md:text-3xl">
                        {currentProgram.title}
                      </h3>
                      <p className="mt-3 max-w-[58ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                        {currentProgram.intro}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 border-y border-[var(--mec-border)] py-6 sm:grid-cols-2">
                      {currentProgram.curriculum.map((year, yIdx) => (
                        <div
                          key={year.title}
                          className="rounded-xl border border-[#232a1e] bg-[#10150d] p-4"
                        >
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--lime)] tabular-nums">
                            Year 0{yIdx + 1}
                          </p>
                          <h4 className="mt-1 text-sm font-semibold text-white">{year.title}</h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-[var(--mec-secondary-text)]">
                            {year.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {currentProgram.careers.map((career) => (
                          <span
                            key={career}
                            className="rounded-md border border-[#2a3125] bg-[#121710] px-2.5 py-1 text-xs text-[#d6ded0]"
                          >
                            {career}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/programs/${currentProgram.slug}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold !text-[#10120d] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
                      >
                        Explore full syllabus
                        <ArrowUpRight className="size-4 !text-[#10120d]" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="pedagogy-view"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-3xl border border-[var(--mec-border)] bg-[#0c100a]"
            >
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Comparison between conventional engineering study and the MEC studio model
                </caption>
                <thead>
                  <tr className="border-b border-[var(--mec-border)] bg-[#11160e]">
                    <th scope="col" className="p-5 text-xs font-semibold uppercase tracking-wider text-[#9aa393]">
                      Dimension
                    </th>
                    <th scope="col" className="p-5 text-xs font-semibold uppercase tracking-wider text-[#cbd2c4]">
                      Conventional Classroom
                    </th>
                    <th scope="col" className="p-5 text-xs font-semibold uppercase tracking-wider text-[var(--lime)]">
                      At MEC (Studio Model)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.label} className="border-b border-[var(--mec-border)] last:border-b-0">
                      <th scope="row" className="p-5 text-sm font-semibold text-white">
                        {row.label}
                      </th>
                      <td className="p-5 text-sm text-[var(--mec-secondary-text)]">
                        <span className="inline-flex items-center gap-2.5">
                          <X className="size-4 shrink-0 text-[#ff938b]" aria-hidden="true" />
                          <span>{row.classroom}</span>
                        </span>
                      </td>
                      <td className="p-5 text-sm font-medium text-white">
                        <span className="inline-flex items-center gap-2.5">
                          <Check className="size-4 shrink-0 text-[var(--lime)]" aria-hidden="true" />
                          <span>{row.mec}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
