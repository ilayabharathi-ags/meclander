'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { Program } from '@/lib/programs';
import './program-curriculum-section.css';

const yearKeyframes: [
  { input: number[]; y: string[]; opacity: number[]; scale: number[] },
  { input: number[]; y: string[]; opacity: number[]; scale: number[] },
  { input: number[]; y: string[]; opacity: number[]; scale: number[] },
  { input: number[]; y: string[]; opacity: number[]; scale: number[] },
] = [
  {
    input: [0, 0.08, 0.28, 0.4, 0.6, 0.72],
    y: ['0%', '0%', '-106%', '-106%', '-212%', '-212%'],
    opacity: [1, 1, 0.55, 0.55, 0, 0],
    scale: [1, 1, 0.95, 0.95, 0.92, 0.92],
  },
  {
    input: [0, 0.08, 0.28, 0.4, 0.6, 0.72, 0.9, 1],
    y: ['106%', '106%', '0%', '0%', '-106%', '-106%', '-212%', '-212%'],
    opacity: [0.72, 0.72, 1, 1, 0.55, 0.55, 0, 0],
    scale: [0.95, 0.95, 1, 1, 0.95, 0.95, 0.92, 0.92],
  },
  {
    input: [0, 0.08, 0.28, 0.4, 0.6, 0.72, 0.9, 1],
    y: ['212%', '212%', '106%', '106%', '0%', '0%', '-106%', '-106%'],
    opacity: [0, 0, 0.72, 0.72, 1, 1, 0.55, 0.55],
    scale: [0.92, 0.92, 0.95, 0.95, 1, 1, 0.95, 0.95],
  },
  {
    input: [0, 0.4, 0.6, 0.72, 0.9, 1],
    y: ['212%', '212%', '106%', '106%', '0%', '0%'],
    opacity: [0, 0, 0.72, 0.72, 1, 1],
    scale: [0.92, 0.92, 0.95, 0.95, 1, 1],
  },
];

function StickyYearCard({
  index,
  title,
  points,
  isActive,
  progress,
  reducedMotion,
}: {
  index: number;
  title: string;
  points: string[];
  isActive: boolean;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const frames = yearKeyframes[index];
  const y = useTransform(progress, frames.input, frames.y);
  const opacity = useTransform(progress, frames.input, frames.opacity);
  const scale = useTransform(progress, frames.input, frames.scale);

  return (
    <motion.article
      className="curriculum-brace__card"
      data-active={isActive ? 'true' : undefined}
      style={reducedMotion ? undefined : { y, opacity, scale }}
    >
      <div className="curriculum-brace__card-index">
        <p className="curriculum-brace__year-label">
          Year<span className="sr-only"> {index + 1}</span>
        </p>
        <span className="curriculum-brace__card-num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3>{title}</h3>

      <ul>
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function ProgramCurriculumSection({
  program,
}: {
  program: Program;
}) {
  const [activeYear, setActiveYear] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = !!useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (reducedMotion) return;
    const next = value < 0.22 ? 0 : value < 0.54 ? 1 : value < 0.84 ? 2 : 3;
    setActiveYear((prev) => (prev === next ? prev : next));
  });

  return (
    <section
      ref={sectionRef}
      id="four-year-curriculum"
      className="curriculum-brace"
      aria-labelledby="curriculum-brace-title"
    >
      <div className="curriculum-brace__sticky-stage">
        <div className="curriculum-brace__band" aria-hidden="true" />

        <div className="curriculum-brace__layout">
          <header className="curriculum-brace__intro">
            <div className="curriculum-brace__title-row">
              <h2 id="curriculum-brace-title">
                4-Year
                <span>Curriculum.</span>
              </h2>
              <span className="curriculum-brace__pill">8 Semesters</span>
            </div>

            <p className="curriculum-brace__program">{program.title}</p>

            <svg
              className="curriculum-brace__glyph"
              viewBox="0 0 96 220"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M72 10C48 10 38 22 38 46V84C38 100 30 108 14 110C30 112 38 120 38 136V174C38 198 48 210 72 210"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </header>

          <div className="curriculum-brace__cards">
            {program.curriculum.map(({ title, description }, index) => {
              const cardDetail = program.cards[index]?.body ?? program.entrepreneurship;
              const stepDetail = program.steps[index]?.body ?? program.classProfile;
              const points = [description, cardDetail, stepDetail];

              return (
                <StickyYearCard
                  key={title}
                  index={index}
                  title={title}
                  points={points}
                  isActive={activeYear === index}
                  progress={scrollYProgress}
                  reducedMotion={reducedMotion}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
