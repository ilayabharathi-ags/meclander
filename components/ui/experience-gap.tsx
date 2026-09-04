const traditionalStages = [
  ["Gen. Engineering", "Physics/Chem"],
  ["Theory & Basics", "C++/Java"],
  ["Exams & Labs", "No Live Projects"],
  ["Placement Prep", "Unpaid Training"],
];

const mecStages = [
  ["Paid Internship #1", "2 Months"],
  ["Paid Internship #2", "2 Months"],
  ["Paid Internship #3", "2 Months"],
  ["Industry Residency", "12 Months Full-time"],
];

function TimelineRow({ stages, accent = false }: { stages: string[][]; accent?: boolean }) {
  return (
    <div className={`grid min-w-[760px] grid-cols-4 overflow-hidden rounded-xl ${accent ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-600"}`}>
      {stages.map(([title, detail], index) => (
        <div
          key={title}
          className={`flex min-h-24 flex-col justify-center px-5 ${index ? "border-l border-white/70" : ""} ${accent && index === stages.length - 1 ? "bg-emerald-700" : ""}`}
        >
          <strong className="text-sm font-semibold">{title}</strong>
          <span className="mt-1 text-xs font-normal">{detail}</span>
        </div>
      ))}
    </div>
  );
}

export default function ExperienceGap() {
  return (
    <section className="bg-[#f7f7fb] px-[var(--mec-page-gutter)] py-24 text-slate-900">
      <div className="mx-auto mb-14 text-center">
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl">
          Don&apos;t Graduate a Fresher. Graduate a Senior Engineer.
        </h2>
        <p className="mt-5 text-base font-normal text-slate-500 md:text-xl">
          4 Years. 18 Months of Work Experience. Zero Net Cost.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2.05fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
          <div className="mb-9 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">The Experience Gap</p>
            <span className="text-xs font-normal text-slate-400">By year</span>
          </div>

          <div className="overflow-x-auto pb-2 [scrollbar-width:thin]">
            <div className="min-w-[760px]">
              <div className="mb-3 flex items-center justify-between text-sm">
                <strong className="font-semibold">Traditional College</strong>
                <span className="text-slate-500">Fresher (0 Exp)</span>
              </div>
              <TimelineRow stages={traditionalStages} />

              <div className="mb-3 mt-8 flex items-center justify-between text-sm">
                <strong className="font-semibold">MEC AI-Native Program</strong>
                <span className="font-semibold text-emerald-600">SDE-2 Ready</span>
              </div>
              <TimelineRow stages={mecStages} accent />

              <div className="mt-8 grid grid-cols-4 text-xs text-slate-500">
                {['Year 1', 'Year 2', 'Year 3', 'Year 4'].map((year, index) => (
                  <span key={year} className={index === 3 ? "text-right" : index > 0 ? "text-center" : ""}>{year}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="flex min-h-[420px] flex-col justify-between rounded-2xl bg-slate-950 p-8 text-white md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Total Work Experience</p>
            <p className="mt-6 text-[clamp(72px,8vw,128px)] font-semibold leading-[0.86] tracking-[-0.065em]">
              18<br />Months
            </p>
          </div>
          <div className="mt-10 border-t border-white/20 pt-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">ROI Equation</p>
            <p className="mt-4 text-xl font-normal md:text-2xl">
              <strong className="font-semibold text-emerald-400">Stipends Earned</strong>
              <span className="mx-3 text-slate-400">≈</span>
              Tuition Fee
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
