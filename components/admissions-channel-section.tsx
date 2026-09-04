import CategoryBarChart from "@/components/ui/category-bar-chart";

export function AdmissionsChannelSection() {
  return (
    <section className="flex min-h-[100svh] items-center bg-[#f5f4ef] px-[var(--mec-page-gutter)] py-16" aria-labelledby="channel-title">
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-black uppercase tracking-[.16em] text-[#77766f]">Community reach</p>
          <h2 id="channel-title" className="mt-4 text-[clamp(3rem,6vw,6.8rem)] font-black leading-[.86] tracking-[-.07em] text-[#11110f]">
            How students<br />find MEC.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-6 text-[#67675f]">Explore the weekly and monthly mix of channels connecting future engineers with the college.</p>
        </div>
        <CategoryBarChart />
      </div>
    </section>
  );
}
