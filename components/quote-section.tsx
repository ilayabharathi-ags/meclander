import DotPattern from '@/components/ui/dot-pattern-1';

export function QuoteSection() {
  return (
    <section className="flex min-h-[100svh] items-center bg-[#0a0a09] px-5 py-16 text-white sm:px-8 sm:py-24">
      <div className="relative mx-auto flex max-w-7xl flex-col items-center border border-[#8eae2d]">
        <DotPattern width={7} height={7} className="text-[#caff3d]/20" />

        <span className="absolute -left-1.5 -top-1.5 h-3 w-3 bg-[#caff3d] ring-1 ring-[#8eae2d]" />
        <span className="absolute -bottom-1.5 -left-1.5 h-3 w-3 bg-[#caff3d] ring-1 ring-[#8eae2d]" />
        <span className="absolute -right-1.5 -top-1.5 h-3 w-3 bg-[#caff3d] ring-1 ring-[#8eae2d]" />
        <span className="absolute -bottom-1.5 -right-1.5 h-3 w-3 bg-[#caff3d] ring-1 ring-[#8eae2d]" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-14 sm:px-10 sm:py-20 lg:py-24">
          <p className="mb-5 text-xs font-black uppercase tracking-[.18em] text-[#668000] sm:text-base">We believe</p>
          <div className="text-[clamp(46px,5.4vw,78px)] font-extrabold leading-[.96] tracking-[-.055em]">
            <div className="flex flex-wrap gap-x-[.16em]"><strong>“Engineering should be</strong><span>learned</span></div>
            <div className="flex flex-wrap gap-x-[.16em]"><span>by building,</span><strong>because real</strong></div>
            <div className="flex flex-wrap gap-x-[.16em]"><span>problems</span><strong>create stronger</strong></div>
            <strong>engineers.”</strong>
          </div>
          <div className="mt-10 flex items-center gap-4 border-t border-white/20 pt-5">
            <span className="h-3 w-3 rounded-full bg-[#caff3d] ring-1 ring-[#8eae2d]" />
            <p className="text-sm font-black uppercase tracking-[.1em]">The MEC learning philosophy</p>
          </div>
        </div>
      </div>
    </section>
  );
}
