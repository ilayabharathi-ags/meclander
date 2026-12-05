"use client";

import { sitePath } from '@/lib/site-path';
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";
import './interactive-scrolling-story-component.css';

const slides = [
  {
    eyebrow: "Year 1 · Foundations",
    title: "Learn the systems behind the screen.",
    description: "Build fluency in programming, engineering mathematics and computational thinking through practical work from the first semester.",
  },
  {
    eyebrow: "Year 2 · Product Building",
    title: "Turn ideas into working products.",
    description: "Combine full-stack engineering, interface design and applied AI to ship products that solve meaningful user problems.",
  },
  {
    eyebrow: "Year 3 · Industry Practice",
    title: "Build with real delivery standards.",
    description: "Work on industry briefs, learn from experienced engineers and complete paid internships with real expectations and feedback.",
  },
  {
    eyebrow: "Year 4 · Industry Residency",
    title: "Graduate with experience behind you.",
    description: "Complete a twelve-month residency and leave MEC with shipped work, professional judgement and 18 months of cumulative experience.",
  },
];

export function ScrollingFeatureShowcase({ applyHref = "/contact-us?interest=Admissions", brochureHref = "#brochure" }: { applyHref?: string; brochureHref?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const colors = ["var(--mec-background)", "var(--mec-secondary)", "var(--mec-background)", "var(--mec-secondary)"];
  useEffect(() => {
    const updateActiveYear = () => {
      const section = sectionRef.current;
      if (!section) return;
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollableDistance));
      setActiveIndex(Math.round(progress * (slides.length - 1)));
    };
    updateActiveYear();
    window.addEventListener("scroll", updateActiveYear, { passive: true });
    window.addEventListener("resize", updateActiveYear);
    return () => {
      window.removeEventListener("scroll", updateActiveYear);
      window.removeEventListener("resize", updateActiveYear);
    };
  }, []);
  return (
    <section ref={sectionRef} className="scrolling-feature-showcase relative h-[400svh] bg-background font-sans" aria-label="The MEC learning journey">
      <div className="sticky top-0 h-svh min-h-[680px] w-full overflow-hidden transition-colors duration-700" style={{ backgroundColor: colors[activeIndex] }}>
        <div className="mx-auto grid h-full w-full max-w-[1600px] md:grid-cols-2">
          <div className="relative flex flex-col justify-center border-border px-[var(--mec-page-gutter)] py-24 md:border-r">
            <div className="absolute left-[var(--mec-page-gutter)] top-20 flex gap-2">
              {slides.map((slide, index) => (
                <button key={slide.eyebrow} onClick={() => setActiveIndex(index)} className={`h-1 rounded-full bg-primary transition-all duration-500 ${index === activeIndex ? "w-12 opacity-80" : "w-6 opacity-20 hover:opacity-40"}`} aria-label={`Show ${slide.eyebrow}`} />
              ))}
            </div>
            <div className="relative h-[300px] w-full md:h-[320px]">
              {slides.map((slide, index) => (
                <div key={slide.title} className={`absolute inset-0 flex flex-col justify-end transition-all duration-700 ${index === activeIndex ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0"}`} aria-hidden={index !== activeIndex}>
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{slide.eyebrow}</p>
                  <h2 className="scrolling-feature-showcase__title max-w-2xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground md:text-7xl">{slide.title.split(" ").slice(0, -2).join(" ")} <em>{slide.title.split(" ").slice(-2).join(" ")}</em></h2>
                  <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-xl">{slide.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={sitePath(applyHref)} className="journey-original-primary inline-flex min-h-14 items-center justify-center gap-4 rounded-md border px-7 text-sm font-semibold transition">Apply Now <ArrowRight className="size-5" /></a>
              <a href={sitePath(brochureHref)} className="journey-original-secondary inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-border bg-card px-7 text-sm font-semibold transition hover:bg-accent"><Download className="size-5" /> Download Brochure</a>
            </div>
          </div>
          <div className="relative hidden md:block" style={{ backgroundImage: "linear-gradient(to right,rgba(0,0,0,.1) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,.1) 1px,transparent 1px)", backgroundSize: "3.5rem 3.5rem" }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
