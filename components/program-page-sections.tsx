import Image from 'next/image';
import Link from 'next/link';
import ProgramYearOverview from '@/components/program-kpi-section';
import ProgramFutureCta from '@/components/program-future-cta';
import ProgramFourYearCurriculum from '@/components/program-four-year-curriculum';
import AnimatedSection from '@/components/ui/animated-section-with-gradient-and-dynamic-lines';
import ProgramImmersionSection from '@/components/program-immersion-section';
import VanishRun from '@/components/ui/hero-ascii-tunnel';
import LabToProduction from '@/components/ui/lab-to-production';
import CareerPathCards from '@/components/ui/career-path-cards';
import Testimonial from '@/components/ui/testimonial';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import HomeFaqSection from '@/components/ui/faq1';
import { Breadcrumbs } from '@/components/seo/breadcrumbs';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';

export default function ProgramPageSections({ program }: { program: Program }) {
  const contactHref = `/contact-us?interest=${encodeURIComponent(program.title)}`;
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
        className="m-0 font-bold text-[var(--mec-light-ink)] text-balance"
      >
        Build at the speed of{' '}
        <span className="text-[var(--mec-light-ink)]">thought</span>
      </h2>
      <p
        style={{
          fontSize: 'clamp(1rem, 1.35vw, 1.25rem)',
          lineHeight: 1.55,
        }}
        className="m-0 max-w-xl text-[var(--mec-light-ink)]"
      >
        From semester-one prototypes to shipped systems, step inside a campus engineered for rapid iteration.
      </p>
      <Link
        href={contactHref}
        style={{
          color: 'var(--mec-light-ink)',
          fontSize: 'clamp(1rem, 1.25vw, 1.1875rem)',
        }}
        className="mt-2 inline-flex items-center justify-center rounded-lg bg-[var(--lime)] px-10 py-4 font-bold tracking-tight transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-[#b6ed2c] focus-visible:outline-2 focus-visible:outline-[var(--mec-accent)] focus-visible:outline-offset-4"
      >
        Get started
      </Link>
    </VanishRun>
    <div className="home-internships-admissions">
      <div className="home-internships-admissions-media" aria-hidden="true">
        <Image
          src={sitePath('/images/campus-media/hero-poster-video.webp')}
          alt=""
          width={1200}
          height={794}
          sizes="100vw"
          loading="lazy"
          unoptimized
        />
      </div>
      <LabToProduction placementHref={sitePath('/home#placement-program')} />
      <CareerPathCards outcomeLayout />
    </div>
    <Testimonial />
    <CareerNextStepCta programsHref={sitePath('/programs')} admissionsHref={sitePath(contactHref)} />
    <div className="bg-white text-black">
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/home' },
          { name: 'Programs', path: '/programs' },
          { name: `${program.degree} ${program.title}`, path: `/programs/${program.slug}` },
        ]}
        className="mec-container py-4"
      />
    </div>
    <HomeFaqSection programFaqs={programFaqs} />
  </>;
}
