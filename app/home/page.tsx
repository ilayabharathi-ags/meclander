import Image from 'next/image';
import { preload } from 'react-dom';
import { collegeStructuredData, homeMetadata, websiteStructuredData, webPageJsonLd } from '@/lib/seo';
import { JsonLd } from '@/components/seo/json-ld';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import FirstHomeHero from '@/components/first-home-hero';
import './hero.css';
import './section-headings.css';
import StatsBento from '@/components/ui/stats-bento';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import AboutLearningComparison from "@/components/about-learning-comparison";
import AboutMentorSessions from "@/components/about-mentor-sessions";
import CompanyLogoShowcase, { TechnicalSkillsGrid } from '@/components/company-logo-showcase';
import { Feature } from "@/components/ui/feature";
import CareerPathCards from "@/components/ui/career-path-cards";
import FAQSection from '@/components/ui/faq1';
import Testimonial from '@/components/ui/testimonial';
import ProgramStack from '@/components/ui/program-stack';
import MecImpactCards from '@/components/ui/mec-impact-cards';
import LabToProduction from '@/components/ui/lab-to-production';
import AiFirstSection from '@/components/ui/ai-first-section';
import { TidelineCta } from "@/components/ui/tideline-cta";
import { sitePath } from "@/lib/site-path";
import BlocksSection from '@/components/ui/blocks-section';
import CareerNextStepCta from '@/components/ui/career-next-step-cta';
import EngineeringExperienceMotion from './engineering-experience-motion';
import './design-consistency.css';

const engineeringYears = [
  {
    year: '01',
    title: 'Your first industry experience.',
    description: 'Get exposure to real project work, industry tools and team collaboration.',
    placement: 'Internship',
    duration: 4,
  },
  {
    year: '02',
    title: 'Experience building real products.',
    description: 'Work on product ideas, turn them into working solutions and experience product development in action.',
    placement: 'Internship',
    duration: 4,
  },
  {
    year: '03',
    title: 'Experience taking ownership.',
    description: 'Handle real responsibilities, solve business problems and deliver industry-ready solutions.',
    placement: 'Internship',
    duration: 4,
  },
  {
    year: '04',
    title: 'A full year in the industry.',
    description: 'Immerse yourself in a 12-month industry residency, work on high-impact projects and graduate with professional experience.',
    placement: 'Industry residency',
    duration: 12,
  },
];

export const metadata = homeMetadata;

export default function Home() {
  preload(sitePath('/images/campus-media/pongal.webp'), {
    as: 'image',
    imageSrcSet: `${sitePath('/images/campus-media/pongal-380.webp')} 380w, ${sitePath('/images/campus-media/pongal-420.webp')} 420w, ${sitePath('/images/campus-media/pongal.webp')} 608w`,
    imageSizes: '(max-width: 600px) 273px, 414px',
    fetchPriority: 'high',
  });
  return (
    <main className="mec-home-page bg-background">
      <JsonLd data={[
        collegeStructuredData,
        websiteStructuredData,
        webPageJsonLd({
          path: '/home',
          title: 'Madras Engineering College, Chennai | Engineering & AI',
          description: 'Madras Engineering College (TNEA 1203) in Chennai offers B.E. and B.Tech programs in CSE, AI & ML, AI & Data Science, Cyber Security, IT and CSBS with hands-on AI learning.',
        }),
      ]} />
      <FirstHomeHero>
        <CoverFlowCarousel showHeader={false} embedded autoplay />
      </FirstHomeHero>
      <BlocksSection className="mec-experience-transition" actionHref="/contact-us?interest=Admissions" />
      <EngineeringExperienceMotion>
        <div className="mec-engineering-experience__intro">
          <p className="mec-engineering-experience__eyebrow">Experience beyond the classroom</p>
          <h2 id="mec-experience-heading">
            <em>
              <span className="mec-engineering-experience__number">
                <span>18</span><span aria-hidden="true">0</span>
              </span>{' '}
              <span data-heading-word>months</span>
            </em>{' '}
            <span className="mec-engineering-experience__heading-copy">
              {'of software engineering experience.'.split(' ').map((word, index) => (
                <span key={word}>{index > 0 && ' '}<span data-heading-word>{word}</span></span>
              ))}
            </span>
          </h2>
          <p data-experience-subtitle>Real projects. Real teams. Real industry experience.</p>
        </div>
        <ol className="mec-engineering-experience__years" aria-label="Four-year software engineering journey">
          {engineeringYears.map(({ year, title, description, placement, duration }, index) => (
            <li key={year} className="mec-engineering-experience__year">
              <strong className="mec-engineering-experience__duration" data-duration={duration} data-duration-plus={duration === 4}>
                <span>{duration} months{duration === 4 && '\u2009+'}</span>
                <span aria-hidden="true">0 months{duration === 4 && '\u2009+'}</span>
              </strong>
              <div className="mec-engineering-experience__step">
                <p className="mec-engineering-experience__year-label">Year {year}</p>
                <h3>{title}</h3>
                <p className="mec-engineering-experience__description">{description}</p>
                <p className="mec-engineering-experience__placement">
                  <span>{placement}</span>
                  <span className="mec-engineering-experience__placement-number" aria-hidden="true">{duration}{duration === 4 && '+'}</span>
                </p>
              </div>
              {index < engineeringYears.length - 1 && (
                <div className="mec-engineering-experience__connector" aria-hidden="true">
                  <Plus className="mec-engineering-experience__connector-icon" strokeWidth={1.8} />
                </div>
              )}
            </li>
          ))}
        </ol>
      </EngineeringExperienceMotion>
      <ProgramStack />
      <MecImpactCards />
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
        <LabToProduction />
        <TidelineCta
          className="mec-wide-layout"
          eyebrow="Your next step"
          headline={<>Your next chapter.<br /><span data-tideline-stop>Starts here.</span></>}
          sub="Find the right program for you. Talk to our admissions team about your next step at MEC."
          action="Contact admissions"
          href={sitePath("/contact-us?interest=Admissions")}
        />
      </div>
      <Feature
        className="mec-wide-layout"
        showAverageOffer={false}
        logoPanel={<TechnicalSkillsGrid />}
      />
      <CompanyLogoShowcase className="mec-wide-layout" id="build-with-ai-title" heading="Build what’s next" highlight="with AI." />
      <AiFirstSection theme="home" />
      <CareerNextStepCta
        headingId="experience-next-step"
        landmarkLabel="Next step after AI curriculum"
        className="mec-ai-to-comparison-transition"
        programsHref={sitePath("/programs#degrees")}
        admissionsHref={sitePath("/contact-us?interest=Admissions#get-in-touch")}
      />
      <AboutLearningComparison />
      <AboutMentorSessions />
      <StatsBento label={<>Life at<br /><span className="stats-home-highlight">MEC</span></>} startupProfiles homeTheme />
      <Testimonial />
      <CareerPathCards outcomeLayout />
      <CareerNextStepCta
        programsHref={sitePath("/programs#degrees")}
        admissionsHref={sitePath("/contact-us?interest=Admissions#get-in-touch")}
      />
      <FAQSection />
    </main>
  );
}
