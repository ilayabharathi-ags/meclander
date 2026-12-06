import ProgramKpiSection from '@/components/program-kpi-section';
import EducationFunding from '@/components/education-funding';
import LearningMethodology from '@/components/learning-methodology';
import AiFirstSection from '@/components/ui/ai-first-section';
import { ScrollingFeatureShowcase } from '@/components/ui/interactive-scrolling-story-component';
import { Hero as ImageTextHero } from '@/components/ui/hero-with-image-text-and-two-buttons';
import { FAQSection } from '@/components/ui/faq-section-shadcnui';
import { TestimonialsSection } from '@/components/ui/testimonials-6';
import AboutLearningComparison from '@/components/about-learning-comparison';
import BlocksSection from '@/components/ui/blocks-section';
import AdmissionsCta from '@/components/admissions-cta';
import CareerPathCards from '@/components/ui/career-path-cards';
import { Feature as PlacementFeature } from '@/components/ui/feature';
import AboutMentorSessions from '@/components/about-mentor-sessions';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import { sitePath } from '@/lib/site-path';

export default function ProgramPageSections({ programTitle }: { programTitle: string }) {
  const interest = encodeURIComponent(programTitle);
  const contactHref = `/contact-us?interest=${interest}`;

  return <>
    <span id="program-content" aria-hidden="true" />
    <ProgramKpiSection />
    <ScrollingFeatureShowcase applyHref={contactHref} brochureHref={contactHref} />
    <LearningMethodology />
    <AiFirstSection />
    <EducationFunding />
    <ImageTextHero />
    <FAQSection />
    <TestimonialsSection />
    <AboutLearningComparison />
    <BlocksSection actionHref={contactHref} />
    <AdmissionsCta />
    <CareerPathCards />
    <PlacementFeature />
    <AboutMentorSessions />
    <CareerNextStepCta programsHref={sitePath("/programs")} admissionsHref={sitePath(contactHref)} />
  </>;
}
