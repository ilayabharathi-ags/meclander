'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import type { Program } from '@/lib/programs';
import './program-kpi-section.css';

export default function ProgramYearOverview({
  program,
  heading,
}: {
  program: Program;
  heading?: ReactNode;
}) {
  const yearsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = yearsRef.current;
    if (!list || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });

    for (const year of list.children) observer.observe(year);
    return () => observer.disconnect();
  }, [program.slug]);

  return (
    <section className="program-year-overview" aria-labelledby="program-year-title">
      <div className="mec-container program-year-overview__inner">
        <h2 id="program-year-title" className="program-year-overview__heading">
          {heading ?? <>Four Years of <em>{program.title}</em></>}
        </h2>

        <div ref={yearsRef} className="program-year-overview__list">
          {program.curriculum.map(({ title, description }, index) => (
            <article key={title} className="program-year-overview__year">
              <div className="program-year-overview__index">
                <span className="program-year-overview__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="program-year-overview__label">Year {index + 1}</p>
              </div>
              <div className="program-year-overview__rule" aria-hidden="true" />
              <div className="program-year-overview__body">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
