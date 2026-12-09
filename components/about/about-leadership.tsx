"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, Compass, ShieldCheck, Users } from "lucide-react";

type GroupKey = "all" | "governance" | "industry";

type Leader = {
  id: string;
  name: string;
  initials: string;
  role: string;
  badge: string;
  category: Exclude<GroupKey, "all">;
  summary: string;
  tags: string[];
};

const LEADERS: Leader[] = [
  {
    id: "academic-council",
    name: "Academic Governance & Faculty Board",
    initials: "AG",
    role: "Anna University Curriculum & AICTE Compliance",
    badge: "Institutional Governance",
    category: "governance",
    summary:
      "Oversees statutory academic rigor across all six undergraduate B.E. & B.Tech. streams, examination integrity, and credit-aligned laboratory progressions.",
    tags: ["TNEA Code 1203", "Anna University", "AICTE"],
  },
  {
    id: "career-placement-cell",
    name: "Career Development & Placement Directorate",
    initials: "CD",
    role: "Employer Relations, Internships & Panel Readiness",
    badge: "Outcomes Management",
    category: "governance",
    summary:
      "Connects students directly with 120+ hiring partners, structured engineering interviews, portfolio reviews, and paid pre-final year internships.",
    tags: ["120+ Hiring Partners", "92% Readiness"],
  },
  {
    id: "ilaya-bharathi",
    name: "Ilaya Bharathi",
    initials: "IB",
    role: "Senior Principal Consultant · Ex-Oracle",
    badge: "Brain Hack Studio Lead",
    category: "industry",
    summary:
      "Guides student squads in AI-powered concept framing, architectural trade-offs, and validating engineering problems early.",
    tags: ["Problem Framing", "AI Systems", "Oracle Alumni"],
  },
  {
    id: "sivagaminathan",
    name: "Sivagaminathan",
    initials: "SG",
    role: "Vice President · Ex-Wells Fargo",
    badge: "BuildOps Blueprint Lead",
    category: "industry",
    summary:
      "Shapes operational execution habits—translating strategy into coordinated sprints, clear ownership, and measurable release milestones.",
    tags: ["Execution Systems", "Sprint Discipline"],
  },
  {
    id: "ankit",
    name: "Ankit",
    initials: "AK",
    role: "Head Of Technologies · Voiro",
    badge: "UI/UX Engineering Lead",
    category: "industry",
    summary:
      "Mentors undergraduates in human-centered interface craft, usability clarity, and full-stack product polish.",
    tags: ["Product Design", "Frontend Systems"],
  },
  {
    id: "sujan-saitaj",
    name: "Sujan Saitaj",
    initials: "SS",
    role: "Founder · Welocalhost",
    badge: "Code to Scale AI Lead",
    category: "industry",
    summary:
      "Coaches scalable cloud architecture and AI-assisted development workflows so student teams deploy resilient builds quickly.",
    tags: ["Cloud Native", "AI Tooling", "Founder"],
  },
  {
    id: "sachin",
    name: "Sachin",
    initials: "SC",
    role: "Lead Software Engineer DevOps · Freshworks",
    badge: "Zero-Bug System Lead",
    category: "industry",
    summary:
      "Instills automated quality gates, observability, and edge-case testing across campus builds before production release.",
    tags: ["DevOps", "Automated QA", "Reliability"],
  },
  {
    id: "satyavathi-divadari",
    name: "Satyavathi Divadari",
    initials: "SD",
    role: "Founder · Cybe Global",
    badge: "Cyber-Defence Lead",
    category: "industry",
    summary:
      "Trains students in defensive systems thinking, API security hardening, and resilience engineering against modern cyber threats.",
    tags: ["Cyber Security", "Threat Modeling"],
  },
];

const TABS: { id: GroupKey; label: string }[] = [
  { id: "all", label: "All Council & Mentors (08)" },
  { id: "governance", label: "Institutional Governance (02)" },
  { id: "industry", label: "Industry Advisory & Studio Leads (06)" },
];

