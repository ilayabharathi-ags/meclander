import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

type ChangeType = "new" | "improved" | "outcome" | "important";

const badgeStyle: Record<ChangeType, string> = {
  new: "border-transparent bg-neutral-950 text-white",
  improved: "border-transparent bg-blue-100 text-blue-700",
  outcome: "border-transparent bg-emerald-100 text-emerald-700",
  important: "border-transparent bg-orange-100 text-orange-700",
};

const updates = [
  {
    value: "ai-native",
    title: "AI-Native B.Tech Program",
    date: "Admissions 2026",
    latest: true,
    changes: [
      { label: "new" as const, text: "AI is integrated across the curriculum—not treated as a standalone elective." },
      { label: "improved" as const, text: "Project-based learning begins in the first year with real engineering briefs." },
      { label: "outcome" as const, text: "Students build a production-ready portfolio throughout the four-year program." },
    ],
  },
  {
    value: "internships",
    title: "Paid Internship Pathway",
    date: "18 months experience",
    latest: false,
    changes: [
      { label: "new" as const, text: "Three structured paid internships are distributed across the program." },
      { label: "improved" as const, text: "Industry mentorship connects classroom learning with real delivery standards." },
      { label: "outcome" as const, text: "A twelve-month industry residency completes the work-experience pathway." },
    ],
  },
  {
    value: "hustlex",
    title: "HustleX Sprint",
    date: "Build and validate",
    latest: false,
    changes: [
      { label: "new" as const, text: "Students identify problems, test ideas and build functional minimum viable products." },
      { label: "important" as const, text: "Teams learn to balance technical execution with user needs and product thinking." },
      { label: "outcome" as const, text: "Every sprint ends with a demonstrable product and evidence-backed learning." },
    ],
  },
  {
    value: "career",
    title: "Career & Placement Readiness",
    date: "Graduate industry-ready",
    latest: false,
    changes: [
      { label: "improved" as const, text: "Interview preparation is grounded in the systems students have actually built." },
      { label: "outcome" as const, text: "Graduates leave with practical experience, shipped work and stronger professional judgement." },
    ],
  },
];

export default function ProgramUpdates() {
  return (
    <section className="bg-white px-[var(--mec-page-gutter)] py-24 font-sans text-neutral-950">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <header>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">What&apos;s new</p>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl">Program updates.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600 md:text-lg">A concise view of the experiences, pathways and outcomes being built into the MEC program.</p>
        </header>

        <div className="w-full">
          <div className="mb-4 flex items-center justify-between border-b border-neutral-300 pb-4">
            <h3 className="text-sm font-semibold">Latest developments</h3>
            <span className="text-xs text-neutral-500">{updates.length} updates</span>
          </div>

          <Accordion defaultValue={["ai-native"]} multiple>
            {updates.map((update) => (
              <AccordionItem key={update.value} value={update.value} className="border-neutral-200">
                <AccordionTrigger className="py-5 hover:no-underline">
                  <div className="flex min-w-0 flex-wrap items-center gap-2.5 pr-4 text-left">
                    <span className="text-sm font-semibold md:text-base">{update.title}</span>
                    {update.latest && <Badge className="border-transparent bg-emerald-100 text-emerald-700">Latest</Badge>}
                    <span className="text-xs font-normal text-neutral-500">{update.date}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <ul className="space-y-3">
                    {update.changes.map((change) => (
                      <li className="flex items-start gap-3" key={change.text}>
                        <Badge variant="outline" className={`mt-px shrink-0 capitalize ${badgeStyle[change.label]}`}>{change.label}</Badge>
                        <span className="text-sm leading-relaxed text-neutral-700">{change.text}</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
