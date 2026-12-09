'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { type CSSProperties, type ReactNode } from 'react';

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
  speed = 28,
  footerNote = null,
  className,
}: CTAWithVerticalMarqueeProps) {
  const HeadingTag = headingAs;
  const unitItems = items.length < 8 ? [...items, ...items] : items;
  const duplicatedItems = [...unitItems, ...unitItems];

  return (
    <div
      className={cn(
        'w-full min-h-screen bg-black text-foreground flex items-stretch justify-center px-[var(--mec-page-gutter)] py-0 overflow-hidden',
        className,
      )}
    >
      <div className="w-full max-w-[1680px] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-12 lg:gap-20 items-stretch w-full">
          {/* Left Content */}
          <div className="space-y-7 lg:space-y-9 max-w-2xl self-center pt-12 pb-2 lg:py-16">
            {eyebrow ? (
              <p className="type-eyebrow text-[var(--mec-accent)]">{eyebrow}</p>
            ) : null}

            <HeadingTag
              id={headingId}
              className="!text-[clamp(2.5rem,4.6vw,4.75rem)] font-semibold !leading-[1.05] !tracking-[-0.04em] text-foreground"
            >
              {heading}
            </HeadingTag>

            <p className="!text-[clamp(1.0625rem,1.3vw,1.375rem)] text-muted-foreground !leading-[1.55] max-w-[44ch]">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={primaryCta.href}
                className="group relative inline-flex min-h-14 items-center justify-center px-8 py-4 bg-foreground !text-background rounded-lg text-sm sm:text-[15px] font-semibold tracking-wider uppercase overflow-hidden transition-colors duration-200 hover:bg-[var(--mec-accent)] hover:!text-[var(--mec-button-text)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--mec-accent)]"
              >
                <span className="relative z-10">{primaryCta.label}</span>
              </Link>

              {secondaryCta ? (
                <Link
                  href={secondaryCta.href}
                  className="group relative inline-flex min-h-14 items-center justify-center px-8 py-4 bg-[#16181c] !text-foreground rounded-lg text-sm sm:text-[15px] font-semibold tracking-wider uppercase border border-white/18 overflow-hidden transition-colors duration-200 hover:border-[var(--mec-accent)]/70 hover:!text-[var(--mec-accent)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--mec-accent)]"
                >
                  <span className="relative z-10">{secondaryCta.label}</span>
                </Link>
              ) : null}
            </div>
          </div>

          {/* Right Vertical Marquee — non-interactive continuous auto-scroll with fade masks */}
          <div
            className="relative h-[80vh] lg:h-screen w-full overflow-hidden pointer-events-none select-none"
            aria-label="Program highlights and career tracks"
          >
            <div
              className="relative h-full w-full overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
              }}
            >
              <div
                className="mec-vertical-marquee-track"
                style={{ '--marquee-duration': `${speed}s` } as CSSProperties}
              >
                {duplicatedItems.map((item, idx) => (
                  <div
                    key={`${item}-${idx}`}
                    aria-hidden={idx >= items.length ? 'true' : undefined}
                    className="text-[1.625rem] sm:text-3xl lg:text-[2.65rem] xl:text-[3rem] font-medium text-white tracking-tight leading-[1.18] marquee-item"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-black to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-black to-transparent z-10"
            />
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
