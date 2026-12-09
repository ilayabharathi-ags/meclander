"use client";

import { useState } from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import Link from "next/link";
import TeamSectionHeading from "@/components/ui/team-section-heading";

type MentorCategory = "all" | "product-ai" | "systems-security";

type Mentor = {
  name: string;
  initials: string;
  role: string;
  track: string;
  category: Exclude<MentorCategory, "all">;
  focus: string;
  tools: string[];
};

const mentors: Mentor[] = [
  {
    name: "Ilaya Bharathi",
    initials: "IB",
    role: "Senior Principal Consultant · Ex-Oracle",
    track: "Brain Hack Studio",
    category: "product-ai",
    focus: "Turns raw ideas into validated AI-powered product concepts through rapid problem framing and structured experimentation.",
    tools: ["ChatGPT", "Perplexity", "Notion", "Miro"],
  },
  {
    name: "Sivagaminathan",
    initials: "SG",
    role: "Vice President · Ex-Wells Fargo",
    track: "BuildOps Blueprint",
    category: "systems-security",
    focus: "Guides student teams from strategic roadmaps into coordinated sprint execution, technical ownership, and delivery discipline.",
    tools: ["Jira", "ClickUp", "ProductBoard", "Notion"],
  },
  {
    name: "Ankit",
    initials: "AK",
    role: "Head Of Technologies · Voiro",
    track: "UI/UX Engineering",
    category: "product-ai",
    focus: "Mentors students in human-centered interface design, accessible flows, and turning engineering work into intuitive products.",
    tools: ["Figma", "Framer", "Galileo AI", "Uizard"],
  },
  {
    name: "Sujan Saitaj",
    initials: "SS",
    role: "Founder · Welocalhost",
    track: "Code to Scale AI Engine",
    category: "product-ai",
    focus: "Coaches rapid full-stack prototyping and AI-assisted development so student builds deploy cleanly from week one.",
    tools: ["Claude", "GitHub", "Cursor", "Vercel"],
  },
  {
    name: "Sachin",
    initials: "SC",
    role: "Lead Software Engineer DevOps · Freshworks",
    track: "Zero-Bug System",
    category: "systems-security",
    focus: "Teaches automated verification, observability, and edge-case testing so releases stay reliable under real usage.",
    tools: ["Selenium", "Postman", "Sentry", "QA Wolf"],
  },
  {
    name: "Satyavathi Divadari",
    initials: "SD",
    role: "Founder · Cybe Global",
    track: "Cyber-Defence Framework",
    category: "systems-security",
    focus: "Builds security-first engineering instincts around threat modeling, API protection, and defensive architecture.",
    tools: ["Cloudflare", "Snyk", "Burp Suite", "Okta"],
  },
];

const FILTERS: { id: MentorCategory; label: string }[] = [
  { id: "all", label: "All Practitioners (06)" },
  { id: "product-ai", label: "Product & AI Craft (03)" },
  { id: "systems-security", label: "Systems, Ops & Security (03)" },
];

export default function TeamPortraits() {
  const [filter, setFilter] = useState<MentorCategory>("all");

  const visibleMentors =
    filter === "all" ? mentors : mentors.filter((m) => m.category === filter);

  return (
    <section
      id="team-portraits"
      aria-labelledby="industry-mentors-heading"
      className="relative w-full overflow-hidden border-y border-[var(--mec-border)] bg-[#080a07] px-[var(--mec-page-gutter)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <TeamSectionHeading
          id="industry-mentors-heading"
          eyebrow="Mentorship & Practice"
          icon={<Compass className="size-6" strokeWidth={1.8} aria-hidden="true" />}
          heading={
            <>
              Guided by <span className="text-[var(--lime)]">industry practitioners</span>
            </>
          }
          description="Alongside Anna University academic faculty, senior engineers, technology heads, and founders mentor MEC students directly in studio sprints."
        />

        <fieldset className="mb-10 flex flex-wrap items-center justify-center gap-2.5 border-0 p-0">
          <legend className="sr-only">Filter industry practitioners by specialization</legend>
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)] ${
                  active
                    ? "border-[var(--lime)] bg-[var(--lime)] text-[#10120d]"
                    : "border-[var(--mec-border)] bg-[#10140e] text-[var(--mec-secondary-text)] hover:border-[#55614d] hover:text-[var(--mec-text)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </fieldset>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleMentors.map((mentor) => (
            <li
              key={mentor.name}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-6 transition-colors duration-150 hover:border-[#4b5a41] md:p-7"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[rgb(198_255_53/30%)] bg-[#192014] text-sm font-semibold tracking-wider text-[var(--lime)] tabular-nums"
                  >
                    {mentor.initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-[var(--mec-text)]">{mentor.name}</h3>
                    <p className="mt-0.5 text-sm text-[var(--mec-secondary-text)]">{mentor.role}</p>
                  </div>
                </div>
                <span className="self-start shrink-0 rounded-full border border-[rgb(198_255_53/28%)] bg-[#161c12] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--lime)]">
                  {mentor.track}
                </span>
              </div>

              <p className="max-w-[60ch] text-left text-base leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                {mentor.focus}
              </p>

              <div className="flex flex-wrap items-center gap-2 border-t border-[var(--mec-border)] pt-4">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#90998a]">
                  Stack:
                </span>
                {mentor.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[#282e24] bg-[#141911] px-2.5 py-1 text-xs font-medium text-[#d6dcd0]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--mec-border)] bg-[#0d100b] px-6 py-5">
          <p className="max-w-2xl text-left text-sm text-[var(--mec-secondary-text)] md:text-base">
            Want to mentor a student build clinic, review capstones, or lead a technical workshop on campus?
          </p>
          <Link
            href="/contact-us?interest=Industry+Mentorship"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-sm font-semibold text-[#10120d] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
          >
            Connect with the academic team
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
