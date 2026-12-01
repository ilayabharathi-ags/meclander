import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StatsBentoSummary() {
  return (
    <section id="about-stats" aria-labelledby="about-admissions-title" className="bg-white px-[var(--mec-page-gutter)] py-20 text-neutral-950 lg:py-32">
      <div className="mx-auto grid w-full grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] xl:grid-cols-[minmax(0,36rem)_minmax(0,1fr)] xl:gap-10">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <h2 id="about-admissions-title" className="max-w-xl text-left text-5xl font-normal leading-[1.05] tracking-tighter md:text-7xl lg:text-6xl xl:text-7xl">
            Build what&apos;s next with AI.
          </h2>
          <p className="max-w-lg text-left text-xl leading-relaxed tracking-tight text-neutral-600">
            MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-11 gap-4 px-6" variant="outline" nativeButton={false} render={<a href="tel:+917002080020" aria-label="Talk to admissions" />}>
              Talk to admissions <PhoneCall className="size-4" aria-hidden="true" />
            </Button>
            <Button size="lg" className="h-11 gap-4 bg-[var(--lime)] px-6 text-neutral-950 hover:bg-[#b9f02c]" nativeButton={false} render={<a href="https://wa.me/917002080020" aria-label="Enquire now" />}>
              Enquire now <MoveRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="min-w-0">
      <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-6">
        <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl bg-[#171914] p-8 sm:col-span-3 sm:row-span-2 xl:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,#808080_0px_1px,transparent_1px_10px)] opacity-30 mask-[radial-gradient(ellipse_80%_50%_at_100%_0%,#000_70%,transparent_110%)]" />
          <div className="relative"><span className="mb-6 inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/70">Market Share</span><h3 className="text-6xl tracking-tighter text-white">64%</h3></div>
          <p className="relative mt-12 max-w-xs text-sm leading-relaxed text-white/70">Dominating the cloud-native infrastructure market for venture-backed startups.</p>
        </div>
        <div className="flex min-h-40 items-center justify-between gap-4 rounded-3xl border border-neutral-200 bg-neutral-100 p-5 sm:col-span-3">
          <div><p className="mb-1 text-xs font-semibold uppercase tracking-widest text-neutral-500">Growth</p><p className="text-3xl text-neutral-950">+240%</p></div>
          <div aria-hidden="true" className="flex h-8 items-end gap-1">{[10,20,40,30,60,50,80,70,90,100,110].map((height,i)=><div key={i} className="w-1.5 rounded-full bg-neutral-950" style={{height:`${height}%`}} />)}</div>
        </div>
        <div className="flex min-h-36 flex-col justify-center rounded-3xl border border-neutral-200 bg-white p-3 text-center sm:col-span-1"><p className="text-2xl text-neutral-950">12</p><p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">Awards</p></div>
        <div className="flex min-h-36 items-center gap-3 rounded-3xl bg-neutral-100 p-4 sm:col-span-2"><div aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-2xl font-semibold text-neutral-950 shadow-sm">★</div><div><p className="text-sm leading-none text-neutral-950">4.9 / 5.0</p><p className="mt-1 text-xs font-semibold text-neutral-500">G2 Peer Reviews</p></div></div>
        <div className="flex min-h-36 flex-col justify-center rounded-3xl bg-[var(--lime)] p-6 sm:col-span-3">
          <p className="text-4xl tracking-tight text-neutral-950">64+</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-neutral-700">Industry-aligned projects</p>
        </div>
        <div className="flex min-h-36 flex-col justify-center rounded-3xl border border-neutral-200 bg-white p-6 sm:col-span-3">
          <p className="text-4xl tracking-tight text-neutral-950">6</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-neutral-500">Engineering pathways</p>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
}
