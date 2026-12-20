'use client';

import Image from 'next/image';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { sitePath } from '@/lib/site-path';
import { CompanyLogoSprite } from '@/components/ui/company-logo-sprite';
import { TechSpriteIcon } from '@/components/ui/tech-sprite-icon';
import './mec-impact-cards.css';

type StatSpec = {
  target: number;
  suffix?: string;
  decimals?: number;
  label: string;
  chartKind: 'area' | 'bars';
  values: number[];
};

type ProofAvatar = { index: number; alt: string };
type ProofLogo = { file: string; alt: string };
type ProofTechIcon = { id?: string; imgSrc?: string; label: string; color?: string; viewBox?: string };

type ImpactCardData = {
  id: string;
  photoTag: string;
  photoTitle: string;
  photoSrc: string;
  photoAlt: string;
  category: string;
  heading: ReactNode;
  description: string;
  stats?: [StatSpec, StatSpec];
  avatars?: ProofAvatar[];
  avatarCaption?: string;
  logos?: ProofLogo[];
  techIcons?: ProofTechIcon[];
};

const cards: ImpactCardData[] = [
  {
    id: 'frontend-essentials',
    photoTag: '01 · Frontend Engineering',
    photoTitle: 'Build responsive, accessible web interfaces from week one.',
    photoSrc: sitePath('/images/learning-journey/year-1.webp'),
    photoAlt: 'Madras Engineering College student carrying a laptop in the campus corridor',
    category: 'Web & UI Development Essentials',
    heading: <>Web &amp; UI development, <em>built from scratch.</em></>,
    description: 'Discover the building blocks of great web design and front-end engineering — layouts, design systems, interactivity, and fast modern web apps.',
    techIcons: [
      { id: 'SiHtml5', label: 'HTML5', color: '#e34f26' },
      { id: 'FaCss3Alt', label: 'CSS3', color: '#1572b6', viewBox: '0 0 384 512' },
      { id: 'SiJavascript', label: 'JavaScript', color: '#ba8900' },
      { id: 'SiReact', label: 'React', color: '#087ea4' },
      { id: 'SiVercel', label: 'Vercel', color: '#141517' },
      { imgSrc: '/company-logos/figma.svg', label: 'Figma' },
    ],
  },
  {
    id: 'backend-building-blocks',
    photoTag: '02 · Backend Engineering',
    photoTitle: 'Go behind the scenes with clean APIs and server architecture.',
    photoSrc: sitePath('/images/learning-journey/year-2.webp'),
    photoAlt: 'Student engineer holding laptop outdoors on campus',
    category: 'Backend Building Blocks',
    heading: <>Backend building blocks <em>for real APIs.</em></>,
    description: 'Go behind the scenes! Build competency in core backend engineering, REST APIs, authentication, server architecture, and reliable data handling.',
    techIcons: [
      { id: 'SiNodedotjs', label: 'Node.js', color: '#43853d' },
      { id: 'SiExpress', label: 'Express.js', color: '#141517' },
      { id: 'TbApi', label: 'REST API', color: '#137843' },
      { id: 'SiPython', label: 'Python', color: '#3776ab' },
      { id: 'SiPostman', label: 'Postman', color: '#e94e1b' },
      { id: 'SiDocker', label: 'Docker', color: '#1d63ed' },
    ],
  },
  {
    id: 'databases-data-layer',
    photoTag: '03 · Database & Data Layer',
    photoTitle: 'Structure, query, and scale persistent data reliably.',
    photoSrc: sitePath('/images/startup-process/launch.webp'),
    photoAlt: 'Student presenting technical analysis in front of project team',
    category: 'Databases & Data Handling',
    heading: <>Databases &amp; data systems <em>built to scale.</em></>,
    description: 'Master relational and document databases, indexing, stored procedures, real-time sync, and cloud analytics pipelines powering modern software.',
    techIcons: [
      { id: 'SiPostgresql', label: 'PostgreSQL', color: '#336791' },
      { id: 'SiMongodb', label: 'MongoDB', color: '#008c45' },
      { id: 'TbSql', label: 'SQL', color: '#1565a7' },
      { id: 'SiFirebase', label: 'Firebase', color: '#dd8500' },
      { id: 'SiSnowflake', label: 'Snowflake', color: '#0087b9' },
      { id: 'SiDatabricks', label: 'Databricks', color: '#e04436' },
    ],
  },
  {
    id: 'systems-engineering',
    photoTag: '04 · Systems & Product Studio',
    photoTitle: 'Students ship production software from their first semester.',
    photoSrc: sitePath('/images/startup-process/validation.jpg'),
    photoAlt: 'Student engineers collaborating over a laptop during product review',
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
      { index: 0, alt: 'CSE student builder portrait' },
      { index: 1, alt: 'Student product lead portrait' },
      { index: 2, alt: 'Student systems engineer portrait' },
    ],
    avatarCaption: 'Mentored builder cohorts',
  },
  {
    id: 'industry-internships',
    photoTag: '05 · Industry Immersion',
    photoTitle: 'Work inside real engineering teams before graduation day.',
    photoSrc: sitePath('/images/learning-journey/year-4.jpg'),
    photoAlt: 'Smiling engineering graduate at Madras Engineering College',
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
      { file: 'microsoft-on-white.svg', alt: 'Microsoft' },
      { file: 'amazon-on-white.svg', alt: 'Amazon' },
      { file: 'google.svg', alt: 'Google' },
    ],
  },
  {
    id: 'ai-research',
    photoTag: '06 · Applied AI & Data Systems',
    photoTitle: 'Turn structured datasets and models into reliable tools.',
    photoSrc: sitePath('/images/learning-journey/year-3.jpg'),
    photoAlt: 'Senior engineering student holding a laptop',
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
      { index: 3, alt: 'AI & DS researcher portrait' },
      { index: 4, alt: 'Data systems engineer portrait' },
      { index: 5, alt: 'ML sprint lead portrait' },
    ],
    avatarCaption: 'Research & model reviews',
  },
  {
    id: 'founder-ventures',
    photoTag: '07 · Venture & Commercialisation',
    photoTitle: 'Launch prototypes with real users and measurable traction.',
    photoSrc: sitePath('/images/startup-process/commercialization.webp'),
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
      { index: 6, alt: 'Student founder portrait' },
      { index: 7, alt: 'Venture co-founder portrait' },
      { index: 8, alt: 'Product strategist portrait' },
    ],
    avatarCaption: 'Campus demo-day founders',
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
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll('article'));
    const stacking = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let frame = 0;

    const updateOverlap = () => {
      frame = 0;
      const bounds = stacking.matches ? cards.map((card) => card.getBoundingClientRect()) : [];
      cards.forEach((card, index) => {
        const current = bounds[index];
        const next = bounds[index + 1];
        const overlap = card.dataset.stackable === 'true' && current && next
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

    function updateCardSizes() {
      const inset = parseFloat(getComputedStyle(document.documentElement).fontSize);
      cards.forEach((card) => {
        const stickyTop = parseFloat(getComputedStyle(card).scrollMarginBlockStart);
        card.dataset.stackable = String(card.offsetHeight <= window.innerHeight - stickyTop - inset);
      });
      scheduleUpdate();
    }

    const resizeObserver = new ResizeObserver(updateCardSizes);
    cards.forEach((card) => resizeObserver.observe(card));
    window.addEventListener('resize', updateCardSizes, { passive: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    stacking.addEventListener('change', scheduleUpdate);
    updateCardSizes();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateCardSizes);
      window.removeEventListener('scroll', scheduleUpdate);
      stacking.removeEventListener('change', scheduleUpdate);
    };
  }, []);

  return (
    <section id="mec-impact-showcase" className="mec-impact-section scroll-mt-24" aria-labelledby="mec-impact-heading">
      <div className="mec-container">
        <header className="mec-impact-header">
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

                {story.stats && (
                  <dl className="mec-impact-metrics">
                    {story.stats.map((stat) => (
                      <div key={stat.label}>
                        <dt>{stat.label}</dt>
                        <dd>{stat.target.toFixed(stat.decimals ?? 0)}{stat.suffix}</dd>
                        <ImpactChart stat={stat} />
                      </div>
                    ))}
                  </dl>
                )}

                {story.techIcons && (
                  <ul className="mec-impact-tech-grid" aria-label={`${story.category} technologies`}>
                    {story.techIcons.map((icon) => (
                      <li key={icon.label} className="mec-impact-tech-tile">
                        {icon.imgSrc ? (
                          <img
                            src={sitePath(icon.imgSrc)}
                            alt=""
                            aria-hidden="true"
                            width={40}
                            height={40}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <TechSpriteIcon
                            id={icon.id!}
                            viewBox={icon.viewBox}
                            size={40}
                            color={icon.color}
                          />
                        )}
                        <span>{icon.label}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(story.avatars || story.logos) && (
                  <div className="mec-impact-footer">
                    {story.avatars && (
                      <div className="mec-impact-proof">
                        <div className="mec-impact-avatars">
                          {story.avatars.map((avatar) => (
                            <span
                              key={avatar.index}
                              role="img"
                              aria-label={avatar.alt}
                              className="relative inline-block size-8 overflow-hidden"
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={sitePath('/images/founders-strip-sprite.webp')}
                                alt=""
                                aria-hidden="true"
                                width={864}
                                height={96}
                                loading="lazy"
                                decoding="async"
                                className="pointer-events-none absolute top-0 h-full max-w-none"
                                style={{ width: '900%', left: `${-avatar.index * 100}%`, maxWidth: 'none', maxHeight: 'none', border: 0, borderRadius: 0, margin: 0 }}
                              />
                            </span>
                          ))}
                        </div>
                        <span>{story.avatarCaption}</span>
                      </div>
                    )}
                    {story.logos && (
                      <div className="mec-impact-logos">
                        {story.logos.map((logo) => (
                          <CompanyLogoSprite key={logo.file} file={logo.file} name={logo.alt} width={70} height={20} />
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
