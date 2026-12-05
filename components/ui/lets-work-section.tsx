import AboutJobListings from "@/components/about-job-listings";

export function LetsWorkTogether() {
  return (
    <section id="lets-work-together" aria-labelledby="lets-work-heading" className="flex min-h-screen items-center justify-center bg-background px-[var(--mec-page-gutter)] py-24 text-foreground">
      <div className="flex w-full max-w-3xl flex-col items-center gap-10 text-center md:gap-12">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-muted-foreground sm:text-sm">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Ideas. Questions. Possibilities.
        </p>
        <h2 id="lets-work-heading" className="text-5xl font-light leading-[1.1] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="block">Let’s work</span>
          <span className="block text-neutral-400">together</span>
        </h2>
        <AboutJobListings />
        <div className="flex flex-col items-center gap-4">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">Have an idea, a question or a collaboration in mind? Let’s explore what we can build together.</p>
          <span className="text-xs uppercase tracking-widest text-neutral-400">Madras Engineering College</span>
        </div>
      </div>
    </section>
  );
}
