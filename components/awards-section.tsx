import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import './awards-section.css';

const featuredAward = {
  id: 2,
  title: 'Excellence in Infrastructure & Sustainable Campus',
  issuer: 'Times Education Icons',
  year: '2026',
  dayMonth: '',
};
const excellenceAward = { id: 3, title: 'Award of Excellence', issuer: 'Imarticus Learning', year: '2026', dayMonth: '8 August' };
const emergingAward = { id: 1, title: 'Emerging Engineering College Award', issuer: 'The Times of India', year: '2026', dayMonth: '' };
const awards = [
  emergingAward,
  featuredAward,
  excellenceAward,
];

const timesEmblem = sitePath('/awards/times-education-emblem.png');

export default function AwardsSection({ variant = 'default' }: { variant?: 'default' | 'home' }) {
  if (variant === 'home') {
    return (
      <section className="home-awards" aria-labelledby="awards-title">
        <div className="home-awards-banner">
          <header className="home-awards-banner-copy">
            <p className="type-eyebrow">Awards &amp; Recognition</p>
            <h2 id="awards-title">Emerging Engineering <span>College Award</span></h2>
            <p className="home-awards-banner-credit">{emergingAward.issuer} <span>{emergingAward.year}</span></p>
            <p className="home-awards-banner-description">
              Madras Engineering College is proud to be recognized by The Times of India for our commitment to innovation-led education, nurturing the next generation of founders and market disruptors.
            </p>
            <ul className="home-awards-badges" aria-label="Times Education Icons awards">
              {[emergingAward, featuredAward].map(({ id, title, year }) => (
                <li key={id}>
                  <span className="home-awards-badge-emblem">
                    <Image unoptimized src={sitePath('/awards/times-recognitions.png')} alt="" width={1350} height={750} />
                  </span>
                  <strong>{title}</strong>
                  <span className="home-awards-badge-year">{year}</span>
                </li>
              ))}
            </ul>
          </header>
          <figure className="home-awards-banner-photo">
            <div className="home-awards-photo-frame">
              <Image unoptimized fill src={sitePath('/awards/infrastructure-award.jpg')} sizes="(min-width: 1024px) 48vw, 100vw" alt="MEC receiving the Times Education Icons award for infrastructure and sustainability" />
            </div>
          </figure>
        </div>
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
