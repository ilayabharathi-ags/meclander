'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import './tideline-cta-utils/tideline-cta.css';

type Props = {
  eyebrow?: string;
  headline: ReactNode;
  sub?: ReactNode;
  action: string;
  href?: string;
  taken?: number;
  details?: string[];
  theme?: 'paper' | 'night';
  motion?: 'full' | 'reduced';
  className?: string;
};

export function TidelineCta({ eyebrow, headline, sub, action, href = "#", taken, details = [], theme = "night", motion = "full", className = "" }: Props) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.35) return;
      setSeen(true);
      observer.disconnect();
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = root.current;
    const line = section?.querySelector('[data-tideline-stop]');
    if (!section || !line || taken !== undefined) return;

    const measure = () => {
      const bounds = line.getBoundingClientRect();
      const frame = section.getBoundingClientRect();
      const level = (bounds.top - frame.top + bounds.height * 0.45) / frame.height;
      section.style.setProperty('--tlc-target', `${level * 100}%`);
    };

    measure();
    void document.fonts?.ready.then(measure);
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    observer.observe(section.firstElementChild!);
    return () => observer.disconnect();
  }, [taken]);

  const occupancy = taken !== undefined && Number.isFinite(taken)
    ? Math.min(1, Math.max(0, taken))
    : undefined;

  const copy = (decorative = false) => (
    <div className="tlc-copy">
      {eyebrow && <p className="tlc-eyebrow">{eyebrow}</p>}
      <h2 id={decorative ? undefined : 'tideline-heading'}>{headline}</h2>
      {sub && <p className="tlc-description">{sub}</p>}
      {occupancy !== undefined && <p className="tlc-description">{Math.round(occupancy * 100)}% of seats taken</p>}
      {details.length > 0 && <ul className="tlc-details">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
    </div>
  );

  return (
    <section ref={root} className={`tlc tlc--${theme} ${className}`} data-motion={motion} data-seen={seen}
      style={{ '--tlc-target': occupancy === undefined ? '29%' : `${(1 - occupancy) * 100}%` } as CSSProperties} aria-labelledby="tideline-heading">
      {copy()}
      <div className="tlc-water tlc-water-back" aria-hidden="true" />
      <div className="tlc-water" aria-hidden="true" inert>{copy(true)}</div>
      <a className="tlc-action" href={href}>{action}<ArrowRight data-icon-size="default" aria-hidden="true" /></a>
    </section>
  );
}

export default TidelineCta;
