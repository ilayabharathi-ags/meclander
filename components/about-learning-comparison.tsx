'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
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
  const sectionRef = useRef<HTMLElement>(null);
  const [animReady, setAnimReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = section.getBoundingClientRect();
    if (prefersReduced || rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    setAnimReady(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const whatsapp = document.querySelector('.mec-whatsapp');
    if (!section || !whatsapp) return;

    const mobile = window.matchMedia('(width <= 768px)');
    let observer: IntersectionObserver | undefined;

    function observeButtonPosition() {
      observer?.disconnect();
      if (!mobile.matches || !section || !whatsapp) {
        section?.removeAttribute('data-whatsapp-overlap');
        return;
      }

      const { top, bottom } = whatsapp.getBoundingClientRect();
      const insetTop = Math.max(0, Math.floor(top) - 5);
      const insetBottom = Math.max(0, Math.floor(window.innerHeight - bottom));
      // Watch the horizontal strip where the fixed button can cover the comparison.
      observer = new IntersectionObserver(([entry]) => {
        section.toggleAttribute('data-whatsapp-overlap', entry.isIntersecting);
      }, { rootMargin: `-${insetTop}px 0px -${insetBottom}px 0px` });
      observer.observe(section);
    }

    observeButtonPosition();
    window.addEventListener('resize', observeButtonPosition);
    return () => {
      observer?.disconnect();
      section.removeAttribute('data-whatsapp-overlap');
      window.removeEventListener('resize', observeButtonPosition);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="theory-to-execution"
      aria-labelledby="learning-comparison-heading"
      className="mec-difference mec-wide-layout"
      data-anim-ready={animReady ? 'true' : undefined}
      data-revealed={revealed ? 'true' : undefined}
    >
      <div className="mec-difference-inner mec-container">
        <header className="mec-difference-heading">
          <p className="home-section-label">THE MEC DIFFERENCE</p>
          <h2 id="learning-comparison-heading">
            From theory.
            <br />
            <em>To your next big thing.</em>
          </h2>
          <p className="mec-difference-intro">
            Learn the fundamentals. Then make something with them.{' '}
            <br />
            Turn classroom knowledge into work you can show.
          </p>
        </header>

        <div className="mec-difference-table-wrap">
          <table className="mec-difference-table">
            <caption className="sr-only">Classroom foundations and how you apply them at MEC</caption>
            <colgroup>
              <col className="mec-difference-topic-col" />
              <col className="mec-difference-other-col" />
              <col className="mec-difference-mec-col" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">What it means</th>
                <th scope="col">Other Colleges</th>
                <th scope="col">At MEC</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map(({ label, classroom, mec }, index) => (
                <tr key={label} className="mec-difference-row" style={{ '--row-index': index } as CSSProperties}>
                  <th scope="row">
                    {label}
                    <span className="mec-difference-description" aria-hidden="true">{classroom}</span>
                  </th>
                  <td>
                    <span className="mec-difference-icon" aria-hidden="true"><X /></span>
                    <span className="sr-only">{classroom}</span>
                  </td>
                  <td>
                    <span className="mec-difference-icon" aria-hidden="true"><Check /></span>
                    <span className="sr-only">{mec}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mec-difference-closing">
          Start with understanding. <strong>Leave with something to show.</strong>
          <ArrowUpRight aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
