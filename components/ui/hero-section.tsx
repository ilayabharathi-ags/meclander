'use client';

import { ArrowRight, Download } from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-24 text-sm text-[#050040]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(5, 0, 64, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(5, 0, 64, 0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black,transparent)]" />
      <div className="mx-auto flex w-max max-w-full items-center gap-2 rounded-full border border-slate-300 px-4 py-2 hover:border-slate-400/70">
        <span>New announcement on your inbox</span>
        <a href="#apply" className="flex items-center gap-1 font-semibold">
          <span>Read more</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>

      <h2 className="mx-auto mt-8 max-w-[850px] text-center text-4xl font-semibold tracking-[-0.04em] md:text-6xl">
        Build apps faster with ui components
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-center text-sm md:text-base">
        Build sleek, consistent UIs without wrestling with design systems, our components handle the heavy lifting so you can ship faster.
      </p>

      <div className="mx-auto mt-6 flex w-full flex-wrap items-center justify-center gap-3">
        <a href="#apply" className="mec-hero-apply">
          Apply Now <ArrowRight />
        </a>
        <a href="#brochure" className="mec-hero-brochure">
          <Download /> Download Brochure
        </a>
      </div>
    </section>
  );
}
