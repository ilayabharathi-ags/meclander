'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselItems = [
    ...awards,
    { id: 4, title: 'Anna University', issuer: 'Affiliated to', year: '', dayMonth: '' },
    { id: 5, title: 'AICTE', issuer: 'Institutional recognition', year: '', dayMonth: '' },
  ];
  const visibleAwards = carouselItems;
  if (variant === 'home') {
    return (
      <section className="home-awards" aria-labelledby="awards-title">
        <div className="awards-carousel-shell">
          <header className="awards-carousel-heading">
            <h2 id="awards-title">Awards and recognition</h2>
          </header>
          <p className="awards-carousel-description">Recognition for engineering education, campus infrastructure, and sustainability.</p>
              <div className="awards-carousel-controls">
                <button type="button" aria-label="Previous award" disabled={visibleAwards.length < 2} onClick={() => setActiveIndex((activeIndex + visibleAwards.length - 1) % visibleAwards.length)}><ArrowLeft aria-hidden="true" /></button>
                <button type="button" aria-label="Next award" disabled={visibleAwards.length < 2} onClick={() => setActiveIndex((activeIndex + 1) % visibleAwards.length)}><ArrowRight aria-hidden="true" /></button>
              </div>
          <div className="awards-carousel-layout">
            <div className="awards-carousel-cards" aria-live="polite">
              {visibleAwards.map((_, offset) => {
                const award = visibleAwards[(activeIndex + offset) % visibleAwards.length];
                return (
                  <article key={award.id} className={offset === 0 ? 'awards-carousel-card is-featured' : 'awards-carousel-card'}>
                    <Image unoptimized src={sitePath(award.id === 4 ? '/awards/anna-university.png' : award.id === 5 ? '/awards/aicte.png' : award.id === 3 ? '/awards/imarticus.png' : '/awards/emerging-engineering.png')} alt="" width={376} height={348} />
                    <div className="awards-carousel-card-details">
                    <h3>{award.title}</h3>
                    <p>{award.issuer}</p>
                    <span>{[award.dayMonth, award.year].filter(Boolean).join(' ')}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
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
