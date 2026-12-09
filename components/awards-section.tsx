'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { sitePath } from '@/lib/site-path';
import './awards-section.css';

type ShieldAward = {
  id: number;
  title: string;
  ribbon: string;
  year: string;
  logo: string;
  ribbonBg: string;
  ribbonInk: string;
};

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

const shieldAwards: ShieldAward[] = [
  {
    id: 1,
    title: 'Emerging College',
    ribbon: 'TIMES INDIA',
    year: '2026',
    logo: '/awards/emerging-engineering.png',
    ribbonBg: '#c6ff35',
    ribbonInk: '#171c16',
  },
  {
    id: 2,
    title: 'Sustainable Campus',
    ribbon: 'TIMES ICONS',
    year: '2026',
    logo: '/awards/times-education-emblem.png',
    ribbonBg: '#234a34',
    ribbonInk: '#ffffff',
  },
  {
    id: 3,
    title: 'Award of Excellence',
    ribbon: 'IMARTICUS',
    year: '2026',
    logo: '/awards/imarticus.png',
    ribbonBg: '#324829',
    ribbonInk: '#c6ff35',
  },
  {
    id: 4,
    title: 'Affiliated Campus',
    ribbon: 'ANNA UNIV.',
    year: 'CHENNAI',
    logo: '/awards/anna-university.png',
    ribbonBg: '#1c241b',
    ribbonInk: '#ffffff',
  },
  {
    id: 5,
    title: 'Approved Institute',
    ribbon: 'AICTE',
    year: 'INDIA',
    logo: '/awards/aicte.png',
    ribbonBg: '#c6ff35',
    ribbonInk: '#171c16',
  },
];

const awardMetrics = [
  {
    value: '92%',
    description: 'of MEC graduates achieve strong placement readiness across top tech firms',
  },
  {
    value: '200+',
    description: 'hours of hands-on AI learning and live product sprints from year one',
  },
  {
    value: '100+',
    description: 'companies hiring across AI, software engineering, and high-growth startups',
  },
];

const timesEmblem = sitePath('/awards/times-education-emblem.png');

export default function AwardsSection({
  variant = 'default',
  id,
}: {
  variant?: 'default' | 'home';
  id?: string;
}) {
  const reducedMotion = useReducedMotion();

  if (variant === 'home') {
    return (
      <section id={id} className="home-awards" aria-labelledby="awards-title">
        <motion.div
          className="home-awards-panel"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="home-awards-eyebrow">
            <span aria-hidden="true" /> Awards &amp; Recognition
          </p>
          <h2 id="awards-title" className="home-awards-headline">
            Madras Engineering College is the campus of choice for{' '}
            <span>next-gen AI &amp; product engineers</span> in 2026
          </h2>

          <ul className="home-awards-shields" aria-label="MEC awards and recognitions">
            {shieldAwards.map((badge, index) => (
              <motion.li
                key={badge.id}
                className="home-awards-shield"
                initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: reducedMotion ? 0 : index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.03 }}
              >
                <div className="home-awards-shield-card">
                  <span
                    className="home-awards-shield-cap"
                    style={{ background: badge.ribbonBg }}
                    aria-hidden="true"
                  />
                  <span className="home-awards-shield-logo">
                    <Image unoptimized src={sitePath(badge.logo)} alt="" width={40} height={40} />
                  </span>
                  <strong className="home-awards-shield-title">{badge.title}</strong>
                  <span
                    className="home-awards-shield-ribbon"
                    style={{ background: badge.ribbonBg, color: badge.ribbonInk }}
                  >
                    {badge.ribbon}
                  </span>
                  <span className="home-awards-shield-year">{badge.year}</span>
                </div>
              </motion.li>
            ))}
          </ul>

          <ul className="home-awards-metrics" aria-label="MEC key highlights">
            {awardMetrics.map((metric, index) => (
              <motion.li
                key={metric.value}
                className="home-awards-metric-card"
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: reducedMotion ? 0 : 0.15 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="home-awards-metric-value">{metric.value}</p>
                <p className="home-awards-metric-desc">{metric.description}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>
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
