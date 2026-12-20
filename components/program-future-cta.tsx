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

const WAVE_CREST_PATH =
  'M 0 2 C 130 2 230 28 360 28 C 490 28 590 2 720 2 C 850 2 950 28 1080 28 C 1210 28 1310 2 1440 2 C 1570 2 1670 28 1800 28 C 1930 28 2030 2 2160 2 C 2290 2 2390 28 2520 28 C 2650 28 2750 2 2880 2 L 2880 34 L 0 34 Z';

const WAVE_TROUGH_PATH =
  'M 0 28 C 130 28 230 2 360 2 C 490 2 590 28 720 28 C 850 28 950 2 1080 2 C 1210 2 1310 28 1440 28 C 1570 28 1670 2 1800 2 C 1930 2 2030 28 2160 28 C 2290 28 2390 2 2520 2 C 2650 2 2750 28 2880 28 L 2880 34 L 0 34 Z';

/**
 * Full-viewport tideline CTA section featuring a rising accent wave,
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
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setSeen(true);
        }
      },
      { threshold: 0.04, rootMargin: '120px 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const shortCode = programShortCodes[program.slug] ?? program.degree;
  const programEyebrow = `${program.degree.toUpperCase()} ${program.title.toUpperCase()} • TNEA CODE 1203`;

  return (
    <section
      ref={sectionRef}
      className="program-future-cta mec-light-section"
      data-variant={variant}
      data-seen={seen}
      data-inview={inView}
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
        <div className="program-future-cta__ocean" aria-hidden="true">
          <div className="program-future-cta__tide program-future-cta__tide--back">
            <div className="program-future-cta__wave-track program-future-cta__wave-track--back">
              <svg viewBox="0 0 2880 32" preserveAspectRatio="none">
                <path d={WAVE_TROUGH_PATH} />
              </svg>
            </div>
            <div className="program-future-cta__wave-fill" />
          </div>

          <div className="program-future-cta__tide program-future-cta__tide--front">
            <div className="program-future-cta__wave-track program-future-cta__wave-track--front">
              <svg viewBox="0 0 2880 32" preserveAspectRatio="none">
                <path d={WAVE_CREST_PATH} />
              </svg>
            </div>
            <div className="program-future-cta__wave-fill" />
          </div>
        </div>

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
