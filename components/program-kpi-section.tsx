'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import type { Program } from '@/lib/programs';
import './program-kpi-section.css';

/**
 * Four-year stepped roadmap showing Year 01-04 progression and tracing milestone dot.
 */
export default function ProgramYearOverview({
  program,
  embedded = false,
}: {
  program: Program;
  embedded?: boolean;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const yearsRef = useRef<HTMLDivElement>(null);
  const setRootRef = (node: HTMLElement | null) => {
    sectionRef.current = node;
  };

  useEffect(() => {
    const section = sectionRef.current;
    const list = yearsRef.current;
    if (!section || !list || typeof IntersectionObserver === 'undefined') return;

    section.setAttribute('data-anim-ready', '');

    const years = list.querySelectorAll('article');
    const rules = list.querySelectorAll('.program-year-overview__rule');
    const desktop = window.matchMedia('(min-width: 1024px)');

    const getRuleBox = (rule: Element) => {
      let el: HTMLElement | null = rule as HTMLElement;
      let x = 0;
      let y = 0;
      while (el && el !== list) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      return { left: x, top: y, width: (rule as HTMLElement).offsetWidth };
    };

    const updateDotPath = () => {
      const first = getRuleBox(rules[0]);
      const last = getRuleBox(rules[rules.length - 1]);

      if (desktop.matches) {
        const steps = Array.from(rules, (rule) => {
          const { left: x, top: y, width } = getRuleBox(rule);
          return `V ${y + 0.5} H ${x + width}`;
        });
        list.style.setProperty('--year-dot-path', `path("M ${first.left} ${first.top + 0.5} ${steps.join(' ')}")`);
      } else {
        list.style.setProperty('--year-dot-path', `path("M -0.5 ${first.top + 0.5} V ${last.top + 0.5}")`);
      }
    };

    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateDotPath);
    if (resizeObserver) {
      updateDotPath();
      list.setAttribute('data-dot-ready', '');
      resizeObserver.observe(list);
    }

    const revealYears = () => {
      list.setAttribute('data-revealed', '');
      list.setAttribute('data-dot-moving', '');
      for (const year of years) year.setAttribute('data-revealed', '');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (entry.target === list) {
            revealYears();
            observer.unobserve(list);
          } else {
            entry.target.setAttribute('data-revealed', '');
            if (entry.target === years[0]) list.setAttribute('data-dot-moving', '');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 },
    );

    if (desktop.matches) {
      observer.observe(list);
    } else {
      for (const year of years) observer.observe(year);
    }

    return () => {
      observer.disconnect();
      resizeObserver?.disconnect();
    };
  }, [program.slug]);

  const content = (
    <div className="mec-container program-year-overview__inner">
      <h2 id="program-year-title" className="sr-only">
        Four-Year Curriculum Overview
      </h2>

      <div ref={yearsRef} className="program-year-overview__list">
        {program.curriculum.map(({ title, description }, index) => (
          <article
            key={title}
            id={`program-year-${String(index + 1).padStart(2, '0')}`}
            className="program-year-overview__year"
            style={{ '--year-index': index } as CSSProperties}
          >
            <div className="program-year-overview__index">
              <p className="program-year-overview__label">
                Year<span className="sr-only"> {index + 1}</span>
              </p>
              <span className="program-year-overview__number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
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
  );

  if (embedded) {
    return (
      <div
        ref={setRootRef}
        className="program-year-overview program-year-overview--embedded"
      >
        {content}
      </div>
    );
  }

  return (
    <section ref={setRootRef} className="program-year-overview mec-wide-layout" aria-labelledby="program-year-title">
      {content}
    </section>
  );
}
