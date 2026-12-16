'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { sitePath } from '@/lib/site-path';
import './mec-impact-cards.css';

type StatSpec = {
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
  chartKind: 'area' | 'bars';
  values: number[];
};

type ProofAvatar = { src: string; alt: string };
type ProofLogo = { src: string; alt: string };

type ImpactCardData = {
  id: string;
  photoTag: string;
  photoTitle: string;
  photoSrc: string;
  photoAlt: string;
  category: string;
  heading: ReactNode;
  description: string;
  stats: [StatSpec, StatSpec];
  avatars?: ProofAvatar[];
  avatarCaption?: string;
  logos?: ProofLogo[];
  linkLabel: string;
  href: string;
};

const cards: ImpactCardData[] = [
  {
    id: 'systems-engineering',
    photoTag: '01 · Systems & Product Studio',
    photoTitle: 'Students ship production software from their first semester.',
    photoSrc: sitePath('/images/learning-journey/year-1.jpg'),
    photoAlt: 'Madras Engineering College student carrying a laptop in the campus corridor',
    category: 'B.E. Computer Science & Engineering',
    heading: <>Full-stack codebases, <em>built from scratch.</em></>,
    description: 'Every cohort progresses from UI engineering to backend APIs, cloud deployments, and real user feedback loops.',
    stats: [
      {
        target: 240,
        suffix: '+',
        label: 'Live student web & API builds deployed yearly',
        chartKind: 'area',
        values: [14, 28, 42, 68, 92],
      },
      {
        target: 94,
        suffix: '%',
        label: 'Projects passing mentor architecture reviews',
        chartKind: 'bars',
        values: [48, 56, 66, 78, 88, 94],
      },
    ],
    avatars: [
      { src: sitePath('/images/student-founders/portrait-1.jpg'), alt: 'CSE student builder portrait' },
      { src: sitePath('/images/student-founders/portrait-2.jpg'), alt: 'Student product lead portrait' },
      { src: sitePath('/images/student-founders/portrait-3.jpg'), alt: 'Student systems engineer portrait' },
    ],
    avatarCaption: 'Mentored builder cohorts',
    linkLabel: 'Explore B.E. CSE',
    href: '/programs/be-computer-science-engineering',
  },
  {
    id: 'industry-internships',
    photoTag: '02 · Industry Immersion',
    photoTitle: 'Work inside real engineering teams before graduation day.',
    photoSrc: sitePath('/images/learning-journey/year-2.jpg'),
    photoAlt: 'Student engineer holding laptop outdoors on campus',
    category: 'Placements & Paid Internships',
    heading: <>Pre-final year <em>engineering roles</em> at scale.</>,
    description: 'Guided mock panels, portfolio audits, and production sprints connect students with hiring engineering leaders.',
    stats: [
      {
        target: 12,
        suffix: ' mo',
        label: 'Embedded startup & industry immersion track',
        chartKind: 'area',
        values: [18, 34, 52, 74, 96],
      },
      {
        target: 92,
        suffix: '%',
        label: 'Graduates clearing placement readiness gates',
        chartKind: 'bars',
        values: [44, 58, 68, 79, 86, 92],
      },
    ],
    logos: [
      { src: sitePath('/company-logos/microsoft-on-white.svg'), alt: 'Microsoft' },
      { src: sitePath('/company-logos/amazon-on-white.svg'), alt: 'Amazon' },
      { src: sitePath('/company-logos/google.svg'), alt: 'Google' },
    ],
    linkLabel: 'Explore placements',
    href: '/placements',
  },
  {
    id: 'ai-research',
    photoTag: '03 · Applied AI & Data Systems',
    photoTitle: 'Turn structured datasets and models into reliable tools.',
    photoSrc: sitePath('/images/startup-process/launch.jpg'),
    photoAlt: 'Student presenting technical analysis in front of project team',
    category: 'B.Tech AI & Data Science',
    heading: <>Applied models paired with <em>clean infrastructure.</em></>,
    description: 'Students combine statistical reasoning, evaluation benchmarks, and deployed interfaces across focused sprints.',
    stats: [
      {
        target: 18,
        suffix: '+',
        label: 'Applied AI & data workbenches shipped by cohorts',
        chartKind: 'area',
        values: [16, 30, 48, 72, 95],
      },
      {
        target: 3.4,
        decimals: 1,
        suffix: '×',
        label: 'Faster model iteration across senior studio sprints',
        chartKind: 'bars',
        values: [36, 46, 58, 72, 84, 96],
      },
    ],
    avatars: [
      { src: sitePath('/images/student-founders/portrait-4.jpg'), alt: 'AI & DS researcher portrait' },
      { src: sitePath('/images/student-founders/portrait-5.jpg'), alt: 'Data systems engineer portrait' },
      { src: sitePath('/images/student-founders/portrait-6.jpg'), alt: 'ML sprint lead portrait' },
    ],
    avatarCaption: 'Research & model reviews',
    linkLabel: 'Explore AI & Data Science',
    href: '/programs/btech-artificial-intelligence-data-science-aids',
  },
  {
    id: 'founder-ventures',
    photoTag: '04 · Venture & Commercialisation',
    photoTitle: 'Launch prototypes with real users and measurable traction.',
    photoSrc: sitePath('/images/startup-process/commercialization.jpg'),
    photoAlt: 'Founding student team reviewing product growth charts around a table',
    category: 'Founder & CSBS Track',
    heading: <>From early prototype to <em>validated revenue.</em></>,
    description: 'Engineering teams learn pricing tests, customer discovery, and product launches with active startup mentors.',
    stats: [
      {
        target: 32,
        suffix: '+',
        label: 'Student prototypes tested in live campus pilots',
        chartKind: 'area',
        values: [12, 26, 50, 76, 98],
      },
      {
        target: 86,
        suffix: '%',
        label: 'Venture sprints reaching live demo day milestones',
        chartKind: 'bars',
        values: [40, 50, 62, 74, 80, 86],
      },
    ],
    avatars: [
      { src: sitePath('/images/student-founders/portrait-7.jpg'), alt: 'Student founder portrait' },
      { src: sitePath('/images/student-founders/portrait-8.jpg'), alt: 'Venture co-founder portrait' },
      { src: sitePath('/images/student-founders/portrait-9.jpg'), alt: 'Product strategist portrait' },
    ],
    avatarCaption: 'Campus demo-day founders',
    linkLabel: 'Explore B.E. CSBS',
    href: '/programs/be-computer-science-business-systems-csbs',
  },
];

