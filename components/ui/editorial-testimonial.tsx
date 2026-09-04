"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: 1,
    quote: "The attention to detail and creative vision transformed our brand identity completely.",
    author: "Sarah Chen",
    role: "Creative Director",
    company: "Studio Forma",
    image: "https://plus.unsplash.com/premium_photo-1689551671548-79ff30459d2a?w=900&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    quote: "Working with them felt like a true creative partnership from day one.",
    author: "Marcus Webb",
    role: "Head of Design",
    company: "Minimal Co",
    image: "https://images.unsplash.com/photo-1649123245135-4db6ead931b5?w=900&auto=format&fit=crop&q=60",
  },
  {
    id: 3,
    quote: "They understand that great design is invisible yet unforgettable.",
    author: "Elena Voss",
    role: "Art Director",
    company: "Pixel & Co",
    image: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?w=900&auto=format&fit=crop&q=60",
  },
];

export default function TestimonialsEditorial() {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleChange = (index: number) => {
    if (index === active || isTransitioning) return;
    setIsTransitioning(true);
    window.setTimeout(() => {
      setActive(index);
      window.setTimeout(() => setIsTransitioning(false), 50);
    }, 300);
  };
  const handlePrev = () => handleChange(active === 0 ? testimonials.length - 1 : active - 1);
  const handleNext = () => handleChange(active === testimonials.length - 1 ? 0 : active + 1);
  const current = testimonials[active];

  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-white p-8">
      <div className="mx-auto w-full max-w-2xl px-6 py-16">
        <div className="flex items-start gap-8">
          <span className="select-none text-[120px] font-light leading-none text-foreground/10 transition-all duration-500" style={{ fontFeatureSettings: '"tnum"' }}>
            {String(active + 1).padStart(2, "0")}
          </span>

          <div className="flex-1 pt-6">
            <blockquote className={`text-2xl font-light leading-relaxed tracking-tight text-foreground transition-all duration-300 md:text-3xl ${isTransitioning ? "translate-x-4 opacity-0" : "translate-x-0 opacity-100"}`}>
              {current.quote}
            </blockquote>

            <div className={`group mt-10 cursor-default transition-all delay-100 duration-300 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-foreground/10 transition-all duration-300 group-hover:ring-foreground/30">
                  <img src={current.image} alt={current.author} className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{current.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {current.role}<span className="mx-2 text-foreground/20">/</span><span className="transition-colors duration-300 group-hover:text-foreground">{current.company}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              {testimonials.map((testimonial, index) => (
                <button key={testimonial.id} onClick={() => handleChange(index)} className="group relative py-4" aria-label={`View testimonial ${index + 1}`}>
                  <span className={`block h-px transition-all duration-500 ease-out ${index === active ? "w-12 bg-foreground" : "w-6 bg-foreground/20 group-hover:w-8 group-hover:bg-foreground/40"}`} />
                </button>
              ))}
            </div>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">{String(active + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}</span>
          </div>

          <div className="flex items-center gap-1">
            <button onClick={handlePrev} className="rounded-full p-2 text-foreground/40 transition-all duration-300 hover:bg-foreground/5 hover:text-foreground" aria-label="Previous testimonial"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={handleNext} className="rounded-full p-2 text-foreground/40 transition-all duration-300 hover:bg-foreground/5 hover:text-foreground" aria-label="Next testimonial"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