/**
 * Section 03 · Leadership & Management: academic governance & senior practitioner directory with animated layoutId tabs.
 */
export default function AboutLeadership() {
  const [group, setGroup] = useState<GroupKey>("all");
  const reducedMotion = useReducedMotion();

  const items = group === "all" ? LEADERS : LEADERS.filter((l) => l.category === group);

  return (
    <section
      id="leadership-management"
      aria-labelledby="leadership-heading"
      className="border-t border-[var(--mec-border)] bg-black px-[var(--mec-page-gutter)] py-20 text-[var(--mec-text)] md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end">
          <div>
            <p className="home-section-label mb-4 text-[var(--mec-accent)]">
              03 · Leadership &amp; Management
            </p>
            <h2 id="leadership-heading" className="text-balance text-white">
              Institutional stewardship backed by{" "}
              <span className="text-[var(--lime)]">industry leadership.</span>
            </h2>
          </div>

          <div className="space-y-4">
            <p className="max-w-[54ch] text-left text-[var(--mec-secondary-text)] text-pretty">
              MEC pairs statutory academic governance under Anna University and AICTE with direct mentorship from principal engineers, technology VPs, and founders.
            </p>
            <div className="flex flex-wrap gap-5 text-sm text-[#cbd2c4]">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-[var(--lime)]" aria-hidden="true" />
                Statutory Academic Council
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="size-4 text-[var(--lime)]" aria-hidden="true" />
                Practitioner Studio Clinics
              </span>
              <span className="inline-flex items-center gap-2">
                <Building2 className="size-4 text-[var(--lime)]" aria-hidden="true" />
                Industry Placement Board
              </span>
            </div>
          </div>
        </header>

        {/* Smooth layoutId Tab Switcher */}
        <fieldset className="mb-10 flex flex-wrap items-center gap-2.5 border-0 p-0">
          <legend className="sr-only">Filter leadership and advisory members</legend>
          {TABS.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setGroup(tab.id)}
                className="relative min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
              >
                {active ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "leadership-tab-pill"}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--lime)]"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border border-[var(--mec-border)] bg-[#0c100a]"
                  />
                )}
                <span
                  className={`relative z-10 ${
                    active ? "text-[#10120d]" : "text-[var(--mec-secondary-text)] hover:text-white"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </fieldset>

        {/* Animated Card Directory */}
        <motion.ul layout={!reducedMotion} className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {items.map((person) => (
              <motion.li
                key={person.id}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--mec-border)] bg-[#0b0e09] p-6 transition-colors duration-150 hover:border-[rgb(198_255_53/45%)] md:p-7"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[rgb(198_255_53/32%)] bg-[#141a10] text-sm font-semibold tracking-wider text-[var(--lime)] tabular-nums"
                    >
                      {person.initials}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold text-white">{person.name}</h3>
                      <p className="mt-0.5 text-sm text-[var(--mec-secondary-text)]">
                        {person.role}
                      </p>
                    </div>
                  </div>
                  <span className="self-start shrink-0 rounded-full border border-[rgb(198_255_53/28%)] bg-[#151b11] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--lime)]">
                    {person.badge}
                  </span>
                </div>

                <p className="max-w-[58ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                  {person.summary}
                </p>

                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--mec-border)] pt-4">
                  {person.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#283024] bg-[#11160e] px-2.5 py-1 text-xs font-medium text-[#d5ddd0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--mec-border)] bg-[#0b0e09] px-6 py-5">
          <div className="flex items-center gap-3 text-sm text-[var(--mec-secondary-text)] md:text-base">
            <Compass className="size-5 shrink-0 text-[var(--lime)]" aria-hidden="true" />
            <span>
              Statutory records and public compliance notices are available in our Official Mandatory Disclosure.
            </span>
          </div>
          <a
            href="https://www.madrascollege.ac.in/MandatoryDisclosure.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#3a4234] bg-[#131810] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
          >
            Mandatory Disclosure
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
