type CareerNextStepCtaProps = {
  programsHref?: string;
  admissionsHref?: string;
  headingId?: string;
  landmarkLabel?: string;
  className?: string;
};

/**
 * Shared lime CTA banner bridging the dark page surface into the light footer.
 */
export default function CareerNextStepCta({
  programsHref = '#program-stack-title',
  admissionsHref = '/contact-us?interest=Admissions',
  headingId = 'career-next-step',
  landmarkLabel,
  className = '',
}: CareerNextStepCtaProps) {
  return (
    <section
      aria-label={landmarkLabel}
      aria-labelledby={landmarkLabel ? undefined : headingId}
      className={`career-next-step-section bg-[linear-gradient(to_bottom,var(--mec-background)_0_52%,#fff_52%_100%)] px-[var(--mec-page-gutter)] py-[var(--section-padding)] ${className}`}
    >
      <div className="relative isolate mx-auto flex min-h-64 max-w-[100rem] items-end overflow-hidden rounded-3xl bg-[var(--career-next-step-bg,var(--lime))] px-7 py-9 text-black sm:px-12 md:min-h-80 md:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 overflow-hidden text-[#172419]/20 md:block"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-30 [mask-image:linear-gradient(to_right,transparent,black)]" />
          <div className="absolute left-[10%] top-[35%] size-40 rounded-full border border-current lg:size-52" />
          <div className="absolute left-[36%] top-[10%] h-72 w-32 rotate-[32deg] rounded-3xl border border-current lg:w-44" />
          <div className="absolute right-[12%] top-[32%] size-20 rotate-45 rounded-2xl border border-current lg:size-28" />
        </div>
        <div className="relative max-w-xl md:w-3/5">
          <h2 id={headingId} className="text-balance text-black">
            Ready to build what comes next?
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              className="inline-flex min-h-11 items-center rounded-lg bg-[#172419] px-5 !text-white transition-colors hover:bg-[#304330] focus-visible:outline-2 focus-visible:outline-offset-4"
              href={programsHref}
            >
              Explore programs
            </a>
            <a
              className="inline-flex min-h-11 items-center text-black underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
              href={admissionsHref}
            >
              Talk to admissions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
