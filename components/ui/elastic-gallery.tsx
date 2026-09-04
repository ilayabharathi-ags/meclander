"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

interface ElasticItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
}

const items: ElasticItem[] = [
  { id: "01", title: "Student Life", category: "Community", src: "/student-1.png", alt: "Students collaborating at MEC" },
  { id: "02", title: "Campus Culture", category: "Life at MEC", src: "/student-4.png", alt: "MEC campus experience" },
  { id: "03", title: "Build Together", category: "Projects", src: "/student-7.png", alt: "MEC students building a project together" },
  { id: "04", title: "Industry Ready", category: "Experience", src: "/student-9.png", alt: "MEC student preparing for industry" },
  { id: "05", title: "Future Leaders", category: "Outcomes", src: "/student-10.png", alt: "MEC student success" },
];

function ElasticGallery() {
  const [activeId, setActiveId] = useState("03");

  return (
    <section className="w-full bg-white px-[var(--mec-page-gutter)] py-24 font-sans text-neutral-950">
      <header className="mx-auto mb-12 max-w-5xl text-center md:mb-16">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">Life at MEC</p>
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-6xl">Explore the experience.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">From the classroom to campus culture, discover the moments that shape an MEC engineer.</p>
      </header>

      <div className="mx-auto flex h-[580px] w-full max-w-7xl flex-col gap-2 md:h-[620px] md:flex-row md:gap-4">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <article
              key={item.id}
              tabIndex={0}
              role="button"
              aria-expanded={active}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveId(item.id);
                }
              }}
              className={cn(
                "group relative cursor-pointer overflow-hidden rounded-2xl bg-neutral-950 outline-none ring-lime-300 transition-[flex,filter] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] focus-visible:ring-4",
                active ? "flex-[4] brightness-100" : "flex-[1] brightness-50 hover:brightness-75",
              )}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={cn("absolute inset-0 size-full object-cover object-top transition-transform duration-1000", active ? "scale-100" : "scale-110")}
              />
              <div className={cn("absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500", active ? "opacity-100" : "opacity-30")} />

              <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-8">
                <div className={cn("flex flex-col gap-2 transition-all duration-500", active ? "translate-y-0 opacity-100 delay-200" : "translate-y-12 opacity-0")}>
                  <span className="w-fit rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-md md:text-xs">{item.category}</span>
                  <h3 className="text-2xl font-black uppercase leading-none text-white md:text-5xl">{item.title}</h3>
                  <span className="mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 md:mt-4 md:text-sm">Explore story <ArrowUpRight className="size-4" /></span>
                </div>

                <div className={cn("absolute bottom-4 left-1/2 -translate-x-1/2 transition-all duration-500 md:bottom-8", active ? "scale-50 opacity-0" : "opacity-100 delay-500")}>
                  <span className="hidden whitespace-nowrap text-xl font-bold uppercase tracking-widest text-white [writing-mode:vertical-rl] md:block">{item.title}</span>
                  <span className="text-xs font-bold text-white md:hidden">{item.id}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export { ElasticGallery };
