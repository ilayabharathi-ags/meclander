"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { LOGOS } from "@/components/ui/logo-clouds-utils/logos";

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

export type LogoCloudSwapProps = {
  logos?: LogoEntry[];
  title?: string;
  subtitle?: string;
  className?: string;
};

const DEFAULT_LOGOS: LogoEntry[] = LOGOS.map((l) => ({
  icon: (
    <l.Icon className="h-8 w-8" style={{ color: l.color }} aria-hidden="true" />
  ),
  name: l.name,
  id: l.name,
}));

export function SkillLogoGrid({
  logos,
}: {
  logos: (LogoEntry & { featured: boolean })[];
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [paused, setPaused] = React.useState(false);
  const gridId = React.useId();
  const featured = logos.filter((logo) => logo.featured);
  const extras = logos.filter((logo) => !logo.featured).slice(0, 6);
  const rowCount = 3;
  const featuredPerRow = Math.ceil(featured.length / rowCount);
  const extrasPerRow = Math.ceil(extras.length / rowCount);
  const rows = Array.from({ length: rowCount }, (_, index) => [
    ...featured.slice(index * featuredPerRow, (index + 1) * featuredPerRow),
    ...extras.slice(index * extrasPerRow, (index + 1) * extrasPerRow),
  ]);

  return (
    <div className="mx-auto max-w-[90rem]">
      <div hidden={expanded}>
        <div className="skill-logo-marquee" data-paused={paused}>
          {rows.map((row, index) => (
            <div key={index} className="skill-logo-track">
              {[false, true].map((duplicate) => (
                <ul
                  key={String(duplicate)}
                  className="skill-logo-strip"
                  aria-hidden={duplicate || undefined}
                  aria-label={duplicate ? undefined : `Featured skills, row ${index + 1}`}
                >
                  {row.map(({ icon, name, id, featured }) => (
                    <li key={id ?? name} data-featured={featured} className="skill-logo-badge">
                      {icon}
                      <span className="skill-logo-name">{name}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          className="skill-logo-pause mx-auto mt-3 block text-sm underline"
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? "Resume scrolling" : "Pause scrolling"}
        </button>
      </div>
      <div id={gridId} hidden={!expanded}>
        <ul className="skill-logo-grid" aria-label="Technical skills">
          {logos.map(({ icon, name, id }) => (
            <li key={id ?? name} className="skill-logo-tile">
              {icon}
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        aria-controls={gridId}
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
        className="mx-auto mt-8 block rounded-full bg-[#172014] px-6 py-3 text-sm font-medium text-white hover:bg-[#35442d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527138]"
      >
        {expanded ? "Show fewer skills" : (
          <>
            <span className="sm:hidden">See {logos.length - featured.length} more skills</span>
            <span className="hidden sm:inline">Show more skills</span>
          </>
        )}
      </button>
    </div>
  );
}

function LogoItem({ logo }: { logo: LogoEntry }) {
  return (
    <div
      className="flex w-18 shrink-0 cursor-default flex-col items-center gap-2 sm:w-22.5"
    >
      <span className="flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10">
        {logo.icon}
      </span>
      {logo.name && (
        <span className="select-none whitespace-nowrap text-[10px] font-medium tracking-wide text-muted-foreground sm:text-[11px]">
          {logo.name}
        </span>
      )}
    </div>
  );
}

export default function LogoCloudSwap({
  logos = DEFAULT_LOGOS,
  title = "Trusted by the best companies",
  subtitle = "The world's most ambitious teams build with our platform.",
  className,
}: LogoCloudSwapProps) {
  return (
    <section
      className={cn("w-full bg-background px-4 py-12 sm:py-16", className)}
    >
      <header className="mx-auto mb-14 max-w-3xl text-center">
        <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950 md:text-6xl">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">{subtitle}</p>
        )}
      </header>

      <div className="mx-auto max-w-3xl">
        <div className="grid grid-cols-3 items-start justify-items-center gap-x-4 gap-y-8 md:grid-cols-6 md:gap-8">
          {logos.map((logo, i) => (
            <LogoItem
              key={logo.id ?? i}
              logo={logo}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
