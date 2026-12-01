'use client';

import { sitePath } from '@/lib/site-path';
import { ArrowRight, Download } from 'lucide-react';
import type { ReactNode } from 'react';
import './hero-section.css';

export default function HeroSection({ announcement = 'New announcement on your inbox', applyHref = '#apply', brochureHref = '#brochure', heading = 'Build apps faster with ui components', punchline, description = 'Build sleek, consistent UIs without wrestling with design systems, our components handle the heavy lifting so you can ship faster.', primaryLabel = 'Apply Now', secondaryLabel = 'Download Brochure', children, showDescription = true, showActions = true, showHeading = true, showAnnouncement = true }: { announcement?: string; applyHref?: string; brochureHref?: string; heading?: string; punchline?: string; description?: ReactNode; primaryLabel?: string; secondaryLabel?: string; children?: ReactNode; showDescription?: boolean; showActions?: boolean; showHeading?: boolean; showAnnouncement?: boolean }) {
  return (
    <section
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-24 text-sm text-[#050040]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(5, 0, 64, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(5, 0, 64, 0.06) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white via-white/75 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black,transparent)]" />
      {(showAnnouncement || showHeading || showDescription || showActions) && <div className="mec-grid-hero__content">
        {showAnnouncement && <div className="mec-grid-hero__announcement">
          <span>{announcement}</span>
          <a href={sitePath(applyHref)}>
            <span>Read more</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>}

        {showHeading && <h2>{heading}</h2>}
        {punchline && <p className="mec-grid-hero__punchline">{punchline}</p>}

        {showDescription && <p>{description}</p>}

        {showActions && <div className="mec-grid-hero__actions">
          <a href={sitePath(applyHref)} className="mec-hero-apply">
            {primaryLabel} <ArrowRight />
          </a>
          <a href={sitePath(brochureHref)} className="mec-hero-brochure">
            {secondaryLabel === 'Download Brochure' ? <><Download /> {secondaryLabel}</> : secondaryLabel}
          </a>
        </div>}
      </div>}
      {children}
    </section>
  );
}
