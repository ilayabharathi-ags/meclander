import { sitePath } from '@/lib/site-path';
const features = [
  {
    title: "Project-based learning",
    description: "Turn concepts into working systems through ambitious builds, critiques and real product milestones.",
    image: sitePath("/student-3.png"),
    alt: "MEC students collaborating on a project",
  },
  {
    title: "Industry mentorship",
    description: "Learn engineering judgement and modern delivery practices with guidance from experienced practitioners.",
    image: sitePath("/student-6.png"),
    alt: "MEC student learning with industry guidance",
  },
  {
    title: "Paid work experience",
    description: "Complete three paid internships and a twelve-month residency before you graduate from the program.",
    image: sitePath("/student-9.png"),
    alt: "MEC student preparing for professional work",
  },
];

export default function FeatureSections() {
  return (
    <section className="w-full bg-white px-[var(--mec-page-gutter)] py-24 text-neutral-950">
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-3 uppercase text-neutral-600">The MEC experience</p>
        <h2 className="">Built for learning that lasts.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-neutral-600">A degree experience designed around building, feedback and meaningful time inside real engineering teams.</p>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
        {features.map((feature) => (
          <article key={feature.title} className="group transition duration-300 hover:-translate-y-1">
            <div className="overflow-hidden rounded-2xl bg-neutral-100">
              <img src={feature.image} alt={feature.alt} loading="lazy" className="aspect-[4/3] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
            </div>
            <h3 className="mt-5 text-neutral-950">{feature.title}</h3>
            <p className="mt-2 text-neutral-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
