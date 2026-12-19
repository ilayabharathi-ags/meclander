'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './real-outcomes-editorial.css';

/* -------------------------------------------------------------------------- */
/* Configurable Theme Tokens                                                  */
/* -------------------------------------------------------------------------- */
export const OUTCOMES_THEME_TOKENS = {
  background: '#FFFFFF',
  ink: '#09090B',
  body: '#52525B',
  muted: '#94A3B8',
  mutedMobile: '#64748B',
  rule: '#E5E7EB',
  ruleActive: '#111827',
} as const;

/* -------------------------------------------------------------------------- */
/* Configurable Pathway Data (swap copy, image URLs, or frame tints here)     */
/* -------------------------------------------------------------------------- */
export interface OutcomePathway {
  step: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  imageBg: string;
  imageFit: 'cover' | 'contain';
  imagePosition?: string;
  multiply?: boolean;
}

const OUTCOME_PATHWAYS: OutcomePathway[] = [
  {
    step: '01',
    label: 'THE START-UP PATH',
    title: 'Technology Entrepreneurship',
    description:
      "Don't just code — turn bold ideas into products & rise like a true technopreneur.",
    imageUrl: sitePath('/career-paths/technology.png'),
    imageAlt: 'Minimalist modern brutalist concrete and glass architecture',
    imageBg: '#DCE5EC',
    imageFit: 'cover',
    imagePosition: 'center bottom',
  },
  {
    step: '02',
    label: 'THE LEADERSHIP PATH',
    title: 'Product Owner / Manager',
    description:
      'Align product vision with tech & business goals to build products users love.',
    imageUrl: sitePath('/career-paths/product.png'),
    imageAlt: 'Minimal smartphone held in natural daylight',
    imageBg: '#ECEAE6',
    imageFit: 'contain',
    imagePosition: 'center bottom',
  },
  {
    step: '03',
    label: 'THE CODE-CENTRIC PATH',
    title: 'Software Engineering',
    description:
      'Transform requirements into robust code that powers scalable, real-world software.',
    imageUrl: sitePath('/career-paths/software.png'),
    imageAlt: 'Sleek developer laptop workspace in soft daylight',
    imageBg: '#EAEEF2',
    imageFit: 'contain',
    imagePosition: 'center bottom',
    multiply: true,
  },
  {
    step: '04',
    label: 'THE STUDY ABROAD PATH',
    title: 'MS / MBA Higher Studies',
    description:
      'Study at top international universities & step into the elite league of future leaders.',
    imageUrl: sitePath('/career-paths/study-abroads.png'),
    imageAlt: 'Classic neoclassical university building architecture',
    imageBg: '#EFEAE1',
    imageFit: 'contain',
    imagePosition: 'center bottom',
  },
];

export default function RealOutcomesEditorial({
  id = 'career-paths',
  pathways = OUTCOME_PATHWAYS,
}: {
  id?: string;
  pathways?: OutcomePathway[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const nodes = rowRefs.current.filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visibleRatios = new Map<number, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idx = Number((entry.target as HTMLElement).dataset.roeIndex);
          if (Number.isNaN(idx)) continue;
          if (entry.isIntersecting) {
            visibleRatios.set(idx, entry.intersectionRatio);
          } else {
            visibleRatios.delete(idx);
          }
        }

        if (visibleRatios.size > 0) {
          let bestIndex = 0;
          let bestRatio = -1;
          for (const [idx, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio || (ratio === bestRatio && idx < bestIndex)) {
              bestRatio = ratio;
              bestIndex = idx;
            }
          }
          setActiveIndex(bestIndex);
        }
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    for (const node of nodes) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [pathways.length]);

  const total = pathways.length;
  const activeStep = String(activeIndex + 1).padStart(2, '0');
  const totalSteps = String(total).padStart(2, '0');
  const progressPercent = total > 0 ? ((activeIndex + 1) / total) * 100 : 25;

  const themeVars = {
    '--roe-bg': OUTCOMES_THEME_TOKENS.background,
    '--roe-ink': OUTCOMES_THEME_TOKENS.ink,
    '--roe-body': OUTCOMES_THEME_TOKENS.body,
    '--roe-muted': OUTCOMES_THEME_TOKENS.muted,
    '--roe-muted-mobile': OUTCOMES_THEME_TOKENS.mutedMobile,
    '--roe-rule': OUTCOMES_THEME_TOKENS.rule,
    '--roe-rule-active': OUTCOMES_THEME_TOKENS.ruleActive,
    '--roe-progress': `${progressPercent}%`,
  } as CSSProperties;

  return (
    <section
      id={id}
      className="mec-light-section mec-career-outcomes roe-section"
      style={themeVars}
      aria-labelledby={`${id}-heading`}
    >
      <div className="roe-container">
        <div className="roe-grid">
          {/* Left Sticky Header Column */}
          <header className="roe-header">
            <p className="roe-eyebrow">THE OUTCOME</p>
            <h2 id={`${id}-heading`} className="roe-heading">
              Real Outcomes.
              <br />
              Real Possibilities.
            </h2>
            <p className="roe-subtext">
              See how our students turn learning into startups, careers and global opportunities.
            </p>

            <div
              className="roe-progress"
              role="progressbar"
              aria-label="Outcome pathways scroll progress"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={activeIndex + 1}
              aria-valuetext={`Pathway ${activeStep} of ${totalSteps}`}
            >
              <div className="roe-progress-track" aria-hidden="true">
                <span className="roe-progress-fill" />
              </div>
              <p className="roe-counter" aria-live="polite">
                {activeStep} / {totalSteps}
              </p>
            </div>
          </header>

          {/* Right Stacked Pathway Rows */}
          <div className="roe-list">
            {pathways.map((pathway, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={pathway.step}
                  ref={(node) => {
                    rowRefs.current[index] = node;
                  }}
                  data-roe-index={index}
                  data-active={isActive ? 'true' : 'false'}
                  className={isActive ? 'roe-row roe-row--active' : 'roe-row'}
                >
                  <span className="roe-step" aria-hidden="true">
                    {pathway.step}
                  </span>

                  <div className="roe-content">
                    <p className="roe-path-label">{pathway.label}</p>
                    <h3 className="roe-title">{pathway.title}</h3>
                    <p className="roe-desc">{pathway.description}</p>
                  </div>

                  <div className="roe-right">
                    <div
                      className="roe-thumb-frame"
                      style={{ backgroundColor: pathway.imageBg }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pathway.imageUrl}
                        alt={pathway.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={
                          pathway.multiply
                            ? 'roe-thumb roe-thumb--multiply'
                            : 'roe-thumb'
                        }
                        style={{
                          objectFit: pathway.imageFit,
                          objectPosition: pathway.imagePosition ?? 'center',
                        }}
                      />
                    </div>
                    <ArrowUpRight
                      className="roe-arrow"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
