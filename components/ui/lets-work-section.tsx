import AboutJobListings from "@/components/about-job-listings";

export function LetsWorkTogether() {
  return (
    <section
      id="lets-work-together"
      aria-labelledby="lets-work-heading"
      className="flex items-center justify-center bg-[#080a07] px-[var(--mec-page-gutter)] py-20 text-foreground md:py-28"
    >
      <div className="flex w-full max-w-5xl flex-col items-center gap-10 text-center md:gap-12">
        <div className="flex flex-col items-center gap-4">
          <p className="home-section-label text-[var(--mec-accent)]">
            Admissions · Industry · Campus Visits
          </p>
          <h2 id="lets-work-heading" className="text-[var(--mec-text)] text-balance">
            Let&apos;s build <span className="text-[var(--lime)]">together</span>
          </h2>
          <p className="max-w-2xl text-[var(--mec-secondary-text)] text-pretty">
            Whether you are exploring undergraduate engineering, scheduling a campus tour with your family, or collaborating on industry hiring and live briefs, here is where to begin.
          </p>
        </div>

        <AboutJobListings />

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[var(--mec-border)] pt-6 text-sm text-[var(--mec-secondary-text)]">
          <span>Tambaram Road, Vellarai, Chennai – 602105</span>
          <span aria-hidden="true">·</span>
          <a
            href="tel:+917002080020"
            className="font-semibold text-[var(--mec-text)] underline-offset-4 hover:underline"
          >
            +91 70020 80020
          </a>
        </div>
      </div>
    </section>
  );
}
