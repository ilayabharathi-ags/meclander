'use client';

import { useEffect, useRef, useState } from 'react';

export interface EngineeringYearItem {
  year: string;
  title: string;
  description: string;
  placement: string;
  duration: number;
}

const MOBILE_INTERVALS = [12, 12, 12, 20] as const;

function getMobileTickKind(index: number, intervals: number): 'major' | 'medium' | 'minor' {
  if (index === 0 || index === intervals) return 'major';
  return index % 4 === 0 ? 'medium' : 'minor';
}

export default function EngineeringExperienceArc({ years }: { years: EngineeringYearItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const mobileRulerRef = useRef<HTMLDivElement>(null);
  const mobileProgressRef = useRef<HTMLSpanElement>(null);
  const mobileRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileTickRefs = useRef<(HTMLSpanElement | null)[][]>(years.map(() => []));

  const activeIndexRef = useRef(0);
  const tapLockedRef = useRef(false);
  const tapTimerRef = useRef(0);
  const enteredRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);

  // Trigger headline lime highlight wipe once when scrolled into view (mobile only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const desktopMq = window.matchMedia('(min-width: 768px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMq.matches) {
      enteredRef.current = true;
      section.dataset.entered = 'true';
      return;
    }

    const triggerEntrance = () => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      section.dataset.entered = 'true';
    };

    if (desktopMq.matches) return;

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
      triggerEntrance();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          triggerEntrance();
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Scroll-linked vertical ruler fill & active year sync (mobile < 768px only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMq.matches) return;

    const desktopMq = window.matchMedia('(min-width: 768px)');
    let rafId = 0;

    const setIfChanged = (nextIndex: number) => {
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const syncMobile = () => {
      const secRect = section.getBoundingClientRect();
      const ruler = mobileRulerRef.current;

      // Continuously fill the vertical lime progress track down the left ruler
      if (ruler && mobileProgressRef.current) {
        const rr = ruler.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.52;
        const p = rr.height > 0 ? Math.min(1, Math.max(0, (triggerY - rr.top) / rr.height)) : 0;
        mobileProgressRef.current.style.transform = `scaleY(${p})`;

        // Darken individual horizontal ticks progressively as the fill edge passes them
        mobileTickRefs.current.forEach((rowTicks, rowIdx) => {
          const isActiveRow = rowIdx === activeIndexRef.current;
          rowTicks.forEach((tickEl) => {
            if (!tickEl) return;
            const tr = tickEl.getBoundingClientRect();
            const passed = tr.top + tr.height / 2 <= triggerY;
            tickEl.style.backgroundColor = isActiveRow || passed ? '#111827' : '#cbd5e1';
          });
        });
      }

      if (tapLockedRef.current) return;
      if (secRect.top >= -40) {
        setIfChanged(0);
        return;
      }
      if (secRect.bottom <= window.innerHeight * 0.72) {
        setIfChanged(years.length - 1);
        return;
      }

      const targetY = window.innerHeight * 0.45;
      let closestIdx = 0;
      let closestDist = Infinity;

      mobileRowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const r = row.getBoundingClientRect();
        const mid = r.top + r.height / 2;
        const dist = Math.abs(mid - targetY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setIfChanged(closestIdx);
    };

    const sync = () => {
      rafId = 0;
      if (desktopMq.matches) return;
      syncMobile();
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
      window.clearTimeout(tapTimerRef.current);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      desktopMq.removeEventListener('change', schedule);
    };
  }, [years.length]);

  const handleMobileSelect = (index: number) => {
    tapLockedRef.current = true;
    window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => {
      tapLockedRef.current = false;
    }, 650);
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  const formatStat = (duration: number) => (duration === 12 ? `${duration} months` : `${duration} months +`);
  const formatMeta = (item: EngineeringYearItem) => `Year ${item.year} · ${item.placement}`;

  return (
    <section
      ref={sectionRef}
      className="mec-engineering-experience mec-wide-layout"
      data-entered="false"
      aria-labelledby="mec-experience-mobile-heading"
    >
      {/* Mobile (< 768px): Natural full-viewport vertical scroll ruler */}
      <div className="mec-ruler-mobile">
        <header className="mec-ruler-mobile-header">
          <h2 id="mec-experience-mobile-heading" className="mec-ruler-heading">
            <span className="mec-experience-lead"><span className="mec-experience-number">18</span>{' '}
              <mark className="mec-ruler-highlight">
                <span className="mec-ruler-highlight-bg" aria-hidden="true" />
                <span className="mec-ruler-highlight-text">months</span>
              </mark>
            </span>{' '}
            <span className="mec-experience-headline-detail">of software engineering experience.</span>
          </h2>
          <p className="mec-ruler-subtitle">
            Real projects. Real teams. Real industry experience.
          </p>
        </header>

        <div ref={mobileRulerRef} className="mec-vruler">
          <span className="mec-vruler-master-line" aria-hidden="true" />
          <span ref={mobileProgressRef} className="mec-vruler-progress-lime" aria-hidden="true" />

          {years.map((item, index) => {
            const isActive = index === activeIndex;
            const isLast = index === years.length - 1;
            const intervals = MOBILE_INTERVALS[index] ?? 12;
            const tickCount = isLast ? intervals + 1 : intervals;

            return (
              <div
                key={item.year}
                ref={(el) => {
                  mobileRowRefs.current[index] = el;
                }}
                className={
                  isActive
                    ? isLast
                      ? 'mec-vruler-row mec-vruler-row--active mec-vruler-row--last-year'
                      : 'mec-vruler-row mec-vruler-row--active'
                    : 'mec-vruler-row'
                }
              >
                {/* Left vertical tick rail */}
                <div className="mec-vruler-rail" aria-hidden="true">
                  <span className="mec-vruler-rail-lime" />
                  <span className="mec-vruler-ticks">
                    {Array.from({ length: tickCount }).map((_, t) => {
                      const kind = getMobileTickKind(t, intervals);
                      return (
                        <span
                          key={t}
                          ref={(el) => {
                            if (!mobileTickRefs.current[index]) mobileTickRefs.current[index] = [];
                            mobileTickRefs.current[index][t] = el;
                          }}
                          className={`mec-vruler-tick mec-vruler-tick--${kind}`}
                        />
                      );
                    })}
                  </span>
                  <span className="mec-vruler-cap mec-vruler-cap--top" />
                  <span className="mec-vruler-cap mec-vruler-cap--bottom" />
                </div>

                {/* Right zone: smooth grid-template-rows expand/collapse callout */}
                <div className="mec-vruler-body">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? 'mec-vruler-trigger mec-vruler-trigger--hidden'
                        : 'mec-vruler-trigger'
                    }
                    onClick={() => handleMobileSelect(index)}
                  >
                    <span className="mec-vruler-year">
                      <span>Year {item.year}</span>
                      {isLast && <span className="mec-ruler-y4-dot" aria-hidden="true" />}
                    </span>
                    <span className="mec-vruler-stat">{formatStat(item.duration)}</span>
                  </button>

                  <div className="mec-vruler-expand" aria-hidden={!isActive}>
                    <div className="mec-vruler-expand-inner">
                      <div className="mec-vruler-active-wrap">
                        <span className="mec-vruler-guide" aria-hidden="true" />
                        <div className="mec-vruler-callout">
                          <p className="mec-ruler-callout-meta">{formatMeta(item)}</p>
                          <strong
                            className={
                              isLast
                                ? 'mec-ruler-callout-stat mec-ruler-callout-stat--residency'
                                : 'mec-ruler-callout-stat'
                            }
                          >
                            {formatStat(item.duration)}
                          </strong>
                          <h3 className="mec-ruler-callout-title">{item.title}</h3>
                          <p className="mec-ruler-callout-body">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reduced-motion static fallback (mobile only) */}
      <div className="mec-ruler-static">
        <header className="mec-ruler-static-header">
          <h2 className="mec-ruler-heading">
            <span className="mec-experience-lead"><span className="mec-experience-number">18</span>{' '}
              <mark className="mec-ruler-highlight">
                <span className="mec-ruler-highlight-bg" aria-hidden="true" />
                <span className="mec-ruler-highlight-text">months</span>
              </mark>
            </span>{' '}
            <span className="mec-experience-headline-detail">of software engineering experience.</span>
          </h2>
          <p className="mec-ruler-subtitle">
            Real projects. Real teams. Real industry experience.
          </p>
        </header>
        <ol className="mec-ruler-static-list" aria-label="Four-year software engineering journey">
          {years.map((item) => (
            <li key={item.year} className="mec-ruler-static-item">
              <p className="mec-ruler-callout-meta">{formatMeta(item)}</p>
              <strong
                className={
                  item.duration === 12
                    ? 'mec-ruler-callout-stat mec-ruler-callout-stat--residency'
                    : 'mec-ruler-callout-stat'
                }
              >
                {formatStat(item.duration)}
              </strong>
              <h3 className="mec-ruler-callout-title">{item.title}</h3>
              <p className="mec-ruler-callout-body">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
