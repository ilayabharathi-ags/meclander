import { ArrowUpRight, Check, GraduationCap, Layers, X } from 'lucide-react';
import './about-learning-comparison.css';

const comparisons = [
  { label: "Focus", classroom: "Understanding concepts", mec: "Put ideas into action." },
  { label: "Curriculum", classroom: "Subject-led learning", mec: "Build with AI from day one." },
  { label: "Skill development", classroom: "Exercises and assignments", mec: "Build. Test. Ship. Repeat." },
  { label: "Proof of ability", classroom: "Exams and academic results", mec: "A portfolio you can show." },
  { label: "Mentorship", classroom: "Faculty-led instruction", mec: "Learn with faculty & tech leaders." },
  { label: "Industry exposure", classroom: "Learning about the workplace", mec: "Internships. Live industry briefs." },
  { label: "Career preparation", classroom: "Preparing for assessments", mec: "Practice for real engineering work." },
];

export default function AboutLearningComparison() {
  return (
    <section id="theory-to-execution" aria-labelledby="learning-comparison-heading" className="mec-difference">
      <div className="mec-difference-inner">
        <header className="mec-difference-heading">
          <p className="home-section-label">The MEC difference</p><h2 id="learning-comparison-heading">From theory.<br /><em>To your next big thing.</em></h2>
          <p className="mec-difference-intro">Learn the fundamentals. Then make something with them.<br /> Turn classroom knowledge into work you can show.</p>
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
                <td><div><X aria-hidden="true" /><span>{classroom}</span></div></td>
                <td><div><Check aria-hidden="true" /><span>{mec}</span></div></td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="mec-difference-mobile">
          <caption className="sr-only">How MEC puts classroom learning into practice</caption>
          <thead>
            <tr>
              <th scope="col"><span className="sr-only">Learning topic</span></th>
              <th scope="col"><Layers aria-hidden="true" />At MEC</th>
              <th scope="col"><GraduationCap aria-hidden="true" />The Foundation</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map(({ label, classroom, mec }) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  <span className="mec-difference-check"><Check aria-hidden="true" /></span>
                  <span className="sr-only">{mec}</span>
                </td>
                <td>
                  <span className="mec-difference-cross"><X aria-hidden="true" /></span>
                  <span className="sr-only">{classroom}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mec-difference-closing">Start with understanding. <strong>Leave with something to show.</strong><ArrowUpRight aria-hidden="true" /></p>
      </div>
    </section>
  );
}
