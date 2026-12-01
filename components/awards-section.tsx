import { Award } from 'lucide-react';
import './awards-section.css';

export default function AwardsSection() {
  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <header className="awards-section-header">
        <p className="home-section-label">Recognition</p><h2 id="awards-title" className="awards-heading">
          More than a degree.<br /><em>A launchpad</em>
        </h2>
<p className="home-section-description">Celebrating creativity, ambition and the work that brings ideas to life.</p>
      </header>
      <ul className="awards-showcase" aria-label="Awards">
        {[1, 2, 3].map(number => (
          <li className="awards-entry" key={number}>
            <div className="awards-entry-mark"><Award aria-hidden="true" strokeWidth={1.4} /></div>
            <p className="awards-entry-level">Gold award</p>
            <h3>Winner.</h3>
            <p className="awards-entry-name">A Design Award<br />&amp; Competition</p>
            <div className="awards-entry-meta"><span>Ali Imam</span><span>June 2025</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
