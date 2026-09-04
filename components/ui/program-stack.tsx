import { ArrowRight } from "lucide-react";

const programs = [
  { title: "B.E. in Computer Science & Engineering", description: "Build sleek, scalable, future-ready tech" },
  { title: "B.Tech in Artificial Intelligence & Data Science", description: "Data vibes + AI grind = future-ready" },
  { title: "B.E. in Computer Science & Engineering (AI & ML)", description: "Build intelligent systems that learn and scale" },
  { title: "B.E. in Computer Science & Business Systems", description: "Tech + Business. Built for what's next" },
  { title: "B.Tech in Information Technology", description: "Build enterprise-grade systems that scale" },
  { title: "B.E. in Computer Science & Engineering (Cyber Security)", description: "Secure systems. Protect digital assets" },
];

export default function ProgramStack() {
  return (
    <section className="w-full bg-white px-[var(--mec-page-gutter)] py-24 text-black">
      <div className="mx-auto w-full max-w-[1024px]">
        <header className="mx-auto text-center">
          <p className="flex items-center justify-center gap-2 text-base font-semibold"><span className="h-2.5 w-2.5 rounded-full bg-black" />Our Program Stack</p>
          <h2 className="mt-7 text-4xl font-semibold leading-[1.1] tracking-[-0.04em] md:text-[40px] md:leading-[44px]">Find your Vibe. Build your Path.</h2>
          <p className="mx-auto mt-7 max-w-[680px] text-base leading-[1.6] text-neutral-700 md:text-[18px] md:leading-[28.8px]">Discover your vibe, explore future-ready domains, build real skills, and shape a career aligned with your passion and strengths.</p>
        </header>
        <div className="mt-[72px] border-t border-neutral-200">
          {programs.map((program) => (
            <article key={program.title} className="flex min-h-[88px] items-center justify-between gap-3 border-b border-neutral-200 py-4 sm:min-h-[101px] sm:py-5">
              <div className="min-w-0"><h3 className="truncate text-base font-semibold leading-normal tracking-[-0.02em] sm:text-[20px]">{program.title}</h3><p className="mt-1 truncate text-xs text-neutral-500 sm:mt-[6px] sm:text-sm">{program.description}</p></div>
              <a href="#apply" className="mec-hero-apply !min-h-10 shrink-0 !px-4 !text-xs sm:!min-h-[52px] sm:!px-[22px] sm:!text-[15px]">Apply Now <ArrowRight /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
