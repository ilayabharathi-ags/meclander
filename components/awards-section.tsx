import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import './awards-section.css';

const awards = [
  { id: 1, title: 'Emerging Engineering College Award', issuer: 'The Times of India', year: '2026', dayMonth: '' },
  { id: 2, title: 'Excellence in Infrastructure & Sustainable Campus', issuer: 'Times Education Icons', year: '2026', dayMonth: '' },
  { id: 3, title: 'Award of Excellence', issuer: 'Imarticus Learning', year: '2026', dayMonth: '8 August' },
];

const timesEmblem = sitePath('/awards/times-education-emblem.png');

export default function AwardsSection({ variant = 'default' }: { variant?: 'default' | 'home' }) {
  if (variant === 'home') {
    return (
      <section className="home-awards" aria-labelledby="awards-title">
        <header className="home-awards-intro">
          <Image
            unoptimized
            className="home-awards-trophy"
            src={sitePath('/awards/gold-trophy.jpg')}
            alt=""
            width={942}
            height={1669}
            sizes="(max-width: 959px) 135px, 18vw"
          />
          <div className="home-awards-copy">
            <h2 id="awards-title">Recognition for<br />design</h2>
            <a className="home-awards-arrow" href="#home-awards-list" aria-label="View the awards">
              <ArrowRight aria-hidden="true" />
            </a>
            <p className="home-awards-description">
              These awards recognize our work in engineering education, campus infrastructure, and sustainability.
            </p>
          </div>
        </header>
        <ul className="home-awards-list" id="home-awards-list" tabIndex={-1} aria-label="Awards">
          {awards.map(({ id, title, issuer, year, dayMonth }) => (
            <li key={id} className="home-awards-card">
              <div className="home-awards-shield">
                <Image
                  unoptimized
                  className="home-awards-emblem"
                  src={timesEmblem}
                  alt=""
                  width={376}
                  height={348}
                />
                <h3>{title}</h3>
                <p>{issuer} · {[dayMonth, year].filter(Boolean).join(' ')}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <div className="awards-layout">
        <header className="awards-intro">
          <p className="home-section-label">Our awards</p>
          <h2 id="awards-title">Our <em>award-winning</em> journey</h2>
        </header>
        <ul className="awards-showcase" aria-label="Awards">
          {awards.map((award) => (
            <li className="awards-entry" key={award.id}>
              <div className="awards-podium">
                <Image
                  unoptimized
                  className="awards-medallion-emblem"
                  src={timesEmblem}
                  alt=""
                  width={376}
                  height={348}
                />
              </div>
              <div className="awards-entry-caption">
                <p className="awards-entry-level">{[award.dayMonth, award.year].filter(Boolean).join(' ')}</p>
                <h3>{award.title}</h3>
                <p className="awards-entry-name">{award.issuer}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
