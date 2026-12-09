'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ParallaxPillar = {
  code: string;
  title: string;
  copy: string;
};

export type ParallaxFeatureItem = {
  id: string | number;
  index?: string;
  shortLabel?: string;
  titleLead: string;
  titleEmphasis?: string;
  description: string;
  statementEyebrow?: string;
  statementLines: [string, string, string];
  statementSummary: string;
  imageUrl: string;
  imageAlt?: string;
  imagePosition?: string;
  cropCeiling?: boolean;
  imageCaption?: string;
  imageMetric?: string;
  pillars?: ParallaxPillar[];
  ctaLabel?: string;
  ctaHref?: string;
};

export type ParallaxScrollFeatureSectionProps = {
  id?: string;
  eyebrow?: string;
  eyebrowCounter?: string;
  heading?: string;
  subheading?: string;
  scrollHint?: string;
  items?: ParallaxFeatureItem[];
  className?: string;
};

const DEFAULT_ITEMS: ParallaxFeatureItem[] = [
  {
    id: 'industry',
    index: '01',
    shortLabel: 'Industry',
    titleLead: 'Industry',
    titleEmphasis: 'Immersion.',
    description:
      'Step inside active technology companies, shadow engineering teams, and experience real production workflows first-hand.',
    statementEyebrow: 'THE EXPERIENCE',
    statementLines: ['Real Companies.', 'Real Engineering.', 'Every Semester.'],
    statementSummary:
      'Company visits, team shadowing and hands-on exposure to real product and engineering workflows.',
    imageUrl: '/hero-poster.webp',
    imageAlt: 'MEC engineering students collaborating inside studio workshops',
    imagePosition: '50% 68%',
    cropCeiling: true,
    imageCaption: 'BUILD STUDIO & PARTNER VISITS · CHENNAI',
    imageMetric: '50+ ENGINEERING TEAMS',
  },
];

