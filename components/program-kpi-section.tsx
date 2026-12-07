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

    const years = list.querySelectorAll('article');
    const rules = list.querySelectorAll('.program-year-overview__rule');
    const desktop = window.matchMedia('(min-width: 1024px)');

    const updateDotPath = () => {
      const origin = list.getBoundingClientRect();
      const first = rules[0].getBoundingClientRect();
      const last = rules[rules.length - 1].getBoundingClientRect();
      const left = origin.left + list.clientLeft;
      const top = origin.top + list.clientTop;

      if (desktop.matches) {
        const steps = Array.from(rules, (rule) => {
          const { top: y, right } = rule.getBoundingClientRect();
          return `V ${y - top + 0.5} H ${right - left}`;
        });
        list.style.setProperty('--year-dot-path', `path("M ${first.left - left} ${first.top - top + 0.5} ${steps.join(' ')}")`);
      } else {
        list.style.setProperty('--year-dot-path', `path("M -0.5 ${first.top - top + 0.5} V ${last.top - top + 0.5}")`);
      }
    };

    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateDotPath);
    if (resizeObserver) {
      updateDotPath();
      list.setAttribute('data-dot-ready', '');
      resizeObserver.observe(list);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-revealed', '');
        if (entry.target === years[0]) list.setAttribute('data-dot-moving', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });

    for (const year of years) observer.observe(year);
    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
    };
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
          <span className="program-year-overview__dot" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
