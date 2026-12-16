'use client';

import { useRef, type CSSProperties } from 'react';
import { ArrowDownLeft, ArrowRight } from 'lucide-react';
import {
  type IconType,
  FaAws,
  FaCss3Alt,
  FaJava,
  SiBootstrap,
  SiC,
  SiCloudflare,
  SiCursor,
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiGithub,
  SiGoogle,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiKubernetes,
  SiMongodb,
  SiNodedotjs,
  SiNotion,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiVercel,
} from '@/components/ui/tech-icons';
import './mec-stacking-journey.css';

type TechLogoSpec = {
  name: string;
  Icon?: IconType;
  color: string;
  monogram?: string;
};

type PhaseItem = {
  number: number;
  program: string;
  subtitle: string;
  title: string;
  description: string;
  logos: TechLogoSpec[];
  outcomes: string[];
  tags: string[];
};

const PHASES: PhaseItem[] = [
  {
    number: 1,
    program: 'B.E. in Computer Science and Engineering',
    subtitle: "The Complete AI Builder's Foundation",
    title: 'AI-Powered Full-Stack Development',
    description:
      'Start building with AI. UI to API, frontend to backend, design to deployment - accelerated by AI. You graduate Phase 1 knowing how the whole system works.',
    logos: [
      { name: 'HTML', Icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS', Icon: FaCss3Alt, color: '#1572b6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#d4a017' },
      { name: 'React', Icon: SiReact, color: '#0ea5e9' },
      { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952b3' },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', Icon: SiExpress, color: '#191a1b' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#138a36' },
      { name: 'Firebase', Icon: SiFirebase, color: '#d97706' },
      { name: 'JWT', Icon: SiJsonwebtokens, color: '#7c3aed' },
      { name: 'Postman', Icon: SiPostman, color: '#ea580c' },
      { name: 'GitHub', Icon: SiGithub, color: '#191a1b' },
      { name: 'Cursor', Icon: SiCursor, color: '#191a1b' },
      { name: 'Tailwind', Icon: SiTailwindcss, color: '#0284c7' },
      { name: 'Canva', color: '#00a8cc', monogram: 'C' },
      { name: 'GraphQL', Icon: SiGraphql, color: '#e10098' },
      { name: 'Figma', Icon: SiFigma, color: '#f24e1e' },
      { name: 'Sentry', color: '#362d59', monogram: 'S' },
      { name: 'Diffblue', color: '#2563eb', monogram: 'D' },
      { name: 'Webflow', color: '#146ef5', monogram: 'W' },
    ],
    outcomes: [
      'Stop submitting projects nobody reads - build live products with real users, a real URL, and a feedback loop that actually runs.',
      'Own the entire stack: React up front, Node + Express in the middle, MongoDB at the back. No handoffs, no excuses - you built all of it.',
      "Ship with confidence - you'll know how auth works, why APIs break, and how to fix it at 11pm the night before a demo.",
    ],
    tags: [
      'Responsive UI',
      'API Architecture',
      'Auth & JWT',
      'Database Models',
      'User Flows',
      'Visual Design',
      'Server-Side Logic',
      'Security Essentials',
      'Error Handling',
      'Cross-Platform Apps',
    ],
  },
  {
    number: 2,
    program: 'B.E. in Computer Science and Engineering',
    subtitle: 'Systems, Scalability & Software Engineering',
    title: 'Production-Grade Systems Design',
    description:
      'Go deep on computer science fundamentals that actually matter. Algorithms, system design, OS internals - the stuff that separates a coder from an engineer.',
    logos: [
      { name: 'Python', Icon: SiPython, color: '#3776ab' },
      { name: 'C', Icon: SiC, color: '#00599c' },
      { name: 'Java', Icon: FaJava, color: '#d97706' },
      { name: 'LeetCode', color: '#b45309', monogram: 'LC' },
      { name: 'HackerRank', color: '#00a859', monogram: 'HR' },
      { name: 'GitHub', Icon: SiGithub, color: '#191a1b' },
      { name: 'Docker', Icon: SiDocker, color: '#2496ed' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791' },
      { name: 'Cursor', Icon: SiCursor, color: '#191a1b' },
    ],
    outcomes: [
      "Master DSA, system design, and OS internals, the knowledge that separates candidates who clear FAANG rounds from those who don't.",
      'Go beyond CRUD. Learn how databases work under the hood, how compilers process your code, and how the OS manages resources you take for granted.',
      'Design systems from scratch, including rate limiters, URL shorteners, and distributed caches, the kinds of problems real interviews give senior engineers.',
    ],
    tags: [
      'Data Structures',
      'Algorithms',
      'System Design',
      'OS Internals',
      'Compiler Theory',
      'DBMS',
      'Scalability',
      'Distributed Systems',
      'Code Optimisation',
      'Problem Solving',
    ],
  },
  {
    number: 3,
    program: 'B.E. in Computer Science and Engineering',
    subtitle: 'Build. Optimize. Scale',
    title: 'Build Your Product. Make It Real.',
    description:
      'This is where everything clicks. Take what you built in Phase 1 and specialised in Phase 2, and ship a real product of your own. Any idea. Your stack. Your call. Build it, optimise it, and scale it like a real product team. Take it to Phase 4 to commercialise, or step into a company and learn from the inside.',
    logos: [
      { name: 'Jira', color: '#0052cc', monogram: 'J' },
      { name: 'Notion', Icon: SiNotion, color: '#191a1b' },
      { name: 'Trello', color: '#0079bf', monogram: 'T' },
      { name: 'Supabase', color: '#16a34a', monogram: 'S' },
      { name: 'Redis', Icon: SiRedis, color: '#dc2626' },
      { name: 'AWS', Icon: FaAws, color: '#d97706' },
      { name: 'Datadog', color: '#632ca6', monogram: 'DD' },
      { name: 'Sentry', color: '#362d59', monogram: 'S' },
      { name: 'Mixpanel', color: '#7856ff', monogram: 'M' },
      { name: 'Kubernetes', Icon: SiKubernetes, color: '#326ce5' },
      { name: 'Figma', Icon: SiFigma, color: '#f24e1e' },
      { name: 'Architecture', Icon: SiCloudflare, color: '#f38020' },
      { name: 'Vercel', Icon: SiVercel, color: '#191a1b' },
      { name: 'Postman', Icon: SiPostman, color: '#ea580c' },
      { name: 'Linear', color: '#5e6ad2', monogram: 'L' },
    ],
    outcomes: [
      'Pick any idea - build it end to end. Design, code, deploy, monitor. Your product, your decisions, your name on it.',
      'Your product just hit 10,000 users. Does it survive? Learn caching, load handling, and bottleneck analysis before the spike finds the weakness for you.',
      'Run like a real product team - weekly sprints, live feedback loops, performance dashboards. Graduate Phase 3 with something on the internet handling real traffic.',
    ],
    tags: [
      'Product Build',
      'Agile Workflow',
      'Scaling Systems',
      'Load Handling',
      'Caching',
      'Full-Stack Integration',
      'Production Debugging',
    ],
  },
  {
    number: 4,
    program: 'B.E. in Computer Science and Engineering',
    subtitle: 'Commercialise Your Product',
    title: 'Launch. Revenue. Scale.',
    description:
      'Your product works, now turn it into a business. Go to market, acquire real users, build your revenue model, and pitch to investors. This is the founder track.',
    logos: [
      { name: 'Amplitude', color: '#1e61f0', monogram: 'A' },
      { name: 'Mixpanel', color: '#7856ff', monogram: 'M' },
      { name: 'Hotjar', color: '#fd3a5c', monogram: 'HJ' },
      { name: 'Stripe', color: '#635bff', monogram: 'St' },
      { name: 'Razorpay', color: '#2563eb', monogram: 'R' },
      { name: 'Firebase', Icon: SiFirebase, color: '#d97706' },
      { name: 'CleverTap', color: '#e11d48', monogram: 'CT' },
      { name: 'HubSpot', color: '#ff7a59', monogram: 'H' },
      { name: 'Pitch', color: '#6d28d9', monogram: 'P' },
      { name: 'Pendo', color: '#e11d48', monogram: 'Pe' },
      { name: 'Product Hunt', color: '#da552f', monogram: 'PH' },
      { name: 'Notion', Icon: SiNotion, color: '#191a1b' },
    ],
    outcomes: [
      'Go to market, run growth experiments, acquire your first 1,000 users, and test a pricing model that generates real revenue.',
      'Pitch to real investors with a strong deck, traction metrics & a proven revenue model, not just a concept but proof that people will pay for what you built.',
      'Graduate with a live, revenue-generating product, the kind that makes recruiters, investors, and accelerators stop and take notice.',
    ],
    tags: [
      'Go-To-Market',
      'Revenue Modelling',
      'Growth Hacking',
      'Investor Pitching',
      'User Acquisition',
      'Product Analytics',
      'Freemium Strategy',
      'Startup Ops',
    ],
  },
  {
    number: 5,
    program: 'B.E. in Computer Science and Engineering',
    subtitle: 'Go Deep Inside a Company',
    title: 'Internship',
    description:
      'Go inside a startup, product team, or enterprise for a full year. Own features, ship code, sit in real meetings, and build something that goes live before you graduate.',
    logos: [
      { name: 'Jira', color: '#0052cc', monogram: 'J' },
      { name: 'Slack', color: '#4a154b', monogram: 'Sl' },
      { name: 'Notion', Icon: SiNotion, color: '#191a1b' },
      { name: 'Figma', Icon: SiFigma, color: '#f24e1e' },
      { name: 'GitHub', Icon: SiGithub, color: '#191a1b' },
      { name: 'Postman', Icon: SiPostman, color: '#ea580c' },
      { name: 'Linear', color: '#5e6ad2', monogram: 'L' },
      { name: 'Loom', color: '#625df5', monogram: 'Lo' },
      { name: 'Datadog', color: '#632ca6', monogram: 'DD' },
      { name: 'Sentry', color: '#362d59', monogram: 'S' },
      { name: 'Confluence', color: '#0052cc', monogram: 'Co' },
      { name: 'Analytics', Icon: SiGoogle, color: '#e37400' },
    ],
    outcomes: [
      'Spend 12 months embedded in a real team, owning sprints and making product decisions.',
      'Ship features that reach production before you graduate, contributing to real products used by real users at scale.',
      'Learn directly from founders, CTOs, and PMs through real execution, real pressure, and mentorship no classroom can replicate.',
    ],
    tags: [
      'Agile & Sprints',
      'Feature Ownership',
      'Stakeholder Comms',
      'Production Shipping',
      'Code Reviews',
      'Incident Response',
      'Cross-team Collab',
      'Career Readiness',
    ],
  },
];

/**
 * Scroll-driven sticky 5-phase engineering progression section on the home page.
 */
export default function MecStackingJourney() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToPhase = (phaseIndex: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clampedIndex = Math.max(0, Math.min(PHASES.length - 1, phaseIndex));
    const cards = Array.from(track.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    const targetCard = cards[clampedIndex];
    if (!targetCard) return;

    const firstRect = cards[0].getBoundingClientRect();
    const trackRect = track.getBoundingClientRect();
    const styles = getComputedStyle(track);
    const gapPx = Number.parseFloat(styles.rowGap || '28') || 28;
    const cardHeight = firstRect.height;
    const staticTopInTrack = clampedIndex * (cardHeight + gapPx);
    const stickyTopPx = Number.parseFloat(getComputedStyle(targetCard).top) || 126;
    const trackDocTop = trackRect.top + window.scrollY;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isStacked = getComputedStyle(targetCard).position === 'sticky';

    const destinationY = isStacked
      ? trackDocTop + staticTopInTrack - stickyTopPx
      : targetCard.getBoundingClientRect().top + window.scrollY - 96;

    window.scrollTo({
      top: Math.max(0, destinationY),
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="level-up"
      className="mec-stacking-journey mec-level-up-section scroll-mt-24"
      aria-labelledby="mec-stacking-title"
    >
      <header className="mec-level-up-header">
        <p className="mec-level-up-eyebrow">
          <span aria-hidden="true">●</span> Level Up
        </p>
        <h2 id="mec-stacking-title" className="mec-level-up-heading">
          Design. Develop. Disrupt.
        </h2>
        <p className="mec-level-up-desc">
          Develop powerful software, solve real-world problems and shape the future of technology
          through innovation and scalable solutions.
        </p>
      </header>

      <div ref={trackRef} className="mec-level-up-track">
        {PHASES.map((phase, index) => (
          <div
            key={phase.number}
            className="mec-level-up-item"
            style={{ '--stack-index': index } as CSSProperties}
          >
            <article className="mec-level-up-card" aria-label={`Phase ${phase.number}: ${phase.title}`}>
              <div className="mec-level-up-card-top">
                <div className="mec-level-up-card-meta">
                  <p className="mec-level-up-card-program">{phase.program}</p>
                  <p className="mec-level-up-card-subtitle">{phase.subtitle}</p>
                </div>

                <fieldset className="mec-level-up-phases">
                  <legend className="sr-only">Curriculum phase navigation</legend>
                  <span className="mec-level-up-phases-label">Phase</span>
                  <div className="mec-level-up-phase-list">
                    {PHASES.map((p) => {
                      const isCurrent = p.number === phase.number;
                      return (
                        <button
                          key={p.number}
                          type="button"
                          onClick={() => scrollToPhase(p.number - 1)}
                          aria-current={isCurrent ? 'step' : undefined}
                          aria-label={`Jump to Phase ${p.number}`}
                          className={`mec-level-up-phase-btn ${isCurrent ? 'is-active' : ''}`}
                        >
                          {p.number}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <button
                  type="button"
                  onClick={() =>
                    scrollToPhase(index < PHASES.length - 1 ? index + 1 : 0)
                  }
                  aria-label={
                    index < PHASES.length - 1
                      ? `Advance to Phase ${index + 2}`
                      : 'Return to Phase 1'
                  }
                  className="mec-level-up-circle-btn"
                >
                  <ArrowDownLeft data-icon-size="small" aria-hidden="true" />
                </button>
              </div>

              <div className="mec-level-up-card-body">
                <div className="mec-level-up-left">
                  <div className="mec-level-up-intro-row">
                    <span className="mec-level-up-ghost-num" aria-hidden="true">
                      {phase.number}
                    </span>
                    <div className="mec-level-up-intro-copy">
                      <h3 className="mec-level-up-phase-title">{phase.title}</h3>
                      <p className="mec-level-up-phase-desc">{phase.description}</p>
                    </div>
                  </div>

                  <ul className="mec-level-up-logos" aria-label={`Phase ${phase.number} technology stack`}>
                    {phase.logos.map((logo) => {
                      const LogoIcon = logo.Icon;
                      return (
                        <li key={`${phase.number}-${logo.name}`} className="mec-level-up-logo-tile">
                          {LogoIcon ? (
                            <LogoIcon
                              className="mec-level-up-logo-svg"
                              style={{ color: logo.color }}
                              aria-hidden="true"
                            />
                          ) : (
                            <span
                              className="mec-level-up-logo-mark"
                              style={{ color: logo.color }}
                              aria-hidden="true"
                            >
                              {logo.monogram}
                            </span>
                          )}
                          <span className="mec-level-up-logo-name">{logo.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mec-level-up-right">
                  <ul className="mec-level-up-outcomes">
                    {phase.outcomes.map((item) => (
                      <li key={item}>
                        <span className="mec-level-up-bullet" aria-hidden="true">
                          <ArrowRight data-icon-size="small" />
                        </span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ul>

                  <ul className="mec-level-up-tags" aria-label={`Phase ${phase.number} skills`}>
                    {phase.tags.map((tag) => (
                      <li key={tag}>
                        <span>{tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
