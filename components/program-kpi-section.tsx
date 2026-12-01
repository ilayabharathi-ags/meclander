import { Bot, BriefcaseBusiness, MessagesSquare, Star, UsersRound, Workflow } from 'lucide-react';
import './program-kpi-section.css';

const kpis = [
  { value: '50+', label: 'AI tools explored', detail: 'Build confidence with modern tools.', icon: Bot, tone: 'lime' },
  { value: '250+', label: 'Career prep hours', detail: 'Structured support for your next step.', icon: BriefcaseBusiness, tone: 'blue' },
  { value: '100+', label: 'Mock interviews', detail: 'Practise with feedback from industry.', icon: MessagesSquare, tone: 'violet' },
  { value: '10:1', label: 'Faculty ratio', detail: 'More room for questions and guidance.', icon: UsersRound, tone: 'dark' },
  { value: '14', label: 'Smart labs', detail: 'Technology-enabled spaces for learning.', icon: Workflow, tone: 'orange' },
  { value: '5★', label: 'Five-star ratings', detail: 'Teaching, tech, skills, support and student experience.', icon: Star, tone: 'rose' },
];

export default function ProgramKpiSection() {
  return (
    <section className="program-kpi" aria-labelledby="program-kpi-title">
      <div className="program-kpi__inner">
        <div className="program-kpi__intro">
          <p className="program-kpi__eyebrow">Computer Science &amp; Engineering</p>
          <h2 id="program-kpi-title">Built for more than the classroom.</h2>
          <p className="program-kpi__description">
            Practical learning, career preparation and personal guidance come together throughout the program.
          </p>
        </div>

        <div className="program-kpi__grid">
          {kpis.map(({ value, label, detail, icon: Icon, tone }) => (
            <article className={`program-kpi__card program-kpi__card--${tone}`} key={label}>
              <Icon aria-hidden="true" className="program-kpi__icon" strokeWidth={1.7} />
              <strong>{value}</strong>
              <h3>{label}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
