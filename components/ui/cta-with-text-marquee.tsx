'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';

interface VerticalMarqueeProps {
  children: ReactNode;
  pauseOnHover?: boolean;
  reverse?: boolean;
  className?: string;
  speed?: number;
  onItemsRef?: (items: HTMLElement[]) => void;
}

export function VerticalMarquee({
  children,
  pauseOnHover = false,
  reverse = false,
  className,
  speed = 30,
  onItemsRef,
}: VerticalMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (onItemsRef && containerRef.current) {
      const items = Array.from(
        containerRef.current.querySelectorAll('.marquee-item'),
      ) as HTMLElement[];
      onItemsRef(items);
    }
  }, [onItemsRef]);

  return (
    <div
      ref={containerRef}
      className={cn('group flex flex-col overflow-hidden', className)}
      style={
        {
          '--duration': `${speed}s`,
        } as CSSProperties
      }
    >
      <div
        className={cn(
          'flex shrink-0 flex-col animate-marquee-vertical motion-reduce:animate-none',
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
      >
        {children}
      </div>
      <div
        className={cn(
          'flex shrink-0 flex-col animate-marquee-vertical motion-reduce:hidden',
          reverse && '[animation-direction:reverse]',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        aria-hidden="true"
      >
        {children}
      </div>
    </div>
  );
}

const defaultMarqueeItems = [
  'Lead capture',
  'Operations',
  'Customer support',
  'Voice agents',
  'Rescue & Migration',
];

export type CtaMarqueeAction = {
  label: string;
  href: string;
};

export type CTAWithVerticalMarqueeProps = {
  eyebrow?: string;
  heading?: ReactNode;
  headingAs?: 'h1' | 'h2';
  headingId?: string;
  description?: string;
  primaryCta?: CtaMarqueeAction;
  secondaryCta?: CtaMarqueeAction;
  items?: string[];
  speed?: number;
  pauseOnHover?: boolean;
  footerNote?: {
    label: string;
    href?: string;
  } | null;
  className?: string;
};

export default function CTAWithVerticalMarquee({
  eyebrow,
  heading = 'Start With One Agent',
  headingAs = 'h2',
  headingId,
  description = "Pick one workflow. Dali Agents builds a fixed-scope agent against an acceptance test agreed upfront. It works - or you don't pay.",
  primaryCta = { label: 'START WITH ONE AGENT', href: '/contact-us' },
  secondaryCta = { label: 'GET A FIXED QUOTE', href: '/programs' },
  items = defaultMarqueeItems,
  speed = 20,
  pauseOnHover = true,
  footerNote = null,
  className,
}: CTAWithVerticalMarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marqueeContainer = marqueeRef.current;
    if (!marqueeContainer) return;

    let frame = 0;

    const updateOpacity = () => {
      const marqueeNodes = marqueeContainer.querySelectorAll('.marquee-item');
      const containerRect = marqueeContainer.getBoundingClientRect();
      if (!containerRect.height) return;
      const centerY = containerRect.top + containerRect.height / 2;
      const maxDistance = containerRect.height / 2;

      marqueeNodes.forEach((node) => {
        const itemRect = node.getBoundingClientRect();
        const itemCenterY = itemRect.top + itemRect.height / 2;
        const distance = Math.abs(centerY - itemCenterY);
        const normalizedDistance = Math.min(distance / maxDistance, 1);
        const opacity = 1 - normalizedDistance * 0.78;
        (node as HTMLElement).style.opacity = opacity.toFixed(3);
      });
    };

    const tick = () => {
      updateOpacity();
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const HeadingTag = headingAs;

  return (
    <div
      className={cn(
        'w-full min-h-[78svh] bg-background text-foreground flex items-center justify-center px-[var(--mec-page-gutter)] py-20 lg:py-28 overflow-hidden',
        className,
      )}
    >
      <div className="w-full max-w-[1680px] animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 lg:gap-24 items-center">
          {/* Left Content */}
          <div className="space-y-7 lg:space-y-9 max-w-2xl">
            {eyebrow ? (
              <p className="type-eyebrow text-[var(--mec-accent)]">{eyebrow}</p>
            ) : null}

            <HeadingTag
              id={headingId}
              className="!text-[clamp(2.5rem,4.6vw,4.75rem)] font-semibold !leading-[1.05] !tracking-[-0.04em] text-foreground animate-fade-in-up [animation-delay:150ms]"
            >
              {heading}
            </HeadingTag>

            <p className="!text-[clamp(1.0625rem,1.3vw,1.375rem)] text-muted-foreground !leading-[1.55] max-w-[44ch] animate-fade-in-up [animation-delay:300ms]">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2 animate-fade-in-up [animation-delay:450ms]">
              <Link
                href={primaryCta.href}
                className="group relative inline-flex min-h-14 items-center justify-center px-8 py-4 bg-foreground !text-background rounded-lg text-sm sm:text-[15px] font-semibold tracking-wider uppercase overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:bg-[var(--mec-accent)] hover:!text-[var(--mec-button-text)] hover:shadow-lg"
              >
                <span className="relative z-10">{primaryCta.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700"
                />
              </Link>

              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="group relative inline-flex min-h-14 items-center justify-center px-8 py-4 bg-[#16181c] !text-foreground rounded-lg text-sm sm:text-[15px] font-semibold tracking-wider uppercase border border-white/18 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-[var(--mec-accent)]/70 hover:!text-[var(--mec-accent)] hover:shadow-lg"
                >
                  <span className="relative z-10">{secondaryCta.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-700"
                  />
                </Link>
              ) : null}
            </div>
          </div>

          {/* Right Vertical Marquee */}
          <div
            ref={marqueeRef}
            className="relative h-[440px] sm:h-[580px] lg:h-[720px] flex items-center justify-center animate-fade-in-up [animation-delay:300ms]"
          >
            <div className="relative w-full h-full">
              <VerticalMarquee speed={speed} pauseOnHover={pauseOnHover} className="h-full">
                {items.map((item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    className="text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-light leading-[1.08] tracking-tight py-5 sm:py-7 lg:py-8 text-foreground marquee-item select-none"
                  >
                    {item}
                  </div>
                ))}
              </VerticalMarquee>

              {/* Top vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-32 sm:h-44 lg:h-56 bg-gradient-to-b from-background via-background/60 to-transparent z-10"
              />

              {/* Bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 sm:h-44 lg:h-56 bg-gradient-to-t from-background via-background/60 to-transparent z-10"
              />
            </div>
          </div>
        </div>

        {footerNote ? (
          <div className="mt-10 flex justify-center">
            {footerNote.href ? (
              <a
                href={footerNote.href}
                target="_blank"
                rel="noreferrer"
                className="text-[11px] tracking-wide text-muted-foreground/70 transition-colors hover:text-muted-foreground"
              >
                {footerNote.label}
              </a>
            ) : (
              <span className="text-[11px] tracking-wide text-muted-foreground/70">
                {footerNote.label}
              </span>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
