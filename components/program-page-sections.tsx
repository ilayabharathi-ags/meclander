import ProgramYearOverview from '@/components/program-kpi-section';
import CseHandsOnLearning from '@/components/cse-hands-on-learning';
import CompanyLogoShowcase from '@/components/company-logo-showcase';
import StartupTools from '@/components/startup-tools';
import CseTestimonials from '@/components/cse-testimonials';
import AiFirstSection from '@/components/ui/ai-first-section';
import BlocksSection from '@/components/ui/blocks-section';
import { AiBootcampGrid } from '@/components/ui/ai-bootcamps';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import HomeFaqSection from '@/components/ui/faq1';
import { studentTestimonials } from '@/components/ui/testimonial';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';

const testimonials = studentTestimonials.map(({ id, name, role, quote, description }) => ({
  id, name, role, quote, description,
}));

export default function ProgramPageSections({ program }: { program: Program }) {
  const contactHref = `/contact-us?interest=${encodeURIComponent(program.title)}`;
  const isGeneralCse = program.slug === 'be-computer-science-engineering';
  const activities = [...program.cards, ...program.steps];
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
    <ProgramYearOverview
      program={program}
      heading={isGeneralCse ? <>A Four-Year B.Tech in <em>Computer Science &amp; AI</em></> : undefined}
    />
    <CseHandsOnLearning
      description={isGeneralCse ? undefined : program.sectionTitle}
      items={isGeneralCse ? undefined : activities}
    />
    <AiFirstSection />
    <CompanyLogoShowcase id="build-with-ai-title" heading="Build what’s next" highlight="with AI." />
    <StartupTools applyHref={contactHref} />
    <CseTestimonials entries={testimonials} />
    <BlocksSection actionHref={contactHref} />
    <AiBootcampGrid />
    <CareerNextStepCta programsHref={sitePath('/programs')} admissionsHref={sitePath(contactHref)} />
    <HomeFaqSection programFaqs={isGeneralCse ? undefined : programFaqs} />
  </>;
}