function ImpactChart({ stat }: { stat: StatSpec }) {
  const maximum = Math.max(100, ...stat.values);
  const barStep = 146 / stat.values.length;

  return (
    <svg className="mec-impact-chart" viewBox="0 0 152 36" fill="none" aria-hidden="true">
      <path d="M3 33H149" stroke="var(--mec-impact-rule)" />
      {stat.chartKind === 'area' ? (
        <polyline
          points={stat.values.map((value, index) => {
            const x = 3 + index * 146 / (stat.values.length - 1);
            const y = 32 - value / maximum * 28;
            return `${x},${y}`;
          }).join(' ')}
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      ) : stat.values.map((value, index) => {
        const height = value / maximum * 28;
        return (
          <rect
            key={index}
            x={3 + index * barStep}
            y={32 - height}
            width={barStep - 5}
            height={height}
            fill="currentColor"
            opacity={index === stat.values.length - 1 ? 1 : .45}
          />
        );
      })}
    </svg>
  );
}

export default function MecImpactCards() {
  const headerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const header = headerRef.current;
    if (!track || !header) return;

    const cards = Array.from(track.querySelectorAll('article'));
    const stacking = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;
    let headingPinnedBottom = 0;

    const updateOverlap = () => {
      frame = 0;
      const bounds = stacking.matches ? cards.map((card) => card.getBoundingClientRect()) : [];
      const last = bounds.at(-1);
      const headingLift = last ? Math.min(0, last.top - headingPinnedBottom) : 0;
      header.style.setProperty('--impact-heading-lift', `${headingLift}px`);

      cards.forEach((card, index) => {
        const current = bounds[index];
        const next = bounds[index + 1];
        const overlap = current && next
          ? Math.max(0, Math.min(1, (current.bottom - next.top) / current.height))
          : 0;
        // Bring the frost in early, while most of the covered card is still visible.
        const frost = overlap ** 0.45;
        card.style.setProperty('--covered-progress', frost.toFixed(3));
      });
    };

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateOverlap);
    }

    const resizeObserver = new ResizeObserver(() => {
      const cardHeight = Math.max(...cards.map((card) => card.offsetHeight));
      track.style.setProperty('--impact-card-height', `${cardHeight}px`);
      const headingHeight = header.offsetHeight;
      track.style.setProperty('--impact-heading-height', `${headingHeight}px`);
      const inset = parseFloat(getComputedStyle(header).getPropertyValue('--impact-heading-top'));
      headingPinnedBottom = inset + headingHeight;
      scheduleUpdate();
    });
    resizeObserver.observe(header);
    cards.forEach((card) => resizeObserver.observe(card));
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    stacking.addEventListener('change', scheduleUpdate);
    scheduleUpdate();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      stacking.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  return (
    <section id="mec-impact-showcase" className="mec-impact-section scroll-mt-24" aria-labelledby="mec-impact-heading">
      <div className="mec-container">
        <header ref={headerRef} className="mec-impact-header">
          <div>
            <p className="mec-impact-eyebrow">Student Outcomes &amp; Ventures</p>
            <h2 id="mec-impact-heading">From First Commit<br />to <em>Real-World Impact.</em></h2>
          </div>
          <p className="mec-impact-sub">
            Track how cohorts progress from semester-one codebases to deployed systems, industry engineering teams, and launched ventures.
          </p>
        </header>

        <div ref={trackRef} className="mec-impact-stories">
          {cards.map((story, index) => (
            <article
              key={story.id}
              id={story.id}
              style={{ '--stack-index': index } as CSSProperties}
              aria-labelledby={`${story.id}-title`}
            >
              <div className="mec-impact-media">
                <Image
                  src={story.photoSrc}
                  alt={story.photoAlt}
                  fill
                  sizes="(max-width: 1536px) 96vw, 1440px"
                  unoptimized
                />
              </div>

              <div className="mec-impact-panel">
                <p className="mec-impact-kicker">{story.photoTag}</p>
                <div className="mec-impact-narrative">
                  <p className="mec-impact-category">{story.category}</p>
                  <h3 id={`${story.id}-title`}>{story.heading}</h3>
                  <p className="mec-impact-description">{story.description}</p>
                  <p className="mec-impact-caption">{story.photoTitle}</p>
                </div>

                <dl className="mec-impact-metrics">
                  {story.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.target.toFixed(stat.decimals ?? 0)}{stat.suffix}</dd>
                      <ImpactChart stat={stat} />
                    </div>
                  ))}
                </dl>

                <div className="mec-impact-footer">
                  {story.avatars && (
                    <div className="mec-impact-proof">
                      <div className="mec-impact-avatars">
                        {story.avatars.map((avatar) => (
                          <Image key={avatar.src} src={avatar.src} alt={avatar.alt} width={32} height={32} unoptimized />
                        ))}
                      </div>
                      <span>{story.avatarCaption}</span>
                    </div>
                  )}
                  {story.logos && (
                    <div className="mec-impact-logos">
                      {story.logos.map((logo) => (
                        <Image key={logo.src} src={logo.src} alt={logo.alt} width={70} height={20} unoptimized />
                      ))}
                    </div>
                  )}
                  <a className="mec-impact-link" href={sitePath(story.href)}>
                    {story.linkLabel} <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
