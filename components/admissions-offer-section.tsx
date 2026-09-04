import { ArrowDown, ArrowRight } from 'lucide-react';

export function AdmissionsOfferSection() {
  return (
    <section className="flex min-h-[100svh] items-center overflow-hidden bg-[linear-gradient(135deg,#f28a00,#ff6500)] px-4 py-12 sm:px-8 lg:px-12">
      <div className="relative mx-auto min-h-[78svh] w-full max-w-[1540px] overflow-hidden rounded-[18px] bg-white shadow-[0_35px_65px_rgba(38,19,0,.42)]">
        <div className="flex h-24 items-center justify-between px-7 sm:px-14">
          <div className="flex items-center gap-5">
            <span className="flex flex-col gap-2"><i className="block h-0.5 w-8 bg-black" /><i className="block h-0.5 w-4 bg-black" /></span>
            <span className="text-[10px] font-black uppercase tracking-[.3em]">Admissions</span>
          </div>
          <div className="flex items-center gap-5"><strong className="text-sm uppercase tracking-[.26em]">MEC</strong><span className="relative h-7 w-12"><i className="absolute left-0 top-0 h-5 w-8 bg-[#caff3d]" /><i className="absolute bottom-0 right-0 h-5 w-8 bg-[#ff5d52]" /></span></div>
        </div>

        <div className="relative grid min-h-[calc(78svh-96px)] grid-cols-1 lg:grid-cols-[38%_62%]">
          <div className="relative z-20 flex flex-col justify-center px-8 py-12 sm:px-16 lg:px-[10%]">
            <p className="max-w-xs text-5xl font-black leading-[1.05] tracking-[-.055em] sm:text-6xl">Potential,<br />rewarded.</p>
            <a href="#scholarships" className="mt-16 inline-flex w-fit items-center gap-7 text-[10px] font-black uppercase tracking-[.26em]">Learn more <ArrowDown className="h-4 w-4" /></a>
          </div>

          <div className="relative min-h-[540px] lg:min-h-0">
            <div className="absolute bottom-0 right-0 h-[68%] w-[68%] overflow-hidden">
              <img src="/hero-poster.webp" alt="MEC students celebrating together" className="h-full w-full object-cover object-[68%_center]" />
              <div className="absolute inset-0 bg-black/10" />
              <ArrowRight className="absolute right-8 top-8 h-12 w-12 text-white" strokeWidth={1.4} />
            </div>

            <div className="absolute left-0 top-[8%] z-10 flex h-[72%] w-[76%] flex-col justify-between overflow-hidden bg-[linear-gradient(145deg,#ff6b00,#ff7900)] p-8 text-white shadow-[0_22px_40px_rgba(104,42,0,.22)] sm:p-12">
              <div className="flex items-start justify-center">
                <span className="text-[clamp(7rem,13vw,13rem)] font-semibold leading-none tracking-[-.09em]">100</span><span className="mt-5 text-5xl font-light">%</span>
              </div>
              <p className="mx-auto text-center text-2xl font-black uppercase leading-tight tracking-[.24em] sm:text-3xl">Scholarships.<br />For talent.</p>
              <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-[.25em]"><span>Apply for 2026</span><a href="#apply" className="inline-flex items-center gap-3">Apply now <ArrowRight className="h-4 w-4" /></a></div>
              <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-36 w-full opacity-25" viewBox="0 0 800 150" fill="none"><path d="M0 110C120 15 230 160 355 65C480-30 585 150 800 40" stroke="white" strokeDasharray="3 8" /><path d="M0 125C165 50 265 145 410 85C555 25 660 118 800 72" stroke="white" strokeDasharray="3 8" /></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
