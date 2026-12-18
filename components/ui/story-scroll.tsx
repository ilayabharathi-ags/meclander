'use client';

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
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
  fitTallPanels?: boolean;
  'aria-label'?: string;
}

export default function FlowArt({
  children,
  className,
  fitTallPanels = false,
  'aria-label': label = 'MEC story',
}: FlowArtProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const count = Children.count(children);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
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

          const compact = window.matchMedia('(width < 1024px)');
          const measurePanels = () => {
            for (const section of sections) {
              section.style.setProperty('--flow-panel-height', `${section.offsetHeight}px`);
            }
          };
          const panelObserver = fitTallPanels ? new ResizeObserver(measurePanels) : undefined;
          if (panelObserver) {
            measurePanels();
            sections.forEach((section) => panelObserver.observe(section));
          }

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
                    end: () => fitTallPanels && compact.matches
                      ? `top ${parseFloat(getComputedStyle(section).top) || 0}px`
                      : 'top top',
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                },
              );
            }
          });

          let docRefreshFrame = 0;
          const scheduleRefresh = () => {
            if (docRefreshFrame) return;
            docRefreshFrame = window.requestAnimationFrame(() => {
              docRefreshFrame = 0;
              ScrollTrigger.refresh();
            });
          };

          const docObserver =
            typeof ResizeObserver !== 'undefined'
              ? new ResizeObserver(scheduleRefresh)
              : null;
          docObserver?.observe(document.body);
          document.fonts?.ready.then(scheduleRefresh).catch(() => {});

          ScrollTrigger.refresh();
          return () => {
            if (docRefreshFrame) window.cancelAnimationFrame(docRefreshFrame);
            docObserver?.disconnect();
            panelObserver?.disconnect();
            if (fitTallPanels) {
              sections.forEach((section) => section.style.removeProperty('--flow-panel-height'));
            }
          };
        },
        containerRef,
      );

      dispose = () => media.revert();
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void initialize().catch(() => {});
    }, { rootMargin: '1200px 0px' });
    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, [count, fitTallPanels]);

  return (
    <div ref={containerRef} aria-label={label} className={cn('mec-flow-art', className)}>
      {children}
    </div>
  );
}
