import TableSubscriptions from '@/components/ui/table-subscriptions';
import './learning-methodology.css';

export default function LearningMethodology() {
  return (
      <section id="activities" aria-labelledby="activities-heading" className="learning-methodology scroll-mt-24 bg-white px-[var(--mec-page-gutter)] py-24 text-neutral-950">
        <div className="mb-10 flex w-full flex-col items-center text-center md:mb-14">
          <p className="home-section-label mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
            Activities &amp; Challenges
          </p>
          <h2 id="activities-heading" className="max-w-5xl text-4xl font-semibold tracking-[-0.04em] text-neutral-950 md:text-6xl">
            Learning Methodology<br /><span className="home-heading-highlight">A launchpad</span>
          </h2>
          <p className="home-intro-description mt-5 max-w-3xl text-base leading-relaxed text-neutral-600 md:text-lg">
            Build, test and explore through hands-on projects, team challenges and internships that turn classroom learning into practical experience.
          </p>
        </div>
        <TableSubscriptions />
      </section>
  );
}
