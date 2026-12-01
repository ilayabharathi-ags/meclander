import { LogoCloud } from "@/components/ui/logo-cloud-5";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";

const logos = LOGOS.map(({ name, Icon, color }) => ({
  alt: `${name} logo`,
  name,
  icon: <Icon className="h-8 w-8 shrink-0" style={{ color }} aria-hidden="true" />,
}));

export default function LogoCloudGridSection() {
  return (
    <section className="w-full bg-white px-[var(--mec-page-gutter)] py-24">
      <div className="w-full">
        <header className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950 md:text-6xl">
          We build results.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
          MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
        </p>
        </header>
        <LogoCloud logos={logos} className="max-w-[1400px] grid-cols-2 sm:grid-cols-5 md:grid-cols-5 xl:grid-cols-10" />
      </div>
    </section>
  );
}
