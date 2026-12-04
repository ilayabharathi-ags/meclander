import './career-path-cards.css';
import { ArrowRight } from 'lucide-react';
import CareerIntroVideo from './career-intro-video';

const paths = [
  { type: 'startup', label: 'The start-up path', title: ['Technology', 'Entrepreneurship'], description: 'Don’t just code - turn bold ideas into products & rise like a true technopreneur.', image: 'technology.png' },
  { type: 'leadership', label: 'The leadership path', title: ['Product', 'Owner/Manager'], description: 'Align product vision with tech & business goals to build products users love.', image: 'product.png' },
  { type: 'software', label: 'The code-centric path', title: ['Software', 'Engineering'], description: 'Transform requirements into robust code that powers scalable, real-world software.', image: 'software.png' },
  { type: 'study', label: 'The study abroad path', title: ['MS/MBA', 'Higher Studies'], description: 'Study at top international universities & step into the elite league of future leaders.', image: 'study-abroads.png' },
];


export default function CareerPathCards({ outcomeLayout = false }: { outcomeLayout?: boolean }) {
  return (
    <section id="career-paths" className={outcomeLayout ? "mec-career-combined mec-career-outcomes" : "mec-career-combined"} aria-labelledby="career-title">
      <div className="mec-career-opening">
        <div className="mec-career-opening-copy">
          {outcomeLayout ? <>
            <p className="mec-career-eyebrow">The outcome</p>
            <h2 id="career-title">Real Outcomes. Real <span className="home-heading-highlight">Possibilities.</span></h2>
            <p className="mec-career-opening-description">See how our students turn learning into startups, careers and global opportunities.</p>
          </> : <>
          <p className="mec-career-eyebrow">YOUR AMBITION. YOUR DIRECTION.</p>
          <h2 id="career-title">Less ordinary.<br /><span className="home-heading-highlight">More possibility.</span></h2>
          <p className="mec-career-opening-description">One education. Four ways to make your mark. Build a company, lead a product, engineer what’s next or take your ambition global.</p>
          <a href="#career-options" className="mec-hero-apply mec-career-explore">Find your path <ArrowRight aria-hidden="true" /></a>
          </>}
        </div>
        <CareerIntroVideo paths={outcomeLayout ? paths.slice(0, 3) : paths} outcomeLayout={outcomeLayout} />
      </div>
    </section>
  );
}
