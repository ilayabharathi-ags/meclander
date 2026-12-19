"use client";
import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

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
          <ChevronLeft data-icon-size="default" aria-hidden="true" />
        </button>
        <button type="button" aria-label={`Scroll ${label.toLowerCase()} right`} aria-controls={viewportId} onClick={() => scroll(1)}>
          <ChevronRight data-icon-size="default" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
