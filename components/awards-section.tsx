'use client';

import { useState } from 'react';
import { ArrowLeft, MoveRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './awards-section.css';

const awards = [
  { id: 1, title: 'Emerging Engineering College Award', issuer: 'The Times of India', date: '2026' },
  { id: 2, title: 'Excellence in Infrastructure & Sustainable Campus', issuer: 'Times Education Icons', date: '2026' },
  { id: 3, title: 'Award of Excellence', issuer: 'Imarticus Learning', date: '8 August 2026' },
];

export default function AwardsSection() {
  const [active, setActive] = useState(0);
  const ordered = [...awards.slice(active), ...awards.slice(0, active)];

  return (
    <section className="awards-section" aria-labelledby="awards-title">
      <div className="awards-layout">
        <div className="awards-body">
          <div className="awards-intro">
            <h2 id="awards-title">Recognition for<br />design</h2>
            <div className="awards-controls">
              <button type="button" aria-label="Previous award" onClick={() => setActive((active + awards.length - 1) % awards.length)}><ArrowLeft /></button>
              <button type="button" aria-label="Next award" onClick={() => setActive((active + 1) % awards.length)}><MoveRight /></button>
            </div>
          </div>
          <ul className="awards-showcase" aria-label="Award cards">
            {ordered.map((award, index) => (
              <li className="awards-entry" key={index}>
                <div className="awards-medallion">
                  <img
                    className="awards-medallion-emblem"
                    src={sitePath('/awards/times-education-emblem.png')}
                    alt="Times Education Icons India"
                    width={376}
                    height={348}
                  />
                </div>
                <div className="awards-entry-caption">
                  <h3>{award.title}</h3>
                  <p className="awards-entry-name">{award.issuer}</p>
                  <p className="awards-entry-level">{award.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
