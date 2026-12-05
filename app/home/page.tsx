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
import { FAQSection } from '@/components/ui/faq-section-shadcnui';
import Testimonial from '@/components/ui/testimonial';
import ProgramStack from '@/components/ui/program-stack';
import AiFirstSection from '@/components/ui/ai-first-section';
import { TidelineCta } from "@/components/ui/tideline-cta";
import { sitePath } from "@/lib/site-path";
import { AiBootcamps } from "@/components/ui/ai-bootcamps";
import BlocksSection from '@/components/ui/blocks-section';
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
      <section
        aria-labelledby="career-next-step"
        className="career-next-step-section px-[var(--mec-page-gutter)] pb-10 pt-3 md:pb-14"
      >
        <div className="relative isolate mx-auto flex min-h-64 max-w-7xl items-end overflow-hidden rounded-3xl bg-[#d8ff80] px-7 py-9 text-[#171c16] sm:px-12 md:min-h-80 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 overflow-hidden text-[#172419]/20 md:block"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:40px_40px] opacity-30 [mask-image:linear-gradient(to_right,transparent,black)]" />
            <div className="absolute left-[10%] top-[35%] size-40 rounded-full border border-current lg:size-52" />
            <div className="absolute left-[36%] top-[10%] h-72 w-32 rotate-[32deg] rounded-3xl border border-current lg:w-44" />
            <div className="absolute right-[12%] top-[32%] size-20 rotate-45 rounded-2xl border border-current lg:size-28" />
          </div>
          <div className="relative max-w-xl md:w-3/5">
            <h2 id="career-next-step" className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Ready to build what comes next?
            </h2>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
              <a className="inline-flex min-h-11 items-center rounded-lg bg-[#172419] px-5 !text-white transition-colors hover:bg-[#304330] focus-visible:outline-2 focus-visible:outline-offset-4" href="#program-stack-title">
                Explore programs
              </a>
              <a className="inline-flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4" href={sitePath("/contact-us?interest=Admissions")}>
                Talk to admissions
              </a>
            </div>
          </div>
        </div>
      </section>
      <FAQSection />
    </main>
  );
}
