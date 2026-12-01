import { Search, ArrowUpRight, Check, MessageCircle, MousePointer2 } from 'lucide-react';
import './startup-explore.css';

const steps = [
 { title: 'Find a real problem.', text: 'Look closely at the people you want to help. Understand their needs before deciding what to build.', label: 'GET CURIOUS', color: 'lime' },
 { title: 'Make a first version.', text: 'Start small with a prototype that makes your idea tangible and gives people something to try.', label: 'MAKE IT TANGIBLE', color: 'lavender' },
 { title: 'Learn from feedback.', text: 'Use conversations and experiments to refine your product, priorities and next steps.', label: 'KEEP GETTING BETTER', color: 'peach' },
];

export default function StartupExplore() {
 return <section id="explore" className="startup-explore" aria-labelledby="startup-explore-title">
  <header><h2 id="startup-explore-title">From “what if”<br /><em>to your first prototype.</em></h2><p>You don’t need every answer to begin.<br />Just a problem worth solving.</p></header>
  <div className="startup-explore-grid">
   {steps.map((step, index) => <article className={`startup-explore-card explore-${step.color}`} key={step.title}>
    <div className="startup-explore-art" aria-hidden="true">
     <span className="startup-explore-number">0{index + 1}</span>
     {index === 0 && <div className="explore-question"><span>What could work better?</span><strong>What if<span>?</span></strong><Search size={42} strokeWidth={1.5} /></div>}
     {index === 1 && <div className="explore-window"><div className="explore-window-bar"><i /><i /><i /><span>your-first-idea.app</span></div><div className="explore-window-body"><span /><span /><b>Version 0.1 <ArrowUpRight size={16}/></b><MousePointer2 className="explore-cursor" size={40} /></div></div>}
     {index === 2 && <div className="explore-feedback"><div><MessageCircle size={20} /><span>“What if we tried…”</span></div><div><Check size={20} /><span>Listen. Learn. Improve.</span></div></div>}
    </div>
    <div className="startup-explore-copy"><span>{step.label}</span><h3>{step.title}</h3><p>{step.text}</p></div>
   </article>)}
  </div>
 </section>;
}
