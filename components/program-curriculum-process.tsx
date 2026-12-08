'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Program } from '@/lib/programs';
import './program-curriculum-process.css';

const yearMeta = [
  { stage: 'Foundations', semesters: 'Semesters 01 – 02' },
  { stage: 'Systems & Data', semesters: 'Semesters 03 – 04' },
  { stage: 'Specialisation', semesters: 'Semesters 05 – 06' },
  { stage: 'Industry & Launch', semesters: 'Semesters 07 – 08' },
] as const;

export default function ProgramCurriculumProcess({
  program,
  ctaHref,
}: {
  program: Program;
  ctaHref: string;
}) {
  const [activeYear, setActiveYear] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    section.setAttribute('data-anim-ready', '');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.setAttribute('data-revealed', '');
        observer.disconnect();
      },
      { threshold: 0.16 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="curriculum-process"
      aria-labelledby="curriculum-process-title"
    >
      <div className="curriculum-process__inner">
        <header className="curriculum-process__header">
          <h2 id="curriculum-process-title">
            Curriculum Roadmap
          </h2>
          <p className="curriculum-process__intro">
            {program.sectionTitle} Explore all four years of {program.title}, moving step by step from core engineering fundamentals to production systems and launch.
          </p>
        </header>

        <div className="curriculum-process__track">
          {program.curriculum.map(({ title, description }, index) => {
            const isActive = index === activeYear;
            const meta = yearMeta[index];
            const cardDetail = program.cards[index]?.body ?? program.entrepreneurship;
            const stepDetail = program.steps[index]?.body ?? program.classProfile;

            return (
              <div
                key={title}
                className="curriculum-process__step"
                data-active={isActive ? 'true' : undefined}
                style={{ '--step-index': index } as CSSProperties}
              >
                <div className="curriculum-process__rule" aria-hidden="true" />

                <div className="curriculum-process__row">
                  <button
                    type="button"
                    className="curriculum-process__trigger"
                    aria-expanded={isActive}
                    aria-label={`Year ${index + 1}: ${title}`}
                    onClick={() => setActiveYear(index)}
                  >
                    <span className="curriculum-process__num">{index + 1}</span>
                  </button>

                  <div className="curriculum-process__detail-clip" aria-hidden={!isActive}>
                    <article className="curriculum-process__detail">
                      <p className="curriculum-process__meta type-eyebrow">
                        Year 0{index + 1} · {meta.stage} · {meta.semesters}
                      </p>
                      <h3>{title}</h3>
                      <p className="curriculum-process__desc">{description}</p>
                      <p className="curriculum-process__outcome">
                        {cardDetail} {stepDetail}
                      </p>
                    </article>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="curriculum-process__footer">
          <Link href={ctaHref} className="curriculum-process__cta">
            <span>Explore Curriculum</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
