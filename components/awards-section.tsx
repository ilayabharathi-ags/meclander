'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowLeft, MoveRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './awards-section.css';

const awards = [
  { id: 1, title: 'Emerging Engineering College Award', issuer: 'The Times of India', year: '2026', dayMonth: '' },
  { id: 2, title: 'Excellence in Infrastructure & Sustainable Campus', issuer: 'Times Education Icons', year: '2026', dayMonth: '' },
  { id: 3, title: 'Award of Excellence', issuer: 'Imarticus Learning', year: '2026', dayMonth: '8 August' },
];

export default function AwardsSection() {
  const [active, setActive] = useState(2);
  const ordered = [...awards.slice(active), ...awards.slice(0, active)];

  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <div className="awards-layout">
        <div className="awards-body">
          <div className="awards-intro">
            <h2 id="awards-title">Recognition<br />for design</h2>
            <div className="awards-controls">
              <button type="button" aria-label="Previous award" onClick={() => setActive((active + awards.length - 1) % awards.length)}><ArrowLeft /></button>
              <button type="button" aria-label="Next award" onClick={() => setActive((active + 1) % awards.length)}><MoveRight /></button>
            </div>
          </div>
          <ul className="awards-showcase" aria-label="Award cards">
            {ordered.map((award, position) => (
              <li className="awards-entry" key={award.id}>
                <button
                  type="button"
                  className="awards-card-select"
                  aria-label={position === 0 ? 'Show next award' : `Feature ${award.title}`}
                  onClick={() => setActive((active + (position || 1)) % awards.length)}
                />
                <div className="awards-medallion">
                  <Image unoptimized
                    className="awards-medallion-emblem"
                    src={sitePath('/awards/times-education-emblem.png')}
                    alt="Times Education Icons India"
                    width={376}
                    height={348}
                  />
                </div>
                <div className="awards-entry-caption">
                  <p className="awards-entry-level">{award.dayMonth && award.dayMonth + ' '}<strong>{award.year}</strong></p>
                  <h3>{award.title}</h3>
                  <p className="awards-entry-name">{award.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
