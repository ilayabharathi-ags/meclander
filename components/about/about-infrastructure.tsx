"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, Bus, Cpu, HeartPulse, Layers } from "lucide-react";
import { sitePath } from "@/lib/site-path";

type Facility = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  alt: string;
  icon: typeof Building2;
};

const FACILITIES: Facility[] = [
  {
    id: "academic-block",
    code: "01",
    title: "Academic & Collaborative Studio Block",
    subtitle: "Awarded Sustainable Campus Architecture",
    description:
      "Recognized at Times Education Icons 2026 for infrastructure and sustainable campus design, housing open studio floors, project bays, and smart seminar halls.",
    specs: ["Dedicated collaborative project pods", "Natural light & green campus footprint", "High-speed enterprise campus Wi-Fi"],
    image: "/images/mec-campus-building.jpg",
    alt: "Madras Engineering College main academic building and landscaped courtyard",
    icon: Building2,
  },
  {
    id: "ai-compute-labs",
    code: "02",
    title: "AI Engineering & Systems Laboratories",
    subtitle: "200+ Studio Hours Per Cohort",
    description:
      "Modern computing studios configured for software engineering sprints, machine learning experiments, cybersecurity testing, and version-controlled builds.",
    specs: ["50+ industry AI & developer tools", "Linux workstations & cloud environments", "Live code review & capstone rooms"],
    image: "/hero-poster.webp",
    alt: "Students collaborating inside the MEC studio commons and learning halls",
    icon: Cpu,
  },
  {
    id: "hostels-wellbeing",
    code: "03",
    title: "Residential Hostels & 24/7 Wellbeing",
    subtitle: "Safe Residential Community",
    description:
      "Separate residential hostel accommodation backed by round-the-clock campus medical support, audited safety arrangements, and accessible student care.",
    specs: ["24/7 medical & wellbeing assistance", "Audited campus safety protocols", "Dining halls & residential study rooms"],
    image: "/awards/infrastructure-award.jpg",
    alt: "Madras Engineering College campus infrastructure and award recognition",
    icon: HeartPulse,
  },
  {
    id: "sports-clubs",
    code: "04",
    title: "Sports Grounds, Clubs & Commons",
    subtitle: "Open Source · Cultural · Athletics",
    description:
      "Dedicated outdoor courts, indoor chess & esports lounges, auditorium stages for Mad Rascals and Pongal festivities, and student-led maker circles.",
    specs: ["Outdoor football & athletics grounds", "Esports, chess & indoor recreation", "Annual Pongal & cultural festival stages"],
    image: "/images/learning-journey/year-2.jpg",
    alt: "MEC student collaborating outdoors on campus with a laptop",
    icon: Layers,
  },
  {
    id: "chennai-transit",
    code: "05",
    title: "Chennai-Wide Campus Transport",
    subtitle: "Tambaram Road · Vellarai · 602105",
    description:
      "Structured bus connectivity across key Chennai corridors ensuring reliable, comfortable daily commutes to and from Tambaram Road.",
    specs: ["Dedicated Chennai metro-corridor routes", "Timed to morning studio & lab schedules", "Visitor & parent parking access"],
    image: "/images/learning-journey/year-3.jpg",
    alt: "Engineering student commuting across campus grounds",
    icon: Bus,
  },
];

/**
 * Section 05 · Infrastructure & Facilities: interactive space selector with smooth AnimatePresence crossfade visual stage.
 */
export default function AboutInfrastructure() {
  const [selectedId, setSelectedId] = useState(FACILITIES[0].id);
  const reducedMotion = useReducedMotion();

  const active = FACILITIES.find((f) => f.id === selectedId) ?? FACILITIES[0];

  return (
    <section
      id="infrastructure-facilities"
      aria-labelledby="infrastructure-heading"
      className="border-t border-[var(--mec-border)] bg-black px-[var(--mec-page-gutter)] py-20 text-[var(--mec-text)] md:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="home-section-label mb-4 text-[var(--mec-accent)]">
              05 · Infrastructure &amp; Facilities
            </p>
            <h2 id="infrastructure-heading" className="text-balance text-white">
              Spaces engineered for <span className="text-[var(--lime)]">deep work &amp; life.</span>
            </h2>
          </div>
          <p className="max-w-[46ch] text-left text-[var(--mec-secondary-text)] text-pretty">
            Explore our Tambaram Road campus environment—from sustainable academic studios and AI compute labs to residential hostels and Chennai transit.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-12">
          {/* Interactive Facility List */}
          <div className="flex flex-col gap-3" role="tablist" aria-label="Campus facilities">
            {FACILITIES.map((facility) => {
              const isSelected = facility.id === active.id;
              const Icon = facility.icon;
              return (
                <button
                  key={facility.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`facility-panel-${facility.id}`}
                  id={`facility-tab-${facility.id}`}
                  onClick={() => setSelectedId(facility.id)}
                  className={`relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)] ${
                    isSelected
                      ? "border-[var(--lime)] bg-[#12180f]"
                      : "border-[var(--mec-border)] bg-[#0b0e09] hover:border-[#4b5642]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl border ${
                      isSelected
                        ? "border-[var(--lime)] bg-[var(--lime)] text-[#10120d]"
                        : "border-[#2a3125] bg-[#141911] text-[var(--lime)]"
                    }`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--lime)] tabular-nums">
                        {facility.code} · {facility.subtitle}
                      </span>
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-white">{facility.title}</h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Crossfade Stage */}
          <div
            id={`facility-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`facility-tab-${active.id}`}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#2c3526] bg-[#0c100a]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141911]">
              {FACILITIES.map((facility) => {
                const isSelected = facility.id === active.id;
                return (
                  <motion.div
                    key={facility.id}
                    aria-hidden={!isSelected}
                    initial={false}
                    animate={{
                      opacity: isSelected ? 1 : 0,
                      scale: reducedMotion ? 1 : isSelected ? 1 : 1.03,
                    }}
                    transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 ${isSelected ? "z-10" : "pointer-events-none z-0"}`}
                  >
                    <Image
                      unoptimized
                      src={sitePath(facility.image)}
                      alt={isSelected ? facility.alt : ""}
                      fill
                      sizes="(min-width: 1024px) 55vw, 100vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                );
              })}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0c100a] via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-5 p-7 md:p-8">
              <div>
                <h3 className="text-2xl font-semibold text-white">{active.title}</h3>
                <p className="mt-3 max-w-[56ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                  {active.description}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2.5 border-t border-[var(--mec-border)] pt-5">
                {active.specs.map((spec) => (
                  <li
                    key={spec}
                    className="rounded-full border border-[rgb(198_255_53/28%)] bg-[#141b10] px-3.5 py-1.5 text-xs font-medium text-[#e0e7d9]"
                  >
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
