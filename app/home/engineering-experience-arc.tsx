'use client';

import { useEffect, useRef, useState } from 'react';

export interface EngineeringYearItem {
  year: string;
  title: string;
  description: string;
  placement: string;
  duration: number;
}

const ARC_CX = 0;
const ARC_CY = 450;
const ARC_R = 420;
const ARC_VIEW_W = 580;
const ARC_VIEW_H = 900;
const NODE_DEGREES = [-50, -17, 17, 50] as const;
const YEAR_MIDPOINTS = [0.125, 0.375, 0.625, 0.875] as const;

function polar(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: ARC_CX + ARC_R * Math.cos(rad),
    y: ARC_CY + ARC_R * Math.sin(rad),
  };
}

const ARC_TOP = polar(-90);
const ARC_BOTTOM = polar(90);
const ARC_PATH = `M ${ARC_TOP.x.toFixed(2)} ${ARC_TOP.y.toFixed(2)} A ${ARC_R} ${ARC_R} 0 0 1 ${ARC_BOTTOM.x.toFixed(2)} ${ARC_BOTTOM.y.toFixed(2)}`;

const ARC_NODES = NODE_DEGREES.map((deg) => {
  const pt = polar(deg);
  return {
    leftPct: (pt.x / ARC_VIEW_W) * 100,
    topPct: (pt.y / ARC_VIEW_H) * 100,
  };
});

function progressToIndex(p: number): number {
  if (p < 0.25) return 0;
  if (p < 0.5) return 1;
  if (p < 0.75) return 2;
  return 3;
}

export default function EngineeringExperienceArc({ years }: { years: EngineeringYearItem[] }) {
  const trackRef = useRef<HTMLElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const mobileBarRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId = 0;

    const sync = () => {
      rafId = 0;
      const rect = track.getBoundingClientRect();
      const travel = track.offsetHeight - window.innerHeight;
      const raw = travel > 0 ? -rect.top / travel : 0;
      const p = Math.min(1, Math.max(0, raw));

      // Smoothly update continuous arc & mobile progress bar directly via DOM (zero React jitter)
      if (progressPathRef.current) {
        progressPathRef.current.style.strokeDashoffset = String(100 - p * 100);
      }
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = `scaleX(${p})`;
      }

      const nextIndex = progressToIndex(p);
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const jumpToYear = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveIndex(index);
      return;
    }
    const travel = Math.max(0, track.offsetHeight - window.innerHeight);
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const targetTop = trackTop + YEAR_MIDPOINTS[index] * travel;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const active = years[activeIndex] ?? years[0];
  const totalCount = String(years.length).padStart(2, '0');
  const isYearFour = active.duration === 12;

  return (
    <section
      ref={trackRef}
      className="mec-engineering-experience mec-wide-layout"
      aria-labelledby="mec-experience-heading"
    >
      {/* Interactive scroll-driven sticky stage */}
      <div className="mec-sd-stage">
        {/* Left region (~52%): flush-left semicircle arc dial + interior headline */}
        <div className="mec-sd-left">
          <div className="mec-sd-arc-box">
            <svg
              className="mec-sd-svg"
              viewBox={`0 0 ${ARC_VIEW_W} ${ARC_VIEW_H}`}
              fill="none"
              aria-hidden="true"
            >
              <path d={ARC_PATH} stroke="#e5e7eb" strokeWidth="2" />
              <path
                ref={progressPathRef}
                className="mec-sd-arc-progress"
                d={ARC_PATH}
                pathLength={100}
                stroke="#b5f23d"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset="100"
              />
            </svg>

            {years.map((item, index) => {
              const node = ARC_NODES[index];
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`Jump to Year ${item.year}: ${item.placement}`}
                  className={isActive ? 'mec-sd-node mec-sd-node--active' : 'mec-sd-node'}
                  style={{ left: `${node.leftPct}%`, top: `${node.topPct}%` }}
                  onClick={() => jumpToYear(index)}
                >
                  <span className="mec-sd-dot" aria-hidden="true" />
                  <span className="mec-sd-node-label">Year {item.year}</span>
                </button>
              );
            })}
          </div>

          <div className="mec-sd-copy">
            <h2 id="mec-experience-heading">
              18 <mark className="mec-sd-highlight">months</mark> of<br />
              software engineering<br />
              experience.
            </h2>
            <p className="mec-sd-subtitle">
              Real projects. Real teams. Real industry experience.
            </p>
          </div>
        </div>

        {/* Tablet/Mobile horizontal 4-step progress selector */}
        <div className="mec-sd-mobile-nav" aria-label="Engineering timeline progress">
          <div className="mec-sd-mobile-track" aria-hidden="true">
            <span ref={mobileBarRef} className="mec-sd-mobile-fill" />
          </div>
          <div className="mec-sd-mobile-steps">
            {years.map((item, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  className={isActive ? 'mec-sd-mobile-step mec-sd-mobile-step--active' : 'mec-sd-mobile-step'}
                  onClick={() => jumpToYear(index)}
                >
                  Y{item.year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right region (~44%): single active-year showcase card */}
        <div className="mec-sd-right">
          <div className={isYearFour ? 'mec-sd-card mec-sd-card--residency' : 'mec-sd-card'}>
            <div key={active.year} className="mec-sd-card-inner">
              <div className="mec-sd-card-meta">
                <span className="mec-sd-card-label">
                  Year {active.year} &middot; {active.placement}
                </span>
                <span className="mec-sd-card-count">
                  {active.year} / {totalCount}
                </span>
              </div>
              <strong className="mec-sd-card-metric">
                {isYearFour ? (
                  <span className="mec-sd-metric-underline">{active.duration} months</span>
                ) : (
                  <>{active.duration} months +</>
                )}
              </strong>
              <h3 className="mec-sd-card-title">{active.title}</h3>
              <p className="mec-sd-card-desc">{active.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reduced-motion static fallback (all 4 years stacked cleanly) */}
      <div className="mec-sd-static">
        <div className="mec-sd-static-header">
          <h2 className="mec-sd-static-heading">
            18 <mark className="mec-sd-highlight">months</mark> of software engineering experience.
          </h2>
          <p className="mec-sd-subtitle">
            Real projects. Real teams. Real industry experience.
          </p>
        </div>
        <ol className="mec-sd-static-list" aria-label="Four-year software engineering journey">
          {years.map((item) => {
            const isLast = item.duration === 12;
            return (
              <li
                key={item.year}
                className={isLast ? 'mec-sd-card mec-sd-card--residency' : 'mec-sd-card'}
              >
                <div className="mec-sd-card-meta">
                  <span className="mec-sd-card-label">
                    Year {item.year} &middot; {item.placement}
                  </span>
                  <span className="mec-sd-card-count">
                    {item.year} / {totalCount}
                  </span>
                </div>
                <strong className="mec-sd-card-metric">
                  {isLast ? (
                    <span className="mec-sd-metric-underline">{item.duration} months</span>
                  ) : (
                    <>{item.duration} months +</>
                  )}
                </strong>
                <h3 className="mec-sd-card-title">{item.title}</h3>
                <p className="mec-sd-card-desc">{item.description}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
