import Link from 'next/link';
import ProgramYearOverview from '@/components/program-kpi-section';
import ProgramFutureCta from '@/components/program-future-cta';
import ProgramFourYearCurriculum from '@/components/program-four-year-curriculum';
import AnimatedSection from '@/components/ui/animated-section-with-gradient-and-dynamic-lines';
import ProgramImmersionSection from '@/components/program-immersion-section';
import VanishRun from '@/components/ui/hero-ascii-tunnel';
import ProgramMidCta from '@/components/program-mid-cta';
import ProgramOutcomeVideo from '@/components/program-outcome-video';
import Testimonial from '@/components/ui/testimonial';
import ProgramGraduateOutcomes from '@/components/program-graduate-outcomes';
import BlocksSection from '@/components/ui/blocks-section';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import HomeFaqSection from '@/components/ui/faq1';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';

export default function ProgramPageSections({ program }: { program: Program }) {
  const contactHref = `/contact-us?interest=${encodeURIComponent(program.title)}`;
  const isGeneralCse = program.slug === 'be-computer-science-engineering';
  const programFaqs = [
    {
      question: `What will I study in ${program.title}?`,
      answer: `Areas of study include ${program.curriculum.map(({ title }) => title).join(', ')}.`,
    },
    {
      question: `What career paths can I explore after ${program.title}?`,
      answer: `Possible paths include ${program.careers.join(', ')}.`,
    },
  ];

  return <>
    <span id="program-content" aria-hidden="true" />
    <ProgramYearOverview program={program} />
    <ProgramFutureCta program={program} applyHref={contactHref} />
    <ProgramFourYearCurriculum program={program} applyHref={contactHref} />
    <AnimatedSection ctaHref={contactHref} />
    <ProgramImmersionSection program={program} />
    <VanishRun ariaLabel="Build at the speed of thought">
      <h2
        style={{
          fontSize: 'clamp(2.85rem, 6.2vw, 5.75rem)',
          lineHeight: 1.0,
          letterSpacing: '-0.045em',
        }}
        className="m-0 font-sans font-bold text-white text-balance"
      >
        Build at the speed of{' '}
        <span className="text-[#d9ff00]">thought</span>
      </h2>
      <p
        style={{
          fontSize: 'clamp(1rem, 1.35vw, 1.25rem)',
          lineHeight: 1.55,
        }}
        className="m-0 max-w-xl font-sans text-[#a3a3a3]"
      >
        From semester-one prototypes to shipped systems, step inside a campus engineered for rapid iteration.
      </p>
      <Link
        href={sitePath(contactHref)}
        style={{
          color: '#0a0a0a',
          fontSize: 'clamp(1rem, 1.25vw, 1.1875rem)',
        }}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#d9ff00] px-10 py-4 font-sans font-bold tracking-tight transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#d9ff00] focus-visible:outline-offset-4"
      >
        Get started
      </Link>
    </VanishRun>
    <BlocksSection actionHref={contactHref} />
    <ProgramMidCta program={program} actionHref={contactHref} />
    <ProgramOutcomeVideo program={program} />
    <Testimonial />
    <ProgramGraduateOutcomes />
    <CareerNextStepCta programsHref={sitePath('/programs')} admissionsHref={sitePath(contactHref)} />
    <HomeFaqSection programFaqs={isGeneralCse ? undefined : programFaqs} />
  </>;
}
