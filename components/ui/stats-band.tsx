import type { ReactNode } from "react";
import { BadgeCheck, CalendarDays, Cpu, Landmark } from "lucide-react";
import styles from "./stats-band.module.css";

type Stat = {
  value: string;
  label: string;
  detail: string;
};

type StatsBandProps = {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description: string;
  stats: readonly Stat[];
};

const trend = "M2 52 L23 49 L45 52 L67 44 L90 40 L112 34 L135 31 L159 23 L184 15 L213 6";
const histogram = [5, 18, 38, 54, 31, 21, 15, 11, 7, 5, 4, 3, 3, 2, 2, 2];
const land = "M4 10l11-4 26 1 14 7 10-1 4 7-10 4-6 8-8 3 3 7-6 1-9-10-8-3-9-12-12-1z M47 41l10-3 14 7-2 10-9 14-5-6-2-10z M59 4l17-3 11 4-7 9-13 1z M91 20l9-6 12 1 9-6 20 2 9-7 24 2 15 4 18-1-3 10-13 7-5 8-10 1-7 11-9-1-7-10-11-1-6 9-7-2-8-11-8 1-3-5-9 2z M96 30l17-3 11 7-4 11-8 12-8-5-3-13-7-4z M174 48l12-6 13 4 4 9-9 5-15-2z M204 61l5-4 2 3-4 4z";

const secondRowIcons = [CalendarDays, Cpu, Landmark, BadgeCheck];

function StatGraphic({ index, id }: { index: number; id: string }) {
  const Icon = secondRowIcons[index - 4];
  const dotsId = `${id}-map-dots`;

  if (Icon) {
    return (
      <svg viewBox="0 0 216 72" aria-hidden="true" focusable="false">
        <Icon x={2} y={8} width={52} height={52} strokeWidth={1.15} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 216 72" aria-hidden="true" focusable="false">
      {index === 0 && (
        <>
          <path d={`${trend} V58 H2 Z`} fill="currentColor" opacity=".12" />
          <path d={trend} fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="213" cy="6" r="3" fill="currentColor" />
        </>
      )}
      {index === 1 &&
        Array.from({ length: 72 }, (_, tick) => {
          const short = tick === 41;
          return <rect key={tick} x={tick * 3} y={short ? 44 : 25} width="1.3" height={short ? 14 : 33} fill="currentColor" opacity={short || tick === 18 ? 1 : .4} />;
        })}
      {index === 2 &&
        histogram.map((height, bar) => (
          <rect key={bar} x={bar * 13.5} y={58 - height} width="10" height={height} rx=".6" fill="currentColor" opacity={bar < 4 ? .9 : .4} />
        ))}
      {index === 3 && (
        <>
          <defs>
            <pattern id={dotsId} width="2.5" height="2.5" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".7" fill="currentColor" opacity=".62" />
            </pattern>
          </defs>
          <path d={land} fill={`url(#${dotsId})`} />
          {[[32, 27], [45, 33], [64, 52], [102, 20], [113, 38], [143, 35], [170, 33], [189, 52]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.15" fill="currentColor" />
          ))}
        </>
      )}
    </svg>
  );
}

export default function StatsBand({ id, eyebrow, title, description, stats }: StatsBandProps) {
  const titleId = `${id}-title`;

  return (
    <section id={id} className={styles.band} aria-labelledby={titleId}>
      <div className="mec-container">
        <header className={styles.header}>
          {eyebrow && <p className="ab-eyebrow">{eyebrow}</p>}
          <h2 id={titleId}>{title}</h2>
          <p>{description}</p>
        </header>
        <dl className={styles.grid}>
          {stats.map(({ label, value, detail }, index) => (
            <div className={styles.stat} key={label}>
              <dt>{label}</dt>
              <dd className={styles.value}>{value}</dd>
              <dd className={styles.detail}>{detail}</dd>
              <dd className={styles.mark} aria-hidden="true"><StatGraphic id={`${id}-${index}`} index={index} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
