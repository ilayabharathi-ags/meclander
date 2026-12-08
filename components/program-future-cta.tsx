'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  floatingMobileIcons,
  floatingSplitIcons,
  floatingWaveIcons,
} from '@/components/ui/floating-icons-demo';
import { FloatingIconsHero } from '@/components/ui/floating-icons-hero-section';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';
import './program-future-cta.css';

const programShortCodes: Record<string, string> = {
  'be-computer-science-engineering': 'CSE',
  'btech-artificial-intelligence-data-science-aids': 'AI & DS',
  'be-computer-science-engineering-aiml': 'AI & ML',
  'be-computer-science-business-systems-csbs': 'CSBS',
  'btech-information-technology-it': 'IT',
  'be-computer-science-engineering-cyber-security': 'Cyber Security',
};

/**
 * Full-viewport tideline CTA section featuring a rising neon-lime wave,
 * waterline floating CTAs, and an interactive field of floating technology icons.
 */
export default function ProgramFutureCta({
  program,
  applyHref,
  syllabusHref = '#program-year-title',
  headingId = 'program-future-cta-title',
  variant = 'centered',
}: {
  program: Program;
  applyHref: string;
  syllabusHref?: string;
  headingId?: string;
  variant?: 'centered' | 'split';
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const shortCode = programShortCodes[program.slug] ?? program.degree;
  const programEyebrow = `${program.degree.toUpperCase()} ${program.title.toUpperCase()} • TNEA CODE 1203`;

  return (
    <section
      ref={sectionRef}
      className="program-future-cta"
      data-variant={variant}
      data-seen={seen}
      aria-labelledby={headingId}
    >
      <div className="program-future-cta__top">
        <div className="program-future-cta__actions">
          <a className="program-future-cta__primary" href={sitePath(applyHref)}>
            <span>Apply for {shortCode} 2026</span>
            <ArrowRight data-icon-size="small" aria-hidden="true" />
          </a>
          <a className="program-future-cta__secondary" href={syllabusHref}>
            Explore {shortCode} Syllabus
          </a>
        </div>
      </div>

      <div className="program-future-cta__bottom">
        <div className="program-future-cta__water program-future-cta__water-back" aria-hidden="true" />
        <div className="program-future-cta__water">
          <FloatingIconsHero
            embedded
            layout={variant}
            eyebrow={programEyebrow}
            className="program-future-cta__icons-hero"
            headingId={headingId}
            title="A World of Innovation"
            subtitle="Explore a universe of possibilities with our platform, connecting you to the tools and technologies that shape the future."
            ctaText="Join the Revolution"
            ctaHref={sitePath(applyHref)}
            icons={floatingWaveIcons}
            splitIcons={floatingSplitIcons}
            mobileIcons={floatingMobileIcons}
          />
        </div>
      </div>
    </section>
  );
}
