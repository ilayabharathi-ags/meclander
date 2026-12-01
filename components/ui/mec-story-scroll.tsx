import { sitePath } from '@/lib/site-path';
import { ArrowRight } from 'lucide-react';
import FlowArt, { FlowSection } from './story-scroll';
import './mec-story-scroll.css';

const chapters = [
  { label:'Who we are', title:'Think bigger.', highlight:'Build what’s next.', description:'An engineering education shaped around curiosity, practical work and the ideas you want to bring to life.', points:[['Explore','Ask questions. Understand the problem before you start building.'],['Create','Turn what you learn into something you can test and improve.'],['Share','Learn with people who bring different perspectives to your work.']] },
  { label:'How we learn', title:'Learn by', highlight:'doing.', description:'Connect classroom fundamentals with hands-on engineering. Build, test and use feedback to make your next version better.', points:[['Foundations','Develop your understanding of computing and engineering.'],['Practice','Apply concepts through projects and practical challenges.'],['Feedback','Reflect on your decisions and keep improving your work.']] },
  { label:'What you build', title:'From an idea.', highlight:'To a real product.', description:'Bring code, design and product thinking together. Start with a problem and work towards something people can use.', points:[['Discover','Explore user needs and choose a problem worth solving.'],['Prototype','Make a first version and learn from how it works.'],['Iterate','Test your assumptions, refine the details and build again.']] },
  { label:'Where it takes you', title:'Your ambition.', highlight:'Your direction.', description:'Explore the paths that interest you, from software engineering and product building to entrepreneurship and higher studies.', points:[['Engineering','Build the skills to approach real technical challenges.'],['Entrepreneurship','Explore how ideas become useful products and businesses.'],['Higher studies','Develop the foundations for your next learning journey.']] },
  { label:'Take the next step', title:'Ready to', highlight:'begin?', description:'Find a program that fits your interests. Talk to our admissions team about studying at Madras Engineering College.', points:[] },
];
export default function MecStoryScroll() {
  return <FlowArt aria-label="Discover learning at MEC">
    {chapters.map((chapter,index)=><FlowSection key={chapter.label} aria-label={chapter.label}>
      <div className="mec-flow-top"><span>0{index+1} — {chapter.label}</span><span>Madras Engineering College</span></div>
      <h2>{chapter.title}<br /><em>{chapter.highlight}</em></h2>
      <p className="mec-flow-description">{chapter.description}</p>
      {chapter.points.length>0 && <div className="mec-flow-points">{chapter.points.map(([title,description])=><div key={title}><h3>{title}</h3><p>{description}</p></div>)}</div>}
      <div className="mec-flow-bottom"><a href={sitePath("/contact-us?interest=Admissions")}>Contact admissions <ArrowRight aria-hidden="true" /></a><span>Learn by Doing</span></div>
    </FlowSection>)}
  </FlowArt>;
}
