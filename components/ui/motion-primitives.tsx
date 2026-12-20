'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { MOTION_DURATION, MOTION_VIEWPORT, easeOutQuint, prefersReducedMotion } from '@/lib/motion';

function useRevealOnce<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      node.dataset.revealState = 'visible';
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      node.dataset.revealState = 'visible';
      return;
    }

    node.dataset.revealState = 'pending';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset.revealState = 'visible';
        observer.disconnect();
      },
      {
        threshold: options?.threshold ?? MOTION_VIEWPORT.threshold,
        rootMargin: options?.rootMargin ?? MOTION_VIEWPORT.rootMargin,
      },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      if (node.dataset.revealState === 'pending') {
        node.dataset.revealState = 'visible';
      }
    };
  }, [options?.rootMargin, options?.threshold]);

  return { ref };
}

export function MaskedHeading({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const { ref } = useRevealOnce<HTMLSpanElement>();
  return (
    <span ref={ref} className={`mec-masked-heading ${className}`.trim()}>
      <span
        className="mec-masked-heading__inner"
        style={delayMs ? ({ transitionDelay: `${delayMs}ms` } as CSSProperties) : undefined}
      >
        {children}
      </span>
    </span>
  );
}

export function HairlineDraw({
  className = '',
  orientation = 'horizontal',
  delayMs = 0,
  style,
}: {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  delayMs?: number;
  style?: CSSProperties;
}) {
  const { ref } = useRevealOnce<HTMLSpanElement>({ threshold: 0.05 });
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={
        orientation === 'vertical'
          ? `mec-hairline-draw mec-hairline-draw--vertical ${className}`.trim()
          : `mec-hairline-draw ${className}`.trim()
      }
      style={{
        ...style,
        ...(delayMs ? { transitionDelay: `${delayMs}ms` } : {}),
      }}
    />
  );
}

export function MediaAperture({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref } = useRevealOnce<HTMLDivElement>();
  return (
    <div ref={ref} className={`mec-media-aperture ${className}`.trim()}>
      <div className="mec-media-aperture__inner">{children}</div>
    </div>
  );
}

export function CountUpNumber({
  value,
  duration = MOTION_DURATION.countUp,
  className = '',
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || startedRef.current) return;

    const match = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const [, prefix, numericStr, suffix] = match;
    const target = Number(numericStr);
    const decimals = numericStr.includes('.') ? numericStr.split('.')[1].length : 0;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return;
    }

    let rafId = 0;
    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();
      const totalMs = duration * 1000;

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / totalMs);
        const eased = easeOutQuint(progress);
        const current = target * eased;
        setDisplay(`${prefix}${decimals ? current.toFixed(decimals) : Math.round(current)}${suffix}`);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(value);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        startCount();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [duration, value]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {display}
    </span>
  );
}
