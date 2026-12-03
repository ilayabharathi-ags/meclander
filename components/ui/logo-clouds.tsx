"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

export function SkillLogoMarquee({ logos, rowCount, animated = true, label = "Skills", showNames = true }: { label?: string; showNames?: boolean; logos: LogoEntry[]; rowCount: number; animated?: boolean }) {
  const rows = Array.from({ length: rowCount }, (_, row) =>
    logos.filter((_, index) => index % rowCount === row),
  );

  const viewport = React.useRef<HTMLDivElement>(null);
  const viewportId = React.useId();
  const scroll = (direction: number) => {
    const area = viewport.current;
    if (area) area.scrollBy({ left: direction * area.clientWidth * 0.8, behavior: "auto" });
  };

  const tracks = (
    <div id={viewportId} ref={viewport} className="skill-logo-marquee">
      {rows.map((row, index) => (
        <div key={index} className="skill-logo-track">
          {(animated ? [false, true] : [false]).map((duplicate) => (
            <ul
              key={String(duplicate)}
              className="skill-logo-strip"
              aria-hidden={duplicate || undefined}
              aria-label={duplicate ? undefined : `${label}, row ${index + 1}`}
            >
              {row.map(({ icon, name, id }) => (
                <li key={id ?? name} className="skill-logo-badge">
                  {icon}
                  {showNames && <span className="skill-logo-name">{name}</span>}
                </li>
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );

  if (animated) return tracks;

  return (
    <div>
      {tracks}
      <div className="skill-logo-controls">
        <button type="button" aria-label={`Scroll ${label.toLowerCase()} left`} aria-controls={viewportId} onClick={() => scroll(-1)}>
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`Scroll ${label.toLowerCase()} right`} aria-controls={viewportId} onClick={() => scroll(1)}>
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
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
