'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export default function EngineeringExperienceMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.inView = 'true';
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.dataset.inView = 'true';
      return;
    }

    el.dataset.animate = 'ready';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.dataset.inView = 'true';
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mec-engineering-experience mec-wide-layout"
      aria-labelledby="mec-experience-heading"
    >
      {children}
    </section>
  );
}
