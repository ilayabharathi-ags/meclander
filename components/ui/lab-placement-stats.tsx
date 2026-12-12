'use client';

import { useEffect, useRef, useState } from 'react';

const outcomes = [
  { value: '92%', label: 'Pre-Placement Offer Rate' },
  { value: '1,000+', label: 'Internship Opportunities' },
  { value: '140+', label: 'Hiring Partners' },
];

const formatNumber = new Intl.NumberFormat('en-IN');

export default function LabPlacementStats() {
  const panel = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = panel.current;
    if (!element || !('IntersectionObserver' in window)) return;

    let frame = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (reducedMotion.matches) return;

      const start = performance.now();
      const tick = (now: number) => {
        const elapsed = Math.min(1, Math.max(0, (now - start) / 750));
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={panel} className="mec-lb-results">
      <h3>Internship Outcomes</h3>
      <dl className="mec-lb-metrics">
        {outcomes.map(({ value, label }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="sr-only">{value}</span>
              <span aria-hidden="true">
                {value.replace(/[0-9,]+/, (digits) =>
                  formatNumber.format(Math.round(Number(digits.replaceAll(',', '')) * progress))
                )}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
