import { ArrowUpRight, Check } from 'lucide-react';
import './about-learning-comparison.css';

const comparisons = [
  { label: "Focus", mecLabel: "Make moves", classroom: "Understanding concepts", mec: "Put ideas into action." },
  { label: "Curriculum", mecLabel: "AI from day one", classroom: "Subject-led learning", mec: "Build with AI from day one." },
  { label: "Skill development", mecLabel: "Build mode: on", classroom: "Exercises and assignments", mec: "Build. Test. Ship. Repeat." },
  { label: "Proof of ability", mecLabel: "Show your work", classroom: "Exams and academic results", mec: "A portfolio you can show." },
  { label: "Mentorship", mecLabel: "Learn from the doers", classroom: "Faculty-led instruction", mec: "Learn with faculty & tech leaders." },
  { label: "Industry exposure", mecLabel: "Go beyond campus", classroom: "Learning about the workplace", mec: "Internships. Live industry briefs." },
  { label: "Career preparation", mecLabel: "Own your next move", classroom: "Preparing for assessments", mec: "Practice for real engineering work." },
];

export default function AboutLearningComparison() {
  return (
    <section id="theory-to-execution" aria-labelledby="learning-comparison-heading" className="mec-difference">
      <div className="mec-difference-inner">
        <header className="mec-difference-heading">
          <p className="home-section-label">The MEC difference</p><h2 id="learning-comparison-heading">From theory.<br /><em>To your next big thing.</em></h2>
          <p className="mec-difference-intro">Learn the fundamentals. Then make something with them.<br />Turn classroom knowledge into work you can show.</p>
        </header>
        <table className="mec-difference-table">
          <caption className="sr-only">Classroom foundations and how you apply them at MEC</caption>
          <thead>
            <tr>
              <th scope="col">Your learning</th>
              <th scope="col"><span>The foundation</span>Learn the concepts.</th>
              <th scope="col"><span>At MEC</span>Put them to work.<ArrowUpRight aria-hidden="true" /></th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map(({ label, classroom, mec }, index) => (
              <tr key={label}>
                <th scope="row"><span className="mec-difference-number">{String(index + 1).padStart(2, '0')}</span>{label}</th>
                <td><span className="mec-difference-mobile-label">The foundation</span>{classroom}</td>
                <td><span className="mec-difference-mobile-label">At MEC</span><div><Check aria-hidden="true" /><span>{mec}</span></div></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mec-difference-closing">Start with understanding. <strong>Leave with something to show.</strong><ArrowUpRight aria-hidden="true" /></p>
      </div>
    </section>
  );
}
