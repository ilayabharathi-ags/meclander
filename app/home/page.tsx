import AwardsSection from "@/components/awards-section";
import FirstHomeHero from '@/components/first-home-hero';
import './hero.css';
import './section-headings.css';
import StatsBento from '@/components/ui/stats-bento';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import AboutLearningComparison from "@/components/about-learning-comparison";
import AboutMentorSessions from "@/components/about-mentor-sessions";
import AdmissionsCta from '@/components/admissions-cta';
import CompanyLogoShowcase, { TechnicalSkillsGrid } from '@/components/company-logo-showcase';
import { Feature } from "@/components/ui/feature";
import CareerPathCards from "@/components/ui/career-path-cards";
import MecStackingJourney from '@/components/ui/mec-stacking-journey';
import FAQSection from '@/components/ui/faq1';
import Testimonial from '@/components/ui/testimonial';
import ProgramStack from '@/components/ui/program-stack';
import AiFirstSection from '@/components/ui/ai-first-section';
import { TidelineCta } from "@/components/ui/tideline-cta";
import { sitePath } from "@/lib/site-path";
import { AiBootcamps } from "@/components/ui/ai-bootcamps";
import BlocksSection from '@/components/ui/blocks-section';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import './design-consistency.css';

export default function Home() {
  return (
    <main className="mec-home-page bg-background">
      <FirstHomeHero />
      <AwardsSection variant="home" />
      <MecStackingJourney />
      <ProgramStack />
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
      <CompanyLogoShowcase id="build-with-ai-title" heading="Build what’s next" highlight="with AI." />
      <AiFirstSection theme="home" />
      <CoverFlowCarousel />
      <BlocksSection />
      <AboutLearningComparison />
      <AboutMentorSessions />
      <StatsBento label="Culturals & Fun" startupProfiles homeTheme />
      <Testimonial />
      <AdmissionsCta />
      <AiBootcamps />
      <CareerPathCards outcomeLayout />
      <CareerNextStepCta admissionsHref={sitePath("/contact-us?interest=Admissions")} />
      <FAQSection />
    </main>
  );
}