function ImmersionTrackSection({
  section,
  rowIndex,
}: {
  section: ParallaxFeatureItem;
  rowIndex: number;
}) {
  const isReversed = rowIndex % 2 === 1;
  const indexLabel = section.index ?? String(rowIndex + 1).padStart(2, '0');

  return (
    <div
      id={`immersion-${section.id}`}
      data-track-stack
      style={{ zIndex: rowIndex + 1 }}
      className="w-full min-h-[100svh] scroll-mt-0 md:sticky md:top-0 bg-transparent"
    >
      <div
        data-track-card
        className="relative w-full min-h-[100svh] bg-[#080808] border-t border-[rgba(255,255,255,0.18)] md:rounded-t-[20px] overflow-hidden px-5 sm:px-8 lg:px-12 xl:px-16 pt-[60px] pb-7 lg:pt-[clamp(48px,6svh,72px)] lg:pb-[clamp(24px,3.2svh,44px)] flex flex-col"
      >
        {/* Main Split Grid: Mobile Stacked Order (1→Photo→3→4) & Alternating 45:55 / 55:45 Desktop Split */}
      <div
        className={cn(
          'w-full flex-1 min-h-0 flex flex-col lg:grid gap-y-6 lg:gap-y-0 lg:gap-x-10 xl:gap-x-12 items-stretch',
          isReversed
            ? 'lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)]'
            : 'lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]',
        )}
      >
        {/* Content Column Wrapper: contents on mobile for flow ordering; minimalist editorial stack alternating left/right on desktop */}
        <div
          className={cn(
            'contents lg:flex lg:flex-col lg:justify-center lg:gap-[clamp(28px,4svh,44px)] lg:row-start-1 lg:min-w-0',
            isReversed ? 'lg:col-start-2' : 'lg:col-start-1',
          )}
        >
          {/* Oversized Editorial Headline & Concise Lead */}
          <div className="order-1 lg:order-none min-w-0">
            <h3
              style={{
                fontSize: 'clamp(2.8rem, min(4.8vw, 7.6svh), 5.6rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.04em',
              }}
              className="m-0 font-bold text-white"
            >
              <span className="block whitespace-nowrap">
                <span className="text-[#d9ff00] tabular-nums mr-3">{indexLabel}</span>
                <span>{section.titleLead}</span>
              </span>
              {section.titleEmphasis ? (
                <em className="block font-serif italic font-normal text-white mt-1">
                  {section.titleEmphasis}
                </em>
              ) : null}
            </h3>

            <p
              style={{
                fontSize: 'clamp(1rem, min(1.16vw, 2svh), 1.25rem)',
                lineHeight: 1.5,
              }}
              className="mt-5 lg:mt-6 max-w-[460px] text-[#a3a3a3] text-pretty"
            >
              {section.description}
            </p>
          </div>

          {/* Horizontal CTA */}
          {section.ctaLabel && section.ctaHref ? (
            <div className="order-3 lg:order-none min-w-0">
              <Link
                href={section.ctaHref}
                className="group pt-5 border-t border-[rgba(255,255,255,0.14)] flex items-center justify-between gap-4 text-[17px] xl:text-[18px] font-medium text-[#d9ff00] focus-visible:outline-2 focus-visible:outline-[#d9ff00] focus-visible:outline-offset-4"
              >
                <span className="transition-colors duration-150 group-hover:text-white">
                  {section.ctaLabel}
                </span>
                <span className="size-11 rounded-full border border-[#d9ff00] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#d9ff00]">
                  <ArrowUpRight
                    className="size-4 text-[#d9ff00] transition-[transform,color] duration-200 group-hover:text-[#080808] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          ) : null}

          {/* Minimal Three-Column Takeaways */}
          {section.pillars && section.pillars.length > 0 ? (
            <div className="order-4 lg:order-none min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 border-t border-[rgba(255,255,255,0.14)] pt-5">
              {section.pillars.map((pillar) => (
                <div
                  key={pillar.code}
                  className="sm:px-3 first:sm:pl-0 last:sm:pr-0 sm:border-l sm:border-[rgba(255,255,255,0.14)] first:sm:border-l-0 min-w-0"
                >
                  <span className="block text-[11px] font-bold tracking-[0.16em] text-[#d9ff00] tabular-nums mb-1">
                    {pillar.code}
                  </span>
                  <h4 className="m-0 text-[15px] xl:text-[17px] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h4>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* 55% Desktop Photography Alternating Left/Right */}
        <div
          className={cn(
            'order-2 lg:order-none lg:row-start-1 relative w-full min-h-[280px] sm:min-h-[420px] lg:min-h-0 lg:h-full bg-[#101010] overflow-hidden rounded-none',
            isReversed ? 'lg:col-start-1' : 'lg:col-start-2',
          )}
        >
          <Image
            src={section.imageUrl}
            alt={section.imageAlt ?? `${section.titleLead} ${section.titleEmphasis ?? ''}`}
            fill
            sizes="(max-width: 1023px) 100vw, 55vw"
            className={cn(
              'object-cover',
              section.cropCeiling && 'scale-[1.24] origin-[50%_88%]',
            )}
            style={{ objectPosition: section.imagePosition ?? '50% 45%' }}
          />
        </div>
      </div>
      <span
        data-track-dim
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 bg-black opacity-0 will-change-[opacity]"
      />
      </div>
    </div>
  );
}

/**
 * Full-viewport editorial immersion tracks pairing sticky-stacking card scroll transitions,
 * horizontal clip-path photo reveals, and oversized Swiss typography.
 */
export function ParallaxScrollFeatureSection({
  id,
  eyebrow = 'IMMERSIONS AT MEC',
  heading = 'Learning Beyond the Classroom.',
  items = DEFAULT_ITEMS,
  className,
}: ParallaxScrollFeatureSectionProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const count = items.length;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      '(min-width: 768px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)',
      () => {
        const sections = Array.from(
          stackRef.current?.querySelectorAll<HTMLElement>('[data-track-stack]') ?? [],
        );

        const isStickyStack = sections.some(
          (section) => getComputedStyle(section).position === 'sticky',
        );
        if (!isStickyStack) return;

        sections.forEach((section, index) => {
          gsap.set(section, { zIndex: index + 1 });

          if (index >= sections.length - 1) return;

          const dim = section.querySelector<HTMLElement>('[data-track-dim]');
          const nextSection = sections[index + 1];

          if (dim && nextSection) {
            gsap.fromTo(
              dim,
              { opacity: 0 },
              {
                opacity: 0.56,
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
      stackRef,
    );

    return () => media.revert();
  }, [count]);

  return (
    <section
      id={id}
      aria-label={heading}
      style={{ backgroundColor: '#000000' }}
      className={cn('w-full bg-black text-white overflow-x-clip', className)}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 pt-20 sm:pt-24 pb-10 sm:pb-12">
        <div className="flex items-center gap-4 mb-6">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#a3a3a3] whitespace-nowrap">
            <span className="size-[7px] rounded-full bg-[#d9ff00]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </span>
          <span className="flex-1 h-px bg-[rgba(255,255,255,0.14)]" aria-hidden="true" />
        </div>

        <h2
          style={{
            fontSize: 'clamp(2.25rem, 4.6vw, 4.35rem)',
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
          }}
          className="m-0 font-bold text-white text-balance max-w-4xl"
        >
          {heading}
        </h2>
      </div>

      <div ref={stackRef} className="relative isolate flex flex-col w-full bg-black">
        {items.map((section, index) => (
          <ImmersionTrackSection
            key={section.id}
            section={section}
            rowIndex={index}
          />
        ))}
      </div>
    </section>
  );
}

export const Component = ParallaxScrollFeatureSection;
export default ParallaxScrollFeatureSection;
