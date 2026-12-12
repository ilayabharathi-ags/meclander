import { ArrowUpRight, MoveRight, PhoneCall } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function StatsBentoSummary() {
  return (
    <section
      id="about-stats"
      aria-labelledby="about-admissions-title"
      className="border-y border-[var(--mec-border)] bg-background px-[var(--mec-page-gutter)] py-20 text-foreground lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] xl:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] xl:gap-14">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <p className="home-section-label text-[var(--mec-accent)]">Outcomes &amp; admissions</p>
          <h2 id="about-admissions-title" className="max-w-xl text-left text-balance">
            Built for engineers ready to <span className="text-[var(--lime)]">ship work that lasts.</span>
          </h2>
          <p className="max-w-[56ch] text-left text-[var(--mec-secondary-text)] text-pretty">
            MEC shifts undergraduate engineering away from passive memorization and toward live project studios, industry reviews, and portfolio-backed placement readiness from semester one.
          </p>

          <dl className="grid w-full max-w-md grid-cols-2 gap-6 border-y border-[var(--mec-border)] py-5">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                TNEA Counselling
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-[var(--mec-text)] tabular-nums">
                Code 1203
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                Degree Pathways
              </dt>
              <dd className="mt-1 text-2xl font-semibold text-[var(--mec-text)] tabular-nums">
                06 Programs
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="min-h-11 gap-3 border border-[var(--mec-border)] bg-[#10140e] px-6 text-[var(--mec-text)] hover:border-[#4b5941] hover:bg-[#171d14]"
              variant="outline"
              nativeButton={false}
              render={<a href="tel:+917002080020" aria-label="Call MEC admissions on +91 70020 80020" />}
            >
              Talk to admissions
              <PhoneCall className="size-4" aria-hidden="true" />
            </Button>
            <Button
              size="lg"
              className="min-h-11 gap-3 bg-[var(--lime)] px-6 !text-[#10120d] hover:opacity-90"
              nativeButton={false}
              render={
                <a
                  href="https://wa.me/917002080020"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Enquire now on WhatsApp"
                />
              }
            >
              Enquire now
              <MoveRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <div className="min-w-0">
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-6">
            <article className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-[#2c3625] bg-[#121710] p-7 sm:col-span-3 sm:row-span-2">
              <div className="relative">
                <span className="mb-5 inline-block rounded-full border border-[rgb(198_255_53/30%)] bg-[rgb(198_255_53/10%)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--lime)]">
                  Placement Readiness
                </span>
                <div className="text-5xl font-semibold tracking-tight text-[var(--lime)] tabular-nums md:text-6xl">
                  92%
                </div>
              </div>
              <p className="relative mt-10 max-w-xs text-left text-base leading-relaxed text-[#dbe1d4] text-pretty">
                Graduates achieve strong placement readiness through mock engineering panels, code portfolios, and paid pre-final year internships.
              </p>
            </article>

            <article className="flex min-h-40 items-center justify-between gap-4 rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-6 sm:col-span-3">
              <div>
                <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                  Hands-On Studio Learning
                </div>
                <div className="text-3xl font-semibold text-[var(--mec-text)] tabular-nums">
                  200+ Hours
                </div>
                <div className="mt-1 text-sm text-[var(--mec-secondary-text)]">
                  Applied AI &amp; product sprint labs
                </div>
              </div>
              <div aria-hidden="true" className="flex h-12 items-end gap-1.5">
                {[30, 48, 42, 65, 58, 82, 74, 96].map((height, i) => (
                  <div
                    key={i}
                    className="w-1.5 rounded-full bg-[var(--lime)]"
                    style={{ height: `${height}%`, opacity: 0.45 + i * 0.07 }}
                  />
                ))}
              </div>
            </article>

            <div className="grid grid-cols-2 gap-4 sm:col-span-3">
              <article className="flex min-h-36 flex-col justify-center rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-5">
                <div className="text-3xl font-semibold text-[var(--mec-text)] tabular-nums">50+</div>
                <div className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                  AI &amp; Dev Tools
                </div>
              </article>

              <article className="flex min-h-36 flex-col justify-center rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-5">
                <div className="text-3xl font-semibold text-[var(--mec-text)] tabular-nums">03</div>
                <div className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                  2026 Awards
                </div>
              </article>
            </div>

            <article className="flex min-h-36 flex-col justify-center rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-6 sm:col-span-3">
              <div className="text-3xl font-semibold text-[var(--lime)] tabular-nums">120+</div>
              <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--mec-secondary-text)]">
                Hiring &amp; Internship Partners
              </div>
            </article>

            <Link
              href="/contact-us?interest=Startup+and+entrepreneurship"
              className="group flex min-h-36 flex-col justify-between rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-6 transition-colors duration-150 hover:border-[rgb(198_255_53/45%)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)] sm:col-span-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-2xl font-semibold text-[var(--mec-text)]">Startup++</div>
                <ArrowUpRight
                  className="size-5 text-[var(--lime)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-2 text-sm text-[var(--mec-secondary-text)]">
                Prototype studio, founder sprints &amp; seed mentorship
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
