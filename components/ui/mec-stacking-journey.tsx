import { sitePath } from '@/lib/site-path';
import StackingCards, { StackingCardItem } from './stacking-cards';
import './mec-stacking-journey.css';

const cards = [
  { stage: 'Foundations', title: 'Start with curiosity.', highlight: 'Build your foundation.', description: 'Explore programming, engineering mathematics and computational thinking through practical work from your first semester.', image: 'year-1.jpg', position: '70% center', alt: 'Student holding a laptop on campus' },
  { stage: 'Product building', title: 'Take an idea.', highlight: 'Make it work.', description: 'Bring together full-stack engineering, interface design and applied AI to build products around meaningful user problems.', image: 'year-2.jpg', position: 'center', alt: 'Student with glasses holding a laptop' },
  { stage: 'Industry practice', title: 'Step into industry.', highlight: 'Learn by doing.', description: 'Work on industry briefs, learn from experienced engineers and develop your work through practical feedback.', image: 'year-3.jpg', position: 'center', alt: 'Student carrying a laptop and backpack' },
  { stage: 'Your next chapter', title: 'More than a degree.', highlight: 'Work you can show.', description: 'Bring your projects, practical experience and engineering judgement together as you prepare for your next step.', image: 'year-4.jpg', position: 'center', alt: 'Graduate in a cap and gown' },
];
const statistics = [
  [{ value: '1st', label: 'Practical semester' }, { value: '3', label: 'Foundation areas' }, { value: '200+', label: 'AI learning hours' }],
  [{ value: '200+', label: 'AI learning hours' }, { value: '50+', label: 'AI tools explored' }, { value: '64+', label: 'Industry-aligned projects' }],
  [{ value: '12', label: 'Months in residency' }, { value: '18', label: 'Months of experience' }, { value: '50+', label: 'AI tools explored' }],
  [{ value: '250+', label: 'Career prep hours' }, { value: '64+', label: 'Industry-aligned projects' }, { value: '18', label: 'Months of experience' }],
];
export default function MecStackingJourney() {
  return <section className="mec-stacking-journey" aria-labelledby="mec-stacking-title">
    <header><p className="home-section-label">Placement Readiness Program</p><h2 id="mec-stacking-title">Learn. Build.<br /><em>Become.</em></h2><p className="home-section-description">From your first idea to work you can show. Build your skills through every stage of your engineering journey.</p></header>
    <StackingCards scaleMultiplier={0} totalCards={cards.length} className="mec-stacking-cards">
      {cards.map((card,index) => <StackingCardItem key={card.stage} index={index}>
        <article className="mec-journey-card">
          <div className="mec-journey-card-copy">
            <p className="mec-journey-card-stage"><span className="mec-journey-card-number">0{index+1}</span> <span>{card.stage}</span></p>
            <h3>{card.title}<br /><em>{card.highlight}</em></h3>
            <p className="mec-journey-card-description">{card.description}</p>
            <dl className="mec-journey-card-stats">
              {statistics[index].map((stat) => <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>)}
            </dl>
          </div>
          <div className="mec-journey-card-photo">
            <img src={sitePath(`/images/learning-journey/${card.image}`)} alt={card.alt} style={{objectPosition:card.position}} loading="lazy" decoding="async" />
            <div className="mec-journey-photo-caption" aria-hidden="true"><span>LEARN BY DOING</span><span>0{index + 1} / 04</span></div>
          </div>
        </article>
      </StackingCardItem>)}
    </StackingCards>
  </section>;
}
