import { Bot, BriefcaseBusiness, MessagesSquare, Star, UsersRound, Workflow } from 'lucide-react';
import { CardDeal } from '@/components/ui/card-deal';
import './program-kpi-section.css';

const kpis = [
  { value: '50+', label: 'AI tools to explore', detail: 'Use AI to write, test and refine code as you build projects.', icon: Bot, tone: 'lime' },
  { value: '250+', label: 'Career prep hours', detail: 'Sharpen your problem-solving skills and practise presenting your projects to employers.', icon: BriefcaseBusiness, tone: 'blue' },
  { value: '100+', label: 'Mock interviews', detail: 'Rehearse interview questions, explain your approach and get feedback from industry.', icon: MessagesSquare, tone: 'violet' },
  { value: '10:1', label: 'Student-to-faculty ratio', detail: 'Get guidance when you’re stuck and feedback as you improve your work.', icon: UsersRound, tone: 'dark' },
  { value: '14', label: 'Smart labs', detail: 'Take an idea from the classroom into the lab to build and test a working prototype.', icon: Workflow, tone: 'orange' },
  { value: '5★', label: 'Five-star ratings', detail: 'Ratings cover teaching, technology, skills development, support and student experience.', icon: Star, tone: 'rose' },
];

function KpiIntro({ programTitle }: { programTitle: string }) {
  return (
    <header className="program-kpi__intro">
      <p className="program-kpi__eyebrow">{programTitle}</p>
      <h2 id="program-kpi-title">Built for more than the classroom.</h2>
      <p className="program-kpi__description">
        Practical learning, career preparation and personal guidance come together throughout the program.
      </p>
    </header>
  );
}

function KpiCard({ value, label, detail, icon: Icon, tone }: (typeof kpis)[number]) {
  return (
    <article className={`program-kpi__card program-kpi__card--${tone}`}>
      <Icon aria-hidden="true" className="program-kpi__icon" strokeWidth={1.7} />
      <strong>{value}</strong>
      <h3>{label}</h3>
      <p>{detail}</p>
    </article>
  );
}

export default function ProgramKpiSection({ programTitle, animated = false }: { programTitle: string; animated?: boolean }) {
  const cards = animated ? kpis.map(kpi => kpi.tone === 'dark' ? { ...kpi, tone: 'lime' } : kpi) : kpis;
  const grid = (
    <div className="program-kpi__inner">
      <KpiIntro programTitle={programTitle} />
      <div className="program-kpi__grid">
        {cards.map(kpi => <KpiCard key={kpi.label} {...kpi} />)}
      </div>
    </div>
  );

  return (
    <section className={animated ? 'program-kpi program-kpi--deal' : 'program-kpi'} aria-labelledby="program-kpi-title">
      {animated ? (
        <CardDeal
          cards={cards.map(kpi => ({
            label: `${kpi.value} ${kpi.label}. ${kpi.detail}`,
            content: <div className="program-kpi__deal-face"><KpiCard {...kpi} /></div>,
          }))}
          className="program-kpi__deal"
          columns={3}
          aspect={0.86}
          mobileAspect={0.65}
          maxGridWidth={1760}
          radius={18}
          length={2.5}
          tint="var(--lime)"
          tintInk="var(--mec-button-text)"
          curl={100}
          headroom={0.11}
          footroom={0.11}
          fallback={<div className="program-kpi__deal-fallback">{grid}</div>}
        >
          <div className="program-kpi__deal-bloom" aria-hidden="true" />
          <div className="program-kpi__deal-intro"><KpiIntro programTitle={programTitle} /></div>
        </CardDeal>
      ) : grid}
    </section>
  );
}
