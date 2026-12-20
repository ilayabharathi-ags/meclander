'use client';

import { useEffect, useRef, useState } from 'react';
import type { EngineeringYearItem } from './engineering-experience-arc';

export default function EngineeringExperienceCards({ years }: { years: EngineeringYearItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const activeStepRef = useRef(0);
  const [activeStep, setActiveStep] = useState(0);

  // Smooth scroll-driven horizontal glide on desktop (>= 768px) — zero React re-renders per pixel
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!section || !track || !viewport) return;

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMq = window.matchMedia('(min-width: 768px) and (min-height: 680px)');
    let rafId = 0;

    const setIfChanged = (nextIdx: number) => {
      if (nextIdx !== activeStepRef.current) {
        activeStepRef.current = nextIdx;
        setActiveStep(nextIdx);
      }
    };

    const syncDesktop = () => {
      if (viewport.scrollLeft !== 0) {
        viewport.scrollLeft = 0;
      }

      const rect = section.getBoundingClientRect();
      const travel = section.offsetHeight - window.innerHeight;
      const raw = travel > 0 ? -rect.top / travel : 0;
      const p = Math.min(1, Math.max(0, raw));

      // Compute exact max horizontal shift so card 04 finishes aligned with right page margin
      const vpStyle = getComputedStyle(viewport);
      const padX = (parseFloat(vpStyle.paddingLeft) || 0) + (parseFloat(vpStyle.paddingRight) || 0);
      const innerWidth = viewport.clientWidth - padX;
      const maxShift = Math.max(0, track.scrollWidth - innerWidth);
      track.style.transform = `translate3d(${-p * maxShift}px, 0, 0)`;

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${0.25 + p * 0.75})`;
      }

      const nextIdx = Math.min(years.length - 1, Math.floor(p * years.length));
      setIfChanged(p >= 0.99 ? years.length - 1 : nextIdx);
    };

    const sync = () => {
      rafId = 0;
      if (reducedMq.matches || !desktopMq.matches) return;
      syncDesktop();
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    desktopMq.addEventListener('change', schedule);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      desktopMq.removeEventListener('change', schedule);
    };
  }, [years.length]);

  const totalCount = String(years.length).padStart(2, '0');
  const activeYear = years[activeStep]?.year ?? '01';

  return (
    <section
      ref={sectionRef}
      className="mec-exp-cards-section mec-wide-layout"
      aria-labelledby="mec-exp-cards-heading"
    >
      <div className="mec-exp-cards-stage">
        {/* Top split header with minimal lime progress indicator */}
        <header className="mec-exp-cards-header">
          <div className="mec-exp-cards-intro">
            <h2 id="mec-exp-cards-heading" className="mec-exp-cards-heading">
              <span className="mec-experience-lead"><span className="mec-experience-number">18</span>{' '}<mark className="mec-exp-cards-highlight">months</mark></span>{' '}
              <span className="mec-experience-headline-detail">of software engineering experience.</span>
            </h2>
            <p className="mec-exp-cards-subtitle">
              Real projects. Real teams. Real industry experience.
            </p>
          </div>

          <div className="mec-exp-cards-progress" aria-live="polite">
            <div className="mec-exp-cards-progress-track" aria-hidden="true">
              <span ref={progressFillRef} className="mec-exp-cards-progress-fill" />
            </div>
            <span className="mec-exp-cards-progress-label">
              {activeYear} &mdash; {totalCount}
            </span>
          </div>
        </header>

        {/* Horizontal card track (peeking right edge on desktop, native swipe on mobile) */}
        <div ref={viewportRef} className="mec-exp-cards-viewport">
          <ol
            ref={trackRef}
            className="mec-exp-cards-track"
            aria-label="Four-year software engineering journey cards"
          >
            {years.map((item, index) => {
              const isResidency = item.duration === 12;
              const isActive = activeStep === index;
              const statText = isResidency ? `${item.duration} months` : `${item.duration} months +`;
              const stepClass = `mec-ec-card mec-ec-card--step-${index + 1}${isActive ? ' mec-ec-card--active' : ''}`;

              return (
                <li
                  key={item.year}
                  className={isResidency ? `${stepClass} mec-ec-card--residency` : stepClass}
                >
                  <div className="mec-ec-card-top">
                    <span className="mec-ec-card-num" aria-hidden="true">
                      {item.year}
                    </span>
                    <span className="mec-ec-card-tag">{item.placement}</span>
                  </div>

                  <div className="mec-ec-card-bottom">
                    <strong className="mec-ec-card-stat">{statText}</strong>
                    <h3 className="mec-ec-card-title">{item.title}</h3>
                    <p className="mec-ec-card-desc">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
