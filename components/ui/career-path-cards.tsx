import './career-path-cards.css';
import { ArrowRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';

const paths = [
  { type: 'startup', label: 'The start-up path', title: ['Technology', 'Entrepreneurship'], description: 'Don’t just code - turn bold ideas into products & rise like a true technopreneur.', image: 'technology.png' },
  { type: 'leadership', label: 'The leadership path', title: ['Product', 'Owner/Manager'], description: 'Align product vision with tech & business goals to build products users love.', image: 'product.png' },
  { type: 'software', label: 'The code-centric path', title: ['Software', 'Engineering'], description: 'Transform requirements into robust code that powers scalable, real-world software.', image: 'software.png' },
  { type: 'study', label: 'The study abroad path', title: ['MS/MBA', 'Higher Studies'], description: 'Study at top international universities & step into the elite league of future leaders.', image: 'study-abroads.png' },
];

export default function CareerPathCards({ outcomeLayout = false }: { outcomeLayout?: boolean }) {
  return (
    <section
      id="career-paths"
      className={outcomeLayout ? 'mec-career-combined mec-career-outcomes' : 'mec-career-combined'}
      aria-labelledby="career-title"
    >
      <div className="mec-career-opening">
        <div className="mec-career-opening-copy">
          {outcomeLayout ? (
            <>
              <p className="mec-career-eyebrow">The outcome</p>
              <h2 id="career-title">
                Real Outcomes.<br />Real <span className="home-heading-highlight">Possibilities.</span>
              </h2>
              <p className="mec-career-opening-description">
                See how our students turn learning into startups, careers and global opportunities.
              </p>
            </>
          ) : (
            <>
              <p className="mec-career-eyebrow">YOUR AMBITION. YOUR DIRECTION.</p>
              <h2 id="career-title">
                Less ordinary.<br />
                <span className="home-heading-highlight">More possibility.</span>
              </h2>
              <p className="mec-career-opening-description">
                One education. Four ways to make your mark. Build a company, lead a product, engineer what’s next or take your ambition global.
              </p>
              <a href="#career-options" className="mec-hero-apply mec-career-explore">
                Find your path <ArrowRight aria-hidden="true" />
              </a>
            </>
          )}
        </div>
        <ul className="mec-outcome-static-grid" aria-label="Career pathways">
          {paths.map((path) => (
            <li
              key={path.type}
              className={`mec-outcome-static-card mec-outcome-static-card--${path.type}`}
            >
              <div className="mec-outcome-static-copy">
                <p className="mec-outcome-static-label">{path.label}</p>
                <h3>
                  {path.title[0]}
                  <br />
                  {path.title[1]}
                </h3>
                <p className="mec-outcome-static-desc">{path.description}</p>
              </div>
              <div className="mec-outcome-static-media">
                <img
                  src={sitePath(`/career-paths/${path.image}`)}
                  alt={`${path.title[0]} ${path.title[1]}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
