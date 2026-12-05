import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import { AwardBadge } from '@/components/ui/award-badge';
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
        <div className="home-awards-layout">
          <header className="home-awards-intro">
            <div>
              <h2 id="awards-title">Awards and recognition</h2>
              <p>Recognition for engineering education, campus infrastructure, and sustainability.</p>
            </div>
            <ul className="home-awards-institutions" aria-label="Institutional recognition">
              <li>
                <AwardBadge label="Affiliated to" title="Anna University" logo={sitePath('/awards/anna-university.png')} />
              </li>
              <li>
                <AwardBadge label="Institutional recognition" title="AICTE" logo={sitePath('/awards/aicte.png')} />
              </li>
            </ul>
          </header>
          <ul className="home-awards-list" id="home-awards-list" aria-label="Awards">
            {awards.map(({ id, title, issuer, year, dayMonth }) => (
              <li key={id} className="home-awards-card">
                <div className="home-awards-card-media">
                  <Image
                    unoptimized
                    src={id === 3 ? sitePath('/awards/imarticus.png') : timesEmblem}
                    alt=""
                    width={id === 3 ? 176 : 376}
                    height={id === 3 ? 176 : 348}
                  />
                </div>
                <div className="home-awards-card-copy">
                  <p>{issuer} · {[dayMonth, year].filter(Boolean).join(' ')}</p>
                  <h3>{title}</h3>
                </div>
              </li>
            ))}
          </ul>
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
