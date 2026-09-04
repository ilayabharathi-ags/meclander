"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    eyebrow: "Year 1 · Foundations",
    title: "Learn the systems behind the screen.",
    description: "Build fluency in programming, engineering mathematics and computational thinking through practical work from the first semester.",
    image: "/student-2.png",
    color: "#d9ff52",
  },
  {
    eyebrow: "Year 2 · Product Building",
    title: "Turn ideas into working products.",
    description: "Combine full-stack engineering, interface design and applied AI to ship products that solve meaningful user problems.",
    image: "/student-5.png",
    color: "#f3c4ff",
  },
  {
    eyebrow: "Year 3 · Industry Practice",
    title: "Build with real delivery standards.",
    description: "Work on industry briefs, learn from experienced engineers and complete paid internships with real expectations and feedback.",
    image: "/student-8.png",
    color: "#ffc46b",
  },
  {
    eyebrow: "Year 4 · Industry Residency",
    title: "Graduate with experience behind you.",
    description: "Complete a twelve-month residency and leave MEC with shipped work, professional judgement and 18 months of cumulative experience.",
    image: "/student-10.png",
    color: "#a9dcff",
  },
];

export function ScrollingFeatureShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
        const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
        setActiveIndex(Math.min(slides.length - 1, Math.floor(progress * slides.length)));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const start = window.scrollY + section.getBoundingClientRect().top;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: start + (travel * index) / slides.length + 2, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="relative h-[240svh] bg-white font-sans" aria-label="The MEC learning journey">
      <div
        className="sticky top-0 h-svh w-full overflow-hidden transition-colors duration-700"
        style={{ backgroundColor: slides[activeIndex].color }}
      >
        <div className="mx-auto grid h-full w-full max-w-[1600px] md:grid-cols-2">
          <div className="relative flex flex-col justify-center border-black/10 px-[var(--mec-page-gutter)] py-24 md:border-r">
            <div className="absolute left-[var(--mec-page-gutter)] top-20 flex gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.eyebrow}
                  onClick={() => jumpTo(index)}
                  className={`h-1 rounded-full bg-black transition-all duration-500 ${index === activeIndex ? "w-12 opacity-80" : "w-6 opacity-20 hover:opacity-40"}`}
                  aria-label={`Show ${slide.eyebrow}`}
                />
              ))}
            </div>

            <div className="relative h-[360px] w-full md:h-[400px]">
              {slides.map((slide, index) => (
                <div
                  key={slide.title}
                  className={`absolute inset-0 flex flex-col justify-center transition-all duration-700 ${index === activeIndex ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0"}`}
                  aria-hidden={index !== activeIndex}
                >
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-black/60">{slide.eyebrow}</p>
                  <h2 className="max-w-2xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-black md:text-7xl">{slide.title}</h2>
                  <p className="mt-7 max-w-xl text-base leading-relaxed text-black/65 md:text-xl">{slide.description}</p>
                </div>
              ))}
            </div>

            <a href="#apply" className="absolute bottom-14 left-[var(--mec-page-gutter)] inline-flex min-h-12 items-center rounded-full bg-black px-8 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-neutral-800">Apply now</a>
          </div>

          <div
            className="relative hidden items-center justify-center p-10 md:flex"
            style={{
              backgroundImage: "linear-gradient(to right,rgba(0,0,0,.1) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,.1) 1px,transparent 1px)",
              backgroundSize: "3.5rem 3.5rem",
            }}
          >
            <div className="relative h-[78svh] w-[62%] overflow-hidden rounded-3xl border-4 border-black/5 shadow-2xl">
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(.25,1,.5,1)]" style={{ transform: `translateY(-${activeIndex * 100}%)` }}>
                {slides.map((slide) => (
                  <div key={slide.title} className="h-full w-full">
                    <img src={slide.image} alt={slide.eyebrow} className="size-full object-cover object-top" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
