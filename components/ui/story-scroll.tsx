'use client';

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

export interface FlowSectionProps {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  'aria-label'?: string;
}

export function FlowSection({
  className,
  style,
  children,
  'aria-label': label,
}: FlowSectionProps) {
  return (
    <section data-flow-section aria-label={label} className={cn('mec-flow-section', className)}>
      <div data-flow-inner className="flow-art-container" style={style}>
        {children}
        <span data-flow-dim className="flow-art-dim" aria-hidden="true" />
      </div>
    </section>
  );
}

export interface FlowArtProps {
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
}

export default function FlowArt({
  children,
  className,
  'aria-label': label = 'MEC story',
}: FlowArtProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const count = Children.count(children);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      '(min-height: 480px) and (prefers-reduced-motion: no-preference)',
      () => {
        const sections = Array.from(
          containerRef.current?.querySelectorAll<HTMLElement>('[data-flow-section]') ?? [],
        );

        const isStickyStack = sections.some(
          (section) => getComputedStyle(section).position === 'sticky',
        );
        if (!isStickyStack) return;

        sections.forEach((section, index) => {
          gsap.set(section, { zIndex: index + 1 });

          if (index >= sections.length - 1) return;

          const dim = section.querySelector<HTMLElement>('[data-flow-dim]');
          const nextSection = sections[index + 1];

          if (dim && nextSection) {
            gsap.fromTo(
              dim,
              { opacity: 0 },
              {
                opacity: 0.45,
                ease: 'none',
                scrollTrigger: {
                  trigger: nextSection,
                  start: 'top bottom',
                  end: 'top top',
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );
          }
        });

        ScrollTrigger.refresh();
      },
      containerRef,
    );

    return () => media.revert();
  }, [count]);

  return (
    <div ref={containerRef} aria-label={label} className={cn('mec-flow-art', className)}>
      {children}
    </div>
  );
}
