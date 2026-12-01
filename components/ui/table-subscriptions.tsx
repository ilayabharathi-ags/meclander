"use client";

import { useState } from "react";
const activities = [
  { activity: "Build-off", description: "Two teams, same brief, judged head to head", mode: "Build", duration: "2 weeks" },
  { activity: "Data Storytelling", description: "Present findings to a non-technical audience", mode: "Explore", duration: "1 week" },
  { activity: "Reverse BRD", description: "From a working app, write the requirements behind it", mode: "Explore", duration: "2 weeks" },
  { activity: "Test Design", description: "Write test cases from a spec: positive, negative, boundary, edge", mode: "Test", duration: "2 weeks" },
  { activity: "Peer QA", description: "Test a classmate's app, file reproducible bug reports", mode: "Test", duration: "2 weeks" },
  { activity: "Security Audit", description: "OWASP Top 10 check on your project, patch what you find", mode: "Test", duration: "1 week" },
  { activity: "Fresher Hackathon", description: "48 hours, teams of 3, judged live", mode: "Build", duration: "2 days" },
  { activity: "Change Impact", description: "Requirement changes mid-sprint — impact analysis in 2 hours", mode: "Explore", duration: "2 hours" },
  { activity: "Code to Spec", description: "Document an unfamiliar codebase as a technical spec", mode: "Explore", duration: "2 weeks" },
  { activity: "Unit Tests", description: "Test your own code until it catches a real regression", mode: "Test", duration: "2 weeks" },
  { activity: "Datathon", description: "One dataset, one night, insight over polish", mode: "Explore", duration: "24 hours" },
  { activity: "Spec Audit", description: "Swap specs, hunt ambiguity and missing edge cases", mode: "Test", duration: "3 days" },
  { activity: "Load Test", description: "Load test your app, record before and after", mode: "Test", duration: "3 days" },
  { activity: "Synthetic Data", description: "Generate realistic test data — names, dates, addresses, amounts", mode: "Build", duration: "3 days" },
  { activity: "Legacy Sprint", description: "Ship a feature into the previous batch's product", mode: "Explore", duration: "4 weeks" },
  { activity: "Discovery to PRD", description: "30 customer interviews, one defensible PRD", mode: "Explore", duration: "6 weeks" },
  { activity: "Live Dashboard", description: "Build and hand over a dashboard for a real organisation", mode: "Build", duration: "6 weeks" },
  { activity: "Clone Sprint", description: "Rebuild 3 known products in 2-week boxes", mode: "Build", duration: "6 weeks" },
  { activity: "Open Source Internship", description: "6–8 weeks at a company with a public OSS product", mode: "Internship", duration: "8 weeks" },
  { activity: "PM Internship", description: "6–8 weeks in a product role, not engineering", mode: "Internship", duration: "8 weeks" },
  { activity: "Campus Automation", description: "Automate one real MEC process end to end", mode: "Build", duration: "8 weeks" },
  { activity: "Enterprise Internship", description: "8 weeks at a SaaS company or systems integrator", mode: "Internship", duration: "8 weeks" },
  { activity: "AI Product Build", description: "Ship a real AI app to real users", mode: "Build", duration: "Full semester" },
  { activity: "Open Source Sprint", description: "3 merged PRs to real repositories", mode: "Explore", duration: "Full semester" },
  { activity: "Teardown & Demo", description: "Weekly teardown, monthly demo to an outside panel", mode: "Explore", duration: "Full semester" },
  { activity: "Client Project", description: "Build a CRM or automation for a real SME", mode: "Build", duration: "Full semester" },
  { activity: "Venture Build", description: "One SaaS product, maintained past graduation", mode: "Internship", duration: "Full semester" },
];

const modes = ["Internship", "Build", "Test", "Explore"];

const durationColors: Record<string, string> = {
  "Full semester": "bg-[#eee8ff] text-[#6441b8]",
  "8 weeks": "bg-[#e5eeff] text-[#315fac]",
  "6 weeks": "bg-[#dff4f4] text-[#286f75]",
  "4 weeks": "bg-[#e2f4e9] text-[#32704d]",
  "2 weeks": "bg-[#fff3ce] text-[#81621e]",
  "1 week": "bg-[#ffecd9] text-[#995c2c]",
  "3 days": "bg-[#ffe7e2] text-[#a45246]",
  "2 days": "bg-[#fce6f0] text-[#99496e]",
  "24 hours": "bg-[#efeaff] text-[#7255a5]",
  "2 hours": "bg-[#e0f4fa] text-[#347383]",
};

function durationInHours(duration: string) {
  if (duration === "Full semester") return Number.MAX_SAFE_INTEGER;
  const [amount, unit] = duration.split(" ");
  const multiplier = unit.startsWith("week") ? 168 : unit.startsWith("day") ? 24 : 1;
  return Number(amount) * multiplier;
}

export default function TableSubscriptions() {
  const [activeMode, setActiveMode] = useState("Internship");
  const filteredActivities = activities
    .filter((item) => item.mode === activeMode)
    .sort((a, b) => durationInHours(b.duration) - durationInHours(a.duration));


  return (
    <div className="mx-auto w-full max-w-[820px] text-left">
      <fieldset className="mb-5 flex min-w-0 gap-1 overflow-x-auto border-b border-neutral-200 sm:gap-5">
        <legend className="sr-only">Filter activities by type</legend>
        {modes.map((mode) => (
          <button key={mode} type="button" aria-pressed={activeMode === mode}
            onClick={() => setActiveMode(mode)}
            className={`min-h-12 shrink-0 border-b-2 px-2 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-neutral-950 sm:px-3 ${activeMode === mode ? "border-neutral-950 text-neutral-950" : "border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-950"}`}
          >
            {mode}
          </button>
        ))}
      </fieldset>
      <ol className="m-0 grid list-none gap-3 p-0" aria-label="Activities">
        {filteredActivities.map((item, index) => (
          <li key={item.activity} className="flex gap-4 rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-300 hover:bg-neutral-50 sm:gap-5 sm:p-6">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-xs font-semibold tabular-nums text-neutral-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-base font-semibold tracking-tight text-neutral-950">{item.activity}</h3>
                <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${durationColors[item.duration] ?? "bg-neutral-100 text-neutral-800"}`}>
                  {item.duration}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
