import TableSubscriptions from '@/components/ui/table-subscriptions';
import './learning-methodology.css';

export default function LearningMethodology() {
  return (
      <section id="activities" aria-labelledby="activities-heading" className="learning-methodology scroll-mt-24 bg-card px-[var(--mec-page-gutter)] py-24 text-foreground">
        <div className="mb-10 flex w-full flex-col items-center text-center md:mb-14">
          <p className="home-section-label mb-3 uppercase text-muted-foreground">
            Activities &amp; Challenges
          </p>
          <h2 id="activities-heading" className="max-w-5xl text-foreground">
            Learning Methodology<br /><span className="home-heading-highlight">A launchpad</span>
          </h2>
          <p className="home-intro-description mt-5 max-w-3xl text-muted-foreground">
            Build, test and explore through hands-on projects, team challenges and internships that turn classroom learning into practical experience.
          </p>
        </div>
        <TableSubscriptions />
      </section>
  );
}
