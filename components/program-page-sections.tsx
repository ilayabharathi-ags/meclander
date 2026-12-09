import ProgramYearOverview from '@/components/program-kpi-section';
import ProgramFutureCta from '@/components/program-future-cta';
import ProgramFourYearCurriculum from '@/components/program-four-year-curriculum';
import ProgramImmersionSection from '@/components/program-immersion-section';
import ProgramMidCta from '@/components/program-mid-cta';
import ProgramOutcomeVideo from '@/components/program-outcome-video';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import Testimonial from '@/components/ui/testimonial';
import ProgramGraduateOutcomes from '@/components/program-graduate-outcomes';
import ProgramImmersionsEditorial from '@/components/program-immersions-editorial';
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
    <ProgramImmersionSection program={program} />
    <ProgramMidCta program={program} actionHref={contactHref} />
    <ProgramImmersionsEditorial />
    <ProgramOutcomeVideo program={program} />
    <BlocksSection actionHref={contactHref} />
    <CoverFlowCarousel />
    <Testimonial />
    <ProgramGraduateOutcomes />
    <CareerNextStepCta programsHref={sitePath('/programs')} admissionsHref={sitePath(contactHref)} />
    <HomeFaqSection programFaqs={isGeneralCse ? undefined : programFaqs} />
  </>;
}
