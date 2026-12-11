import Link from 'next/link';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import StudentFounders from './student-founders';
import { sitePath } from '@/lib/site-path';
import '@/components/ui/mec-stacking-journey.css';
import './startup-stories.css';
export const metadata = { title: 'Start Up | Madras Engineering College' };
const process = [
  { stage: 'Ideation', title: 'Start with a problem.', highlight: 'Find an idea worth building.', description: 'Observe what people struggle with, compare possible solutions, and choose a problem your team can work on.', image: 'startup-process/ideation.jpg' },
  { stage: 'Validation', title: 'Talk to potential users.', highlight: 'Test your assumptions.', description: 'Show an early concept to the people who would use it. Find out what they need and where your idea falls short.', image: 'startup-process/validation.jpg' },
  { stage: 'Product development', title: 'Build a first version.', highlight: 'Make the core feature work.', description: 'Turn your validated idea into a working prototype, test it with users, and improve it based on what you learn.', image: 'startup-process/prototype.jpg' },
  { stage: 'Launch', title: 'Put it into use.', highlight: 'Learn from the first release.', description: 'Release your product to a small group. Watch how they use it, fix what gets in their way, and build from there.', image: 'startup-process/launch.jpg' },
  { stage: 'Commercialization', title: 'Find a viable business model.', highlight: 'Plan for what comes next.', description: 'Test pricing, estimate costs, and work out how to reach customers and support them after launch.', image: 'startup-process/commercialization.jpg' },
];

const leagueCards = [
  {
    title: 'Find a problem',
    description: 'Start with an everyday challenge on campus or in your community.',
    image: 'entrepreneurship-student-cutout.png',
  },
  {
    title: 'Build with peers',
    description: 'Bring your ideas and skills together with other MEC students.',
    image: 'startup-community-cutout.png',
  },
  {
    title: 'Test a prototype',
    description: 'Build a first version, put it in front of people, and improve it with their feedback.',
    image: 'campusone-student-cutout.png',
  },
];

export default function Page() {
  return (
    <main className="startup-page">
      <section className="startup-page__hero">
        <div className="startup-page__hero-copy">
          <h1>
            Find Your People.
            <br />
            Build Your Startup.
          </h1>
          <p>
            Connect with student builders, explore bold ideas,
            <br />
            and create something that matters.
          </p>
          <div className="startup-page__hero-actions">
            <Link href={sitePath('/contact-us')}>
              Join the Chairman’s League
            </Link>
          </div>
        </div>
        <img
          className="startup-page__hero-image"
          src={sitePath('/images/startup-community-cutout.png')}
          alt="Illustrated group of smiling student builders"
          fetchPriority="high"
        />
      </section>
      <section className="startup-league" aria-labelledby="startup-league-heading">
        <div className="startup-league__stage">
          <h2 id="startup-league-heading">Chairman’s League</h2>
          <ol className="startup-league__cards" aria-label="Chairman’s League steps">
            {leagueCards.map(({ title, description, image }, index) => (
              <li key={title} className="startup-league__card">
                <span className="startup-league__number" aria-hidden="true">0{index + 1}</span>
                <img src={sitePath(`/images/${image}`)} alt="" loading="lazy" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="startup-invite" aria-labelledby="startup-invite-heading">
        <div className="startup-invite__panel">
          <div className="startup-invite__copy">
            <h2 id="startup-invite-heading">Build your startup<br />at MEC.</h2>
            <p>Talk to us about your idea and the Chairman’s League.</p>
            <Link href={sitePath('/contact-us')}>Get in touch <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <StudentFounders />
      <section className="startup-process" aria-labelledby="startup-process-heading">
        <h2 id="startup-process-heading">How We Build Startups</h2>
        <ol className="startup-process__panels">
          {process.map(({ stage, title, highlight, description, image }, index) => (
            <li key={stage} className="mec-journey-card">
              <div className="mec-journey-card-photo">
                <img src={sitePath(`/images/${image}`)} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="mec-journey-card-copy">
                <p className="mec-journey-card-stage">
                  <span className="mec-journey-card-number" aria-hidden="true">0{index + 1}</span>
                  <span>{stage}</span>
                </p>
                <h3>{title}<br /><span>{highlight}</span></h3>
                <p className="mec-journey-card-description">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <CoverFlowCarousel className="startup-stories-carousel" />
      <section>
        <h2>Join the Chairman’s League</h2>
        <p>
          Tell us about your interests and the problem you want to work on. The
          MEC team can share current eligibility requirements, selection steps
          and registration details.
        </p>
        <Link href={sitePath('/contact-us')}>Ask about joining ↗</Link>
      </section>
    </main>
  );
}
