"use client";

import Image from 'next/image';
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
    <section ref={sectionRef} className="scrolling-feature-showcase relative h-[400svh] bg-background" aria-label="The MEC learning journey">
      <div className="sticky top-0 h-svh min-h-[42.5rem] w-full overflow-hidden transition-colors duration-700" style={{ backgroundColor: colors[activeIndex] }}>
        <div className="mx-auto grid h-full w-full max-w-[100rem] md:grid-cols-2">
          <div className="relative flex flex-col justify-center border-border px-[var(--mec-page-gutter)] py-24 md:border-r">
            <div className="absolute left-[var(--mec-page-gutter)] top-20 flex gap-2">
              {slides.map((slide, index) => (
                <button key={slide.eyebrow} onClick={() => setActiveIndex(index)} className={`h-1 rounded-full bg-primary transition-all duration-500 ${index === activeIndex ? "w-12 opacity-80" : "w-6 opacity-20 hover:opacity-40"}`} aria-label={`Show ${slide.eyebrow}`} />
              ))}
            </div>
            <div className="relative h-[18.75rem] w-full md:h-[20rem]">
              {slides.map((slide, index) => (
                <div key={slide.title} className={`absolute inset-0 flex flex-col justify-end transition-all duration-700 ${index === activeIndex ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0"}`} aria-hidden={index !== activeIndex}>
                  <p className="mb-5 uppercase text-muted-foreground">{slide.eyebrow}</p>
                  <h2 className="scrolling-feature-showcase__title max-w-2xl text-foreground">{slide.title.split(" ").slice(0, -2).join(" ")} <em>{slide.title.split(" ").slice(-2).join(" ")}</em></h2>
                  <p className="mt-7 max-w-xl text-muted-foreground">{slide.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={sitePath(applyHref)} className="journey-original-primary inline-flex min-h-14 items-center justify-center gap-4 rounded-md border px-7 transition">Apply Now <ArrowRight className="size-5" /></a>
              <a href={sitePath(brochureHref)} className="journey-original-secondary inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-border bg-card px-7 transition hover:bg-accent"><Download className="size-5" /> Download Brochure</a>
            </div>
          </div>
          <div className="relative hidden md:block" style={{ backgroundImage: "linear-gradient(to right,rgba(0,0,0,.1) 1px,transparent 1px),linear-gradient(to bottom,rgba(0,0,0,.1) 1px,transparent 1px)", backgroundSize: "3.5rem 3.5rem" }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

const campusStorySlides = [
  {
    eyebrow: "01 · Student Community",
    title: "A campus built",
    highlight: "around doing.",
    description:
      "Daily life at MEC brings together studio builds, late-night prototypes and honest conversations across cohorts.",
    image: "https://www.madrascollege.ac.in/bucket/student-life-one.png",
    alt: "Students collaborating on campus at Madras Engineering College",
    imageClassName: "object-[center_top] md:object-[center_18%]",
  },
  {
    eyebrow: "02 · Clubs & Builders",
    title: "Find people who",
    highlight: "spark ideas.",
    description:
      "Join Open Source, Competitive Coding and Entrepreneurship circles to test concepts and ship projects side by side.",
    image: "https://www.madrascollege.ac.in/bucket/boot-camp.jpeg",
    alt: "Students working together during a campus builder bootcamp session",
    imageClassName: "object-[center_top] md:object-[center_24%]",
  },
  {
    eyebrow: "03 · Culturals & Traditions",
    title: "Celebrate energy,",
    highlight: "music and art.",
    description:
      "From Pongal mornings to The Mad Rascals stage nights, shared cultural moments shape friendships beyond classrooms.",
    image: "https://www.madrascollege.ac.in/bucket/madrascals.jpeg",
    alt: "Students celebrating cultural festivities at Madras Engineering College",
    imageClassName: "object-[center_35%] md:object-[center_45%]",
  },
  {
    eyebrow: "04 · Sports & Movement",
    title: "Make room for",
    highlight: "play outdoors.",
    description:
      "Staff vs students football, friendly chess matches and evening games keep campus energy active every week.",
    image: "https://www.madrascollege.ac.in/bucket/football.jpeg",
    alt: "Football match on the Madras Engineering College grounds",
    imageClassName: "object-[center_top] md:object-[center_20%]",
  },
] as const;

/**
 * Sticky scroll-driven campus life story showcase with MEC dark palette and vertical image slider.
 */
export function CampusStoryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateActiveSlide = () => {
      const section = sectionRef.current;
      if (!section) return;
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(1, Math.max(0, (window.scrollY - sectionTop) / scrollableDistance));
      setActiveIndex(Math.round(progress * (campusStorySlides.length - 1)));
    };

    updateActiveSlide();
    window.addEventListener("scroll", updateActiveSlide, { passive: true });
    window.addEventListener("resize", updateActiveSlide);
    return () => {
      window.removeEventListener("scroll", updateActiveSlide);
      window.removeEventListener("resize", updateActiveSlide);
    };
  }, []);

  const jumpToSlide = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollableDistance = section.offsetHeight - window.innerHeight;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const targetTop = sectionTop + (scrollableDistance * index) / (campusStorySlides.length - 1);
    window.scrollTo({
      top: targetTop,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="campus-scrolling-story relative h-[300svh] bg-black md:h-[400svh]"
      aria-label="Life across the MEC campus"
    >
      <div
        className="campus-story-stage sticky top-0 flex h-svh w-full items-stretch overflow-hidden bg-black md:min-h-[38.75rem]"
      >
        <div className="campus-story-shell mec-container flex h-full flex-col justify-between gap-4 py-4 md:grid md:grid-cols-2 md:grid-rows-1 md:gap-0 md:py-0">
          <div className="campus-story-copy order-2 relative flex flex-none flex-col justify-center pb-1 pt-0 md:order-1 md:py-16">
            <div className="mb-3 flex gap-2 md:mb-12 md:gap-2.5">
              {campusStorySlides.map((slide, index) => (
                <button
                  key={slide.eyebrow}
                  type="button"
                  onClick={() => jumpToSlide(index)}
                  className={`campus-story-dot h-1.5 rounded-full transition-all duration-500 md:h-2 ${
                    index === activeIndex ? "is-active w-10 md:w-16" : "w-5 md:w-8"
                  }`}
                  aria-label={`Go to ${slide.eyebrow}`}
                  aria-current={index === activeIndex ? "step" : undefined}
                />
              ))}
            </div>

            <div className="grid w-full">
              {campusStorySlides.map((slide, index) => (
                <div
                  key={slide.eyebrow}
                  className={`[grid-area:1/1] flex flex-col justify-center transition-all duration-500 ease-out ${
                    index === activeIndex
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-6 opacity-0"
                  }`}
                  aria-hidden={index !== activeIndex}
                >
                  <p className="home-section-label campus-story-eyebrow mb-1.5 md:mb-5">{slide.eyebrow}</p>
                  <h2 className="campus-story-title">
                    {slide.title} <em>{slide.highlight}</em>
                  </h2>
                  <p className="campus-story-desc mt-2 max-w-xl md:mt-7">{slide.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 md:mt-12">
              <a
                href={sitePath("/contact-us?interest=Campus+Life")}
                className="mec-hero-apply campus-story-cta"
              >
                Plan a campus visit
                <ArrowRight data-icon-size="small" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            className="campus-story-grid-bg order-1 relative flex min-h-0 flex-1 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black p-2.5 md:order-2 md:h-full md:flex-none md:rounded-none md:border-0 md:p-0"
            aria-hidden="true"
          >
            <div className="campus-story-frame relative h-full w-auto max-w-full aspect-[9/15] overflow-hidden rounded-xl border border-white/15 bg-black shadow-[0_1.125rem_3rem_rgba(0,0,0,0.8)] md:aspect-auto md:h-[80%] md:w-[80%] md:max-h-[36.25rem] md:rounded-3xl lg:max-h-none">
              <div
                className="h-full w-full transition-transform duration-500 ease-in-out"
                style={{ transform: `translateY(-${activeIndex * 100}%)` }}
              >
                {campusStorySlides.map((slide) => (
                  <div key={slide.eyebrow} className="relative h-full w-full flex-none bg-black">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 767px) 75vw, 40vw"
                      className={`object-cover ${slide.imageClassName}`}
                    />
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
