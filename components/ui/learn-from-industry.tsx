import "./learn-from-industry.css";
import { placementLogos } from "@/lib/placement-logos";

// Sample profiles supplied with the reference component.
const teamMembers = [
  {
    image:
      "https://images.pexels.com/photos/16605844/pexels-photo-16605844.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Patrick Stewart",
    role: "CEO - Founder",
    logoIndex: 0,
  },
  {
    image:
      "https://images.pexels.com/photos/31112222/pexels-photo-31112222.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Alena Rosser",
    role: "Director of Content",
    logoIndex: 1,
  },
  {
    image:
      "https://images.pexels.com/photos/33261969/pexels-photo-33261969.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Fletch Skinner",
    role: "Tech Manager",
    logoIndex: 2,
  },
  {
    image:
      "https://images.pexels.com/photos/37556617/pexels-photo-37556617.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Marc Spector",
    role: "Director of Content",
    logoIndex: 3,
  },
  {
    image:
      "https://images.pexels.com/photos/36818405/pexels-photo-36818405.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Natalia Skinner",
    role: "Cnippet Researcher",
    logoIndex: 4,
  },
  {
    image:
      "https://images.pexels.com/photos/1067622/pexels-photo-1067622.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "David Kim",
    role: "Engineering Lead",
    logoIndex: 5,
  },
  {
    image:
      "https://images.pexels.com/photos/37516958/pexels-photo-37516958.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Natalia Kara",
    role: "Technology Lead",
    logoIndex: 6,
  },
];

const indianTeamMembers = [
  {
    image: "https://images.pexels.com/photos/18890945/pexels-photo-18890945.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Aditi Rao",
    role: "Product Strategist",
    logoIndex: 7,
  },
  {
    image: "https://images.pexels.com/photos/35977198/pexels-photo-35977198.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Arjun Mehta",
    role: "Business Leader",
    logoIndex: 8,
  },
  {
    image: "https://images.pexels.com/photos/7580835/pexels-photo-7580835.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Kavya Nair",
    role: "Customer Experience Lead",
    logoIndex: 9,
  },
  {
    image: "https://images.pexels.com/photos/9212726/pexels-photo-9212726.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Rohan Iyer",
    role: "Creative Technologist",
    logoIndex: 10,
  },
  {
    image: "https://images.pexels.com/photos/27086768/pexels-photo-27086768.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Meera Kapoor",
    role: "Design Director",
    logoIndex: 11,
  },
  {
    image: "https://images.pexels.com/photos/38889914/pexels-photo-38889914.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Vikram Shah",
    role: "Engineering Manager",
    logoIndex: 12,
  },
  {
    image: "https://images.pexels.com/photos/37894130/pexels-photo-37894130.jpeg?auto=compress&cs=tinysrgb&w=800",
    name: "Dev Malhotra",
    role: "Growth & Partnerships",
    logoIndex: 13,
  },
];



export default function LearnFromIndustry() {
  return (
    <section id="learn-from-industry" aria-labelledby="industry-heading" className="flex min-h-svh scroll-mt-24 flex-col justify-center overflow-hidden bg-card px-[var(--mec-page-gutter)] py-12 text-foreground md:py-16">
      <div className="mx-auto mb-14 max-w-4xl text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Industry perspective</p>
        <h2 id="industry-heading" className="text-4xl font-semibold tracking-[-0.04em] md:text-6xl">Learn from the <em className="font-normal">Industry</em></h2>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Bring real-world thinking into your learning. Explore how ideas become products, how teams solve problems and what it takes to build with purpose.
        </p>
      </div>
      <div className="industry-marquee" tabIndex={0} aria-label="Industry profiles">
        <div className="industry-marquee-track">
        {[teamMembers, indianTeamMembers].map((members, rowIndex) => (
          <div key={rowIndex} className="industry-marquee-group">
        {members.map((member) => (
          <article key={`${rowIndex}-${member.name}`} className="group relative h-[460px] w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl bg-secondary shadow-sm ring-1 ring-black/5">
            <img src={member.image} alt={member.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 px-4 pb-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-[0.7rem] bg-card p-2 shadow-md ring-1 ring-black/5">
                <img src={placementLogos[member.logoIndex].src} alt={`${placementLogos[member.logoIndex].name} logo`} loading="lazy" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0 leading-tight">
                <h3 className="truncate text-base font-semibold tracking-[-0.01em] text-white">{member.name}</h3>
                <p className="mt-0.5 truncate text-sm text-white/80">{member.role}</p>
              </div>
            </div>
          </article>
        ))}
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
