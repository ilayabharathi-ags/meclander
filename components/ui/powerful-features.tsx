import { placementLogos } from "@/lib/placement-logos";

const features = [
  {
    title: "Feedback analyser",
    image: "https://cdn.21st.dev/assets/mirror/be/be1b2e97582f627f0b12c78b4659a78dd89731065529b2d92f1d6aa7c7906c14.png",
  },
  {
    title: "User management",
    image: "https://cdn.21st.dev/assets/mirror/b6/b6e8f44114cb6b12a5b19ef51876a8217c76fe1fcf014b3251a004377453f29a.png",
  },
  {
    title: "Better invoicing",
    image: "https://cdn.21st.dev/assets/mirror/48/48f0b980c99986438bdcc25df7482983be83095e483abe5d525595a6290ffd6e.png",
  },
  {
    title: "Progress insights",
    description: "Track your milestones and discover new opportunities with a simple overview of your progress.",
    image: "https://cdn.21st.dev/assets/mirror/48/48f0b980c99986438bdcc25df7482983be83095e483abe5d525595a6290ffd6e.png",
  },
];

export default function FeatureSections() {
  return (
    <section className="w-full bg-white px-[var(--mec-page-gutter)] py-16 text-neutral-950" aria-labelledby="powerful-features-heading">
      <div className="mx-auto mb-12 max-w-5xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">Employment Readiness Program</p>
        <h2 id="powerful-features-heading" className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">We don&apos;t just talk.</h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg">
          MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
        </p>
      </div>
      <div className="grid w-full grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {features.map((feature) => (
          <div key={feature.title} className="w-full transition duration-300 hover:-translate-y-0.5">
            <img className="w-full rounded-xl" src={feature.image} alt={`${feature.title} interface preview`} loading="lazy" />
            <h3 className="mt-4 text-base font-semibold text-slate-700">{feature.title}</h3>
            <p className="mt-1 text-sm text-slate-600">
              {feature.description ?? "Get instant insights into your finances with live dashboards."}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-16 w-full">
        <h3 className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">Placement Assisted Program</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {placementLogos.map((logo) => (
            <div key={logo.src} className="flex h-24 items-center justify-center rounded-xl border border-neutral-100 bg-white p-5">
              <img src={logo.src} alt={logo.name} loading="lazy" className="max-h-12 w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
