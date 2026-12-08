'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';
import './program-curriculum-showcase.css';

const yearDetails = [
  {
    stage: 'Foundations',
    semesters: 'Semesters 01 – 02',
    image: '/images/learning-journey/year-1.jpg',
    position: '70% center',
    alt: 'First-year student working on a laptop on campus',
  },
  {
    stage: 'Systems & Data',
    semesters: 'Semesters 03 – 04',
    image: '/images/learning-journey/year-2.jpg',
    position: 'center',
    alt: 'Second-year student collaborating with a laptop',
  },
  {
    stage: 'Specialisation',
    semesters: 'Semesters 05 – 06',
    image: '/images/learning-journey/year-3.jpg',
    position: 'center',
    alt: 'Third-year student walking across campus with a laptop',
  },
  {
    stage: 'Industry & Launch',
    semesters: 'Semesters 07 – 08',
    image: '/images/learning-journey/year-4.jpg',
    position: 'center',
    alt: 'Graduating engineering student in cap and gown',
  },
] as const;

export default function ProgramCurriculumShowcase({
  program,
}: {
  program: Program;
}) {
  const [activeYear, setActiveYear] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const selectYear = (nextIndex: number) => {
    setActiveYear(Math.max(0, Math.min(3, nextIndex)));
  };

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
      className="curriculum-showcase"
      aria-labelledby="curriculum-showcase-title"
    >
      <div className="curriculum-showcase__inner">
        <header className="curriculum-showcase__header">
          <p className="curriculum-showcase__eyebrow type-eyebrow">Curriculum in motion</p>
          <h2 id="curriculum-showcase-title">
            Four Years.<br />
            <em>Real Progress.</em>
          </h2>
        </header>

        <fieldset className="curriculum-showcase__pills">
          <legend className="sr-only">Select curriculum year</legend>
          {program.curriculum.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              aria-pressed={activeYear === index}
              data-active={activeYear === index ? 'true' : undefined}
              onClick={() => selectYear(index)}
            >
              Year 0{index + 1}
            </button>
          ))}
        </fieldset>

        <div className="curriculum-showcase__stage">
          {program.curriculum.map(({ title, description }, index) => {
            const isActive = index === activeYear;
            const distance = Math.abs(index - activeYear);
            const meta = yearDetails[index];
            const cardDetail = program.cards[index]?.body ?? program.entrepreneurship;
            const stepDetail = program.steps[index]?.body ?? program.classProfile;

            return (
              <div
                key={title}
                className="curriculum-showcase__slot"
                data-active={isActive ? 'true' : undefined}
                data-distance={distance}
              >
                <div className="curriculum-showcase__shell">
                  <article
                    className="curriculum-showcase__featured"
                    aria-hidden={!isActive}
                  >
                    <div className="curriculum-showcase__copy">
                      <div className="curriculum-showcase__year-index">
                        <p className="curriculum-showcase__year-label">Year</p>
                        <span className="curriculum-showcase__year-num">0{index + 1}</span>
                      </div>
                      <h3>{title}</h3>
                      <p className="curriculum-showcase__desc">{description}</p>
                      <p className="curriculum-showcase__quote">
                        “{cardDetail} {stepDetail}”
                      </p>
                      <div className="curriculum-showcase__tags">
                        <span className="curriculum-showcase__tag-primary">Year 0{index + 1}</span>
                        <span className="curriculum-showcase__tag-secondary">
                          {meta.stage} · {meta.semesters}
                        </span>
                      </div>
                    </div>

                    <div className="curriculum-showcase__media">
                      <Image
                        src={sitePath(meta.image)}
                        alt={meta.alt}
                        fill
                        sizes="(max-width: 899px) 100vw, 440px"
                        style={{ objectPosition: meta.position }}
                        unoptimized
                      />
                      <div className="curriculum-showcase__media-caption" aria-hidden="true">
                        <strong>{program.degree} · Year 0{index + 1}</strong>
                        <span>{meta.stage}</span>
                      </div>
                    </div>
                  </article>

                  <button
                    type="button"
                    className="curriculum-showcase__slice"
                    tabIndex={isActive ? -1 : undefined}
                    aria-hidden={isActive}
                    aria-label={`View Year ${index + 1}: ${title}`}
                    onClick={() => selectYear(index)}
                  >
                    <span className="curriculum-showcase__slice-frame">
                      <Image
                        src={sitePath(meta.image)}
                        alt=""
                        fill
                        sizes="150px"
                        style={{ objectPosition: meta.position }}
                        unoptimized
                      />
                      <span className="curriculum-showcase__slice-num" aria-hidden="true">
                        0{index + 1}
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="curriculum-showcase__controls">
          <button
            type="button"
            aria-label="Previous year"
            disabled={activeYear === 0}
            onClick={() => selectYear(activeYear - 1)}
          >
            <ArrowLeft aria-hidden="true" />
          </button>
          <span className="curriculum-showcase__counter" aria-live="polite">
            0{activeYear + 1} / 04
          </span>
          <button
            type="button"
            aria-label="Next year"
            disabled={activeYear === 3}
            onClick={() => selectYear(activeYear + 1)}
          >
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
