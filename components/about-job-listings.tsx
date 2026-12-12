import Link from "next/link";
import { ArrowUpRight, Building2, Compass, GraduationCap, Rocket } from "lucide-react";

const pathways = [
  {
    title: "B.E. & B.Tech. Admissions",
    meta: "TNEA Code 1203 · Anna University",
    description:
      "Discuss eligibility, branch selection across six engineering programs, scholarship options, and counselling dates.",
    action: "Enquire for admissions",
    href: "/contact-us?interest=Admissions",
    icon: GraduationCap,
  },
  {
    title: "Guided Campus Visit & Lab Tour",
    meta: "Tambaram Road, Vellarai · Chennai 602105",
    description:
      "Meet department faculty, explore AI studio labs and residential hostels, and ask questions in person with your family.",
    action: "Plan a campus visit",
    href: "/contact-us#campus-location-heading",
    icon: Building2,
  },
  {
    title: "Industry Briefs & Campus Recruitment",
    meta: "Internships · Capstone Juries · Placements",
    description:
      "Partner with MEC to mentor student engineering squads, evaluate demo day builds, or recruit graduating cohorts.",
    action: "Partner with placements",
    href: "/contact-us?interest=Placements",
    icon: Compass,
  },
  {
    title: "Startup++ Venture & Research Studio",
    meta: "Student Founders · Product Sprints",
    description:
      "Explore how student founders validate prototypes, pitch to industry panels, and ship early products from campus.",
    action: "Ask about Startup++",
    href: "/contact-us?interest=Startup+and+entrepreneurship",
    icon: Rocket,
  },
];

export default function AboutJobListings() {
  return (
    <div className="w-full max-w-4xl text-left">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--mec-secondary-text)]">
        Ways to engage with MEC
      </p>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {pathways.map(({ title, meta, description, action, href, icon: Icon }) => (
          <li key={title}>
            <Link
              href={href}
              className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-[var(--mec-border)] bg-[#0f130d] p-6 transition-colors duration-150 hover:border-[rgb(198_255_53/50%)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--lime)]"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex size-10 items-center justify-center rounded-xl border border-[rgb(198_255_53/28%)] bg-[#171d14] text-[var(--lime)]"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-[var(--mec-secondary-text)]">
                    {meta}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[var(--mec-text)]">{title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--mec-secondary-text)] text-pretty">
                  {description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lime)]">
                {action}
                <ArrowUpRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
