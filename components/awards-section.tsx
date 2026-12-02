import { sitePath } from '@/lib/site-path';
import './awards-section.css';

const awards = [
  { id: 1, title: 'Emerging Engineering College Award', issuer: 'The Times of India', date: '2026' },
  { id: 2, title: 'Excellence in Infrastructure & Sustainable Campus', issuer: 'Times Education Icons', date: '2026' },
  { id: 3, title: 'Award of Excellence', issuer: 'Imarticus Learning', date: '8 August 2026' },
];

export default function AwardsSection() {
  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <div className="awards-layout">
        <div className="awards-intro">
          <p className="home-section-label">Recognition</p>
          <h2 id="awards-title">More than a degree.<br /><span className="home-heading-highlight">A launchpad</span></h2>
          <p className="awards-description">Celebrating creativity, ambition and the work that brings ideas to life.</p>
        </div>
        <ul className="awards-showcase" aria-label="Award cards">
          {awards.map((award) => (
            <li className="awards-entry" key={award.id}>
              <div className="awards-medallion">
                <img
                  className="awards-medallion-emblem"
                  src={sitePath('/awards/times-education-emblem.png')}
                  alt="Times Education Icons India"
                  width={376}
                  height={348}
                />
                <p className="awards-entry-level">{award.date}</p>
                <p className="awards-entry-name">{award.issuer}</p>
              </div>
              <div className="awards-entry-caption">
                <h3>{award.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
