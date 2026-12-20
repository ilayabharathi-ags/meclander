'use client';

import { useEffect, useId, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { routePath } from '@/lib/site-path';

export interface AnimatedSectionProps {
  headingLead?: string;
  headingHighlight?: string;
  ctaLabel?: string;
  ctaHref?: string;
  className?: string;
}

export default function AnimatedSection({
  headingLead = 'Ready to build',
  headingHighlight = 'the software of the future?',
  ctaLabel = 'Start building',
  ctaHref = '/contact-us',
  className,
}: AnimatedSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const uid = useId().replace(/:/g, '');

  useEffect(() => {
    const paths = sectionRef.current?.querySelectorAll<SVGPathElement>('.line-animation-path');
    paths?.forEach((path) => {
      const len = path.getTotalLength();
      path.style.setProperty('--path-length', `${len}`);
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ backgroundColor: '#ffffff' }}
      aria-label={`${headingLead} ${headingHighlight}`}
      className={cn(
        'mec-curriculum-cta mec-light-section relative bg-white text-[var(--mec-light-ink)] overflow-hidden flex items-center justify-center min-h-[100svh] py-20',
        className,
      )}
    >
      <div className="absolute inset-0 z-10 pointer-events-none text-[var(--mec-light-ink)]/50" aria-hidden="true">
        {/* Corner Animations */}
        <div className="hidden sm:block absolute top-1/2 left-0 right-0 -translate-y-1/2 h-[5rem]">
          {/* Left corner */}
          <div className="absolute w-[12.5rem] h-[5rem] left-[-7.5rem]">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 177 59"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="line-background"
                d="M176 1L53.5359 1C52.4313 1 51.5359 1.89543 51.5359 3L51.5359 56C51.5359 57.1046 50.6405 58 49.5359 58L0 58"
              />
            </svg>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 177 59"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="line-animation-path"
                d="M176 1L53.5359 1C52.4313 1 51.5359 1.89543 51.5359 3L51.5359 56C51.5359 57.1046 50.6405 58 49.5359 58L0 58"
              />
            </svg>
          </div>

          {/* Right corner */}
          <div className="absolute w-[12.5rem] h-[5rem] right-[-7.5rem]">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 176 59"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="line-background"
                d="M0 1L122.464 1C123.569 1 124.464 1.89543 124.464 3L124.464 56C124.464 57.1046 125.36 58 126.464 58L176 58"
              />
            </svg>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 176 59"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="line-animation-path reverse"
                d="M0 1L122.464 1C123.569 1 124.464 1.89543 124.464 3L124.464 56C124.464 57.1046 125.36 58 126.464 58L176 58"
              />
            </svg>
          </div>
        </div>

        {/* Background Stripe Lines with dual staggered light waves */}
        {/* Line 1 (10%) */}
        <div className="absolute w-full h-[4.8125rem] top-[10%]">
          <div className="absolute w-full h-full z-20">
            <svg width="100%" viewBox="0 0 1336 77" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id={`${uid}-line-gradient-1`}>
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="35%" stopColor="white" stopOpacity="1" />
                  <stop offset="65%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${uid}-gradient-mask-1`}>
                  <rect
                    className="mask-rect"
                    x="0"
                    y="0"
                    width="32%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-1)`}
                  />
                  <rect
                    className="mask-rect mask-rect-wave-2"
                    x="0"
                    y="0"
                    width="28%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-1)`}
                  />
                </mask>
              </defs>
              <path
                d="M0 1H179.567L254.595 76H1081.4L1156.43 1H1336"
                stroke="var(--mec-light-ink)"
                strokeWidth="3.2"
                mask={`url(#${uid}-gradient-mask-1)`}
              />
            </svg>
          </div>
          <div className="absolute w-full h-full z-10">
            <svg width="100%" viewBox="0 0 1336 77" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 1H179.567L254.595 76H1081.4L1156.43 1H1336"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Line 2 (21%) */}
        <div className="absolute w-full h-[6.125rem] top-[21%]">
          <div className="absolute w-full h-full z-20">
            <svg width="100%" viewBox="0 0 1336 98" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id={`${uid}-line-gradient-2`}>
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="35%" stopColor="white" stopOpacity="1" />
                  <stop offset="65%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${uid}-gradient-mask-2`}>
                  <rect
                    className="mask-rect"
                    x="0"
                    y="0"
                    width="34%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-2)`}
                  />
                  <rect
                    className="mask-rect mask-rect-wave-2"
                    x="0"
                    y="0"
                    width="30%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-2)`}
                  />
                </mask>
              </defs>
              <path
                d="M0 1H107.5L182.528 97H1154L1229.03 1H1336"
                stroke="var(--mec-light-ink)"
                strokeWidth="3.5"
                mask={`url(#${uid}-gradient-mask-2)`}
              />
            </svg>
          </div>
          <div className="absolute w-full h-full z-10">
            <svg width="100%" viewBox="0 0 1336 98" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 1H107.5L182.528 97H1154L1229.03 1H1336"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Line 3 (68%) */}
        <div className="absolute w-full h-[6.125rem] top-[68%]">
          <div className="absolute w-full h-full z-20">
            <svg width="100%" viewBox="0 0 1336 98" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id={`${uid}-line-gradient-3`}>
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="35%" stopColor="white" stopOpacity="1" />
                  <stop offset="65%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${uid}-gradient-mask-3`}>
                  <rect
                    className="mask-rect mask-rect-reverse"
                    x="0"
                    y="0"
                    width="34%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-3)`}
                  />
                  <rect
                    className="mask-rect mask-rect-reverse mask-rect-wave-2"
                    x="0"
                    y="0"
                    width="30%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-3)`}
                  />
                </mask>
              </defs>
              <path
                d="M0 97H107.5L182.528 1H1154L1229.03 97H1336"
                stroke="var(--mec-light-ink)"
                strokeWidth="3.5"
                mask={`url(#${uid}-gradient-mask-3)`}
              />
            </svg>
          </div>
          <div className="absolute w-full h-full z-10">
            <svg width="100%" viewBox="0 0 1336 98" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0 97H107.5L182.528 1H1154L1229.03 97H1336"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>

        {/* Line 4 (81%) */}
        <div className="absolute w-full h-[4.8125rem] top-[81%]">
          <div className="absolute w-full h-full z-20">
            <svg width="100%" viewBox="0 0 1336 77" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id={`${uid}-line-gradient-4`}>
                  <stop offset="0%" stopColor="white" stopOpacity="0" />
                  <stop offset="35%" stopColor="white" stopOpacity="1" />
                  <stop offset="65%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>
                <mask id={`${uid}-gradient-mask-4`}>
                  <rect
                    className="mask-rect mask-rect-reverse"
                    x="0"
                    y="0"
                    width="32%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-4)`}
                  />
                  <rect
                    className="mask-rect mask-rect-reverse mask-rect-wave-2"
                    x="0"
                    y="0"
                    width="28%"
                    height="100%"
                    fill={`url(#${uid}-line-gradient-4)`}
                  />
                </mask>
              </defs>
              <path
                d="M1336 76H1156.43L1081.4 1H254.595L179.567 76H0"
                stroke="var(--mec-light-ink)"
                strokeWidth="3.2"
                mask={`url(#${uid}-gradient-mask-4)`}
              />
            </svg>
          </div>
          <div className="absolute w-full h-full z-10">
            <svg width="100%" viewBox="0 0 1336 77" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1336 76H1156.43L1081.4 1H254.595L179.567 76H0"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="relative z-20 mec-container text-center">
        <h2
          style={{
            fontSize: 'clamp(2.85rem, 6.2vw, 6.25rem)',
            lineHeight: 1.04,
            letterSpacing: '-0.04em',
          }}
          className="font-bold mb-11 text-[var(--mec-light-ink)]"
        >
          {headingLead}
          <br />
          <span className="text-[var(--mec-light-ink)]">
            {headingHighlight}
          </span>
        </h2>

        <Link
          href={routePath(ctaHref)}
          style={{
            color: 'var(--mec-light-ink)',
            fontSize: 'clamp(1.0625rem, 1.3vw, 1.25rem)',
          }}
          className="inline-flex items-center justify-center py-4.5 px-10 bg-[var(--lime)] text-black rounded-lg font-bold tracking-tight transition-[transform,box-shadow,background-color] duration-200 ease-in-out hover:-translate-y-0.5 hover:bg-[#b6ed2c] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[var(--mec-accent)] focus-visible:outline-offset-4"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
