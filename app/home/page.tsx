import FirstHomeHero from '@/components/first-home-hero';
import './hero.css';
import './section-headings.css';
import EducationFunding from '@/components/education-funding';
import StatsBento from '@/components/ui/stats-bento';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import AboutLearningComparison from "@/components/about-learning-comparison";
import AboutMentorSessions from "@/components/about-mentor-sessions";
import AdmissionsCta from '@/components/admissions-cta';
import CompanyLogoShowcase, { TechnicalSkillsGrid } from '@/components/company-logo-showcase';
import { Feature } from "@/components/ui/feature";
import CareerPathCards from "@/components/ui/career-path-cards";
import LearningMethodology from '@/components/learning-methodology';
import MecStackingJourney from '@/components/ui/mec-stacking-journey';
import { FAQSection } from '@/components/ui/faq-section-shadcnui';
import { TestimonialsSection } from '@/components/ui/testimonials-6';
import ProgramStack from '@/components/ui/program-stack';
import { LogoCloud } from '@/components/ui/logo-cloud-2';
import AiFirstSection from '@/components/ui/ai-first-section';
import { TidelineCta } from "@/components/ui/tideline-cta";
import { sitePath } from "@/lib/site-path";
import { AiBootcamps } from "@/components/ui/ai-bootcamps";
import BlocksSection from '@/components/ui/blocks-section';
import './design-consistency.css';

export default function Home() {
  return (
    <main className="mec-home-page">
      <FirstHomeHero />
      <section aria-label="Awards" className="px-[var(--mec-page-gutter)]">
        <div className="relative mx-auto aspect-video w-full max-w-[76rem] overflow-hidden bg-white">
          <video
            className="pointer-events-none absolute inset-0 size-full object-contain"
            src={sitePath("/awards/awards-showcase.mp4")}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        </div>
        <ul className="sr-only">
          <li>Emerging Engineering College Award, The Times of India, 2026</li>
          <li>Excellence in Infrastructure &amp; Sustainable Campus, Times Education Icons, 2026</li>
          <li>Award of Excellence, Imarticus Learning, 8 August 2026</li>
        </ul>
      </section>
      <MecStackingJourney />
      <ProgramStack />
      <EducationFunding />
      <TidelineCta
        eyebrow="Your next step"
        headline={<>Your next chapter.<br /><span data-tideline-stop>Starts here.</span></>}
        sub="Find the right program for you. Talk to our admissions team about your next step at MEC."
        action="Contact admissions"
        href={sitePath("/contact-us?interest=Admissions")}
      />
      <Feature
        showAverageOffer={false}
        logoPanel={<TechnicalSkillsGrid />}
      />
      <AiFirstSection theme="home" />
      <CoverFlowCarousel />
      <CompanyLogoShowcase id="build-with-ai-title" heading="Build what’s next" highlight="with AI." />
      <BlocksSection />
      <AboutLearningComparison />
      <AboutMentorSessions />
      <StatsBento label="Culturals & Fun" startupProfiles homeTheme />
      <LearningMethodology />
      <FAQSection />
      <TestimonialsSection />
      <AdmissionsCta />
      <AiBootcamps />
      <CareerPathCards />
      <section id="study-abroad" aria-labelledby="collaborators-heading" className="scroll-mt-24 overflow-hidden bg-white px-[var(--mec-page-gutter)] py-24">
        <span id="collaborators" aria-hidden="true" />
        <div className="relative w-full">
          <div className="mb-10 flex flex-col items-center text-center md:mb-14">
            <p className="home-section-label mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">Study Abroad</p>
            <h2 id="collaborators-heading" className="text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-neutral-950 md:text-6xl">
              We don&apos;t<br /><span className="home-heading-highlight">just talk.</span>
            </h2>
            <p className="home-intro-description mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg">
              MEC shifts engineering education away from passive theory and toward projects, industry context and demonstrable outcomes.
            </p>
          </div>
          <LogoCloud />
        </div>
      </section>
    </main>
  );
}
