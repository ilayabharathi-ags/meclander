'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import { cn } from '@/lib/utils';
import './integrations-5.css';

type OrbitRingKey = 'outer' | 'mid' | 'inner';
type OrbitBadgeSide = 'left' | 'right' | 'center';

type OrbitBadge = {
  label: string;
  eyebrow: string;
  tagline: string;
  description: string;
  topics: [string, string, string];
  image: string;
  imageClassName?: string;
  ring: OrbitRingKey;
  angleDeg: number;
};

const RING_RADIUS_PCT: Record<OrbitRingKey, number> = {
  outer: 50,
  mid: 37,
  inner: 24,
};

const RING_ROTATION_CLASSES: Record<OrbitRingKey, { rotor: string; upright: string }> = {
  outer: {
    rotor: 'campus-orbit-rotor--outer',
    upright: 'campus-orbit-upright--outer',
  },
  mid: {
    rotor: 'campus-orbit-rotor--mid',
    upright: 'campus-orbit-upright--mid',
  },
  inner: {
    rotor: 'campus-orbit-rotor--inner',
    upright: 'campus-orbit-upright--inner',
  },
};

const ORBIT_BADGES: OrbitBadge[] = [
  // Outer big circle (6 evenly spaced every 60deg, revolves clockwise)
  {
    label: 'Open Source',
    eyebrow: 'Student Club · Outer Orbit',
    tagline: 'Build in the open.',
    description:
      'Share ideas, ship campus tools and contribute alongside fellow software builders every week.',
    topics: ['Collaborate', 'Contribute', 'Create'],
    image: 'https://www.madrascollege.ac.in/bucket/boot-camp.jpeg',
    imageClassName: 'object-[center_68%]',
    ring: 'outer',
    angleDeg: -25,
  },
  {
    label: 'Campus Festivals',
    eyebrow: 'Celebrations · Outer Orbit',
    tagline: 'Traditions, made together.',
    description:
      'From Pongal mornings to annual fests, campus celebrations bring every year and department out.',
    topics: ['Pongal', 'Stage Nights', 'Culture'],
    image: 'https://www.madrascollege.ac.in/bucket/pongal.jpeg',
    imageClassName: 'object-[center_62%]',
    ring: 'outer',
    angleDeg: 35,
  },
  {
    label: 'Entrepreneurship',
    eyebrow: 'Student Club · Outer Orbit',
    tagline: 'Start with “what if?”',
    description:
      'Find co-founders, test product hypotheses and turn weekend prototypes into working ventures.',
    topics: ['Ideas', 'Mentorship', 'Ventures'],
    image: 'https://www.madrascollege.ac.in/bucket/our-student.jpeg',
    imageClassName: 'object-[center_68%]',
    ring: 'outer',
    angleDeg: 95,
  },
  {
    label: 'CampusOne Launches',
    eyebrow: 'Product & Tech · Outer Orbit',
    tagline: 'Built for everyday campus life.',
    description:
      'Student-led product demos, campus app launches and real software shipped by MEC batches.',
    topics: ['Mobile Apps', 'Demos', 'Shipping'],
    image: 'https://www.madrascollege.ac.in/bucket/arun.avif',
    imageClassName: 'object-[center_78%]',
    ring: 'outer',
    angleDeg: 155,
  },
  {
    label: 'Academic Studios',
    eyebrow: 'Campus Spaces · Outer Orbit',
    tagline: 'Spaces built for focus.',
    description:
      'Modern classrooms, study zones and collaborative architectural bays framed across campus.',
    topics: ['Learn', 'Focus', 'Studios'],
    image: sitePath('/images/mec-campus-building.jpg'),
    ring: 'outer',
    angleDeg: 215,
  },
  {
    label: 'AI & Maker Labs',
    eyebrow: 'Campus Spaces · Outer Orbit',
    tagline: 'Hands-on building every week.',
    description:
      'Dedicated engineering studios, rapid prototyping benches and quiet project bays across campus.',
    topics: ['AI Labs', 'Prototypes', 'Sprints'],
    image: sitePath('/hero-poster.webp'),
    ring: 'outer',
    angleDeg: 275,
  },

  // Middle circle (4 evenly spaced every 90deg, revolves counter-clockwise)
  {
    label: 'Competitive Coding',
    eyebrow: 'Student Club · Middle Orbit',
    tagline: 'Enjoy a good challenge.',
    description:
      'Practice algorithms, debug tricky edge cases and prepare in squads for national hackathons.',
    topics: ['Logic', 'Algorithms', 'Hackathons'],
    image: 'https://www.madrascollege.ac.in/bucket/chess.jpeg',
    imageClassName: 'object-[center_68%]',
    ring: 'mid',
    angleDeg: -45,
  },
  {
    label: 'Campus Cafe',
    eyebrow: 'Dining & Hangouts · Middle Orbit',
    tagline: 'Eat. Chat. Repeat.',
    description:
      'Freshly cooked campus meals with no added colours, ajinomoto or artificial flavours.',
    topics: ['Fresh Meals', 'Coffee Breaks', 'Community'],
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=800&q=85',
    ring: 'mid',
    angleDeg: 45,
  },
  {
    label: 'Everyday Life',
    eyebrow: 'Student Stories · Middle Orbit',
    tagline: 'The spaces between classes.',
    description:
      'Catching up after lectures, peer conversations and the friendships formed on campus walks.',
    topics: ['Friends', 'Conversations', 'Campus'],
    image: 'https://www.madrascollege.ac.in/bucket/student-life-one.png',
    ring: 'mid',
    angleDeg: 135,
  },
  {
    label: 'Sports & Recreation',
    eyebrow: 'Student Club · Middle Orbit',
    tagline: 'Find your team.',
    description:
      'Evening football matches, athletics and friendly rivalries that get everyone away from screens.',
    topics: ['Football', 'Teamwork', 'Tournaments'],
    image: 'https://www.madrascollege.ac.in/bucket/football.jpeg',
    ring: 'mid',
    angleDeg: 225,
  },

  // Inner circle (4 evenly spaced every 90deg, revolves clockwise)
  {
    label: 'Cultural & Music',
    eyebrow: 'Student Club · Inner Orbit',
    tagline: 'Bring your own energy.',
    description:
      'Live sets by Mad Rascals, music jams, dance and spotlight nights celebrating creative talent.',
    topics: ['Music', 'Dance', 'Mad Rascals'],
    image: 'https://www.madrascollege.ac.in/bucket/madrascals.jpeg',
    ring: 'inner',
    angleDeg: -42,
  },
  {
    label: 'Esports & Arena',
    eyebrow: 'Student Club · Inner Orbit',
    tagline: 'Better with a squad.',
    description:
      'Tactical tournaments, weekend gaming brackets and loud campus rivalries built on teamwork.',
    topics: ['Gaming', 'Strategy', 'Squads'],
    image: 'https://www.madrascollege.ac.in/bucket/roadies.jpeg',
    ring: 'inner',
    angleDeg: 48,
  },
  {
    label: 'Residential Life',
    eyebrow: 'Hostel & Dining · Inner Orbit',
    tagline: 'Settle in and feel at home.',
    description:
      'Air-conditioned residential spaces, multi-cuisine dining and 24/7 campus support.',
    topics: ['Hostel', 'Wellbeing', 'Community'],
    image: 'https://www.madrascollege.ac.in/bucket/campus-thumbnail.avif',
    ring: 'inner',
    angleDeg: 138,
  },
  {
    label: 'Student Moments',
    eyebrow: 'Community · Inner Orbit',
    tagline: 'Slice of life at MEC.',
    description:
      'Unscripted campus snapshots, late-afternoon brainstorms and shared milestones across batches.',
    topics: ['Stories', 'Memories', 'Batches'],
    image: 'https://www.madrascollege.ac.in/bucket/slice-of-life.png',
    ring: 'inner',
    angleDeg: 228,
  },
];

const CARD_POSITION_CLASSES: Record<OrbitBadgeSide, string> = {
  left: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-[45%] md:translate-x-0 lg:left-[49%] 2xl:left-[50%]',
  right: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:left-auto md:right-[45%] md:translate-x-0 lg:right-[49%] 2xl:right-[50%]',
  center: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:top-[70%] xl:top-[76%] 2xl:top-[72%]',
};

function getPolarPositionStyle(ring: OrbitRingKey, angleDeg: number) {
  const radius = RING_RADIUS_PCT[ring];
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${(50 + radius * Math.sin(rad)).toFixed(2)}%`,
    top: `${(50 - radius * Math.cos(rad)).toFixed(2)}%`,
  };
}

function computeCardSide(el: HTMLElement): OrbitBadgeSide {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const dx = cx - window.innerWidth / 2;
  if (Math.abs(dx) < 120 && r.bottom < window.innerHeight * 0.42) {
    return 'center';
  }
  return dx <= 0 ? 'left' : 'right';
}

type ActiveState = {
  index: number;
  side: OrbitBadgeSide;
};

/**
 * Full-screen pure-black revolving three-ring concentric photo orbit with expanding waves and large crest.
 */
export default function IntegrationsSection() {
  const [hovered, setHovered] = useState<ActiveState | null>(null);
  const [tapped, setTapped] = useState<ActiveState | null>(null);

  const active = hovered ?? tapped;
  const activeClub = active !== null ? ORBIT_BADGES[active.index] : null;
  const activeSide = active?.side ?? 'left';

  useEffect(() => {
    if (tapped === null) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest('.campus-orbit-badge button, .campus-orbit-close')) {
        setTapped(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setTapped(null);
        setHovered(null);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [tapped]);

  const rings: OrbitRingKey[] = ['outer', 'mid', 'inner'];

  return (
    <section
      className="campus-orbit-section relative w-full overflow-hidden bg-black text-[var(--mec-text)]"
      aria-labelledby="campus-orbit-heading"
    >
      <div className="relative z-10 mx-auto flex w-full max-w-[100rem] flex-1 flex-col justify-between gap-6">
        <div className="relative flex flex-1 items-center justify-center py-2">
          <div
            className={cn(
              'campus-orbit-stage group relative mx-auto',
              active !== null && 'is-paused',
            )}
          >
            {/* Upper semicircle horizon clip with top/side headroom so revolving photos fade cleanly at baseline */}
            <div className="campus-orbit-horizon pointer-events-none absolute -inset-x-20 -top-20 bottom-0 overflow-hidden px-20 pt-20 [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)]">
              <div className="relative size-full">
                {/* Outer big circle (100% diameter, r = 0.50W) */}
                <div className="pointer-events-none absolute inset-x-0 top-0 aspect-square rounded-full border border-white/15 bg-linear-to-b from-white/[0.04] to-transparent to-25%" />
                <div className="campus-orbit-ring-outer pointer-events-none absolute inset-x-0 top-0 aspect-square rounded-full border-t-2 border-t-[var(--mec-accent)]/60 border-b border-b-white/25 bg-linear-to-b from-[var(--mec-accent)]/[0.06] to-transparent to-22%" />
                <div className="campus-orbit-ring-dashed pointer-events-none absolute inset-x-3 top-3 aspect-square rounded-full border border-dashed border-white/[0.08]" />

                {/* Middle circle (74% diameter, r = 0.37W) */}
                <div className="pointer-events-none absolute left-[13%] right-[13%] top-[26%] aspect-square rounded-full border border-white/12 bg-linear-to-b from-white/[0.04] to-transparent to-30%" />
                <div className="campus-orbit-ring-ccw pointer-events-none absolute left-[13%] right-[13%] top-[26%] aspect-square rounded-full border-t-2 border-t-white/45 border-b border-b-white/20 bg-linear-to-b from-white/[0.07] to-transparent to-25%" />

                {/* Inner circle (48% diameter, r = 0.24W) */}
                <div className="pointer-events-none absolute left-[26%] right-[26%] top-[52%] aspect-square rounded-full border border-white/12 bg-linear-to-b from-white/[0.04] to-transparent to-30%" />
                <div className="campus-orbit-ring-cw pointer-events-none absolute left-[26%] right-[26%] top-[52%] aspect-square rounded-full border-t-2 border-t-[var(--mec-accent)]/70 border-b border-b-[var(--mec-accent)]/30 bg-linear-to-b from-[var(--mec-accent)]/[0.08] to-transparent to-25%" />

                {/* Expanding concentric sonar waves radiating outward from the MEC crest */}
                <span className="campus-orbit-wave" aria-hidden="true" />
                <span className="campus-orbit-wave campus-orbit-wave--2" aria-hidden="true" />
                <span className="campus-orbit-wave campus-orbit-wave--3" aria-hidden="true" />

                {/* Synchronized 360-degree revolving orbital rotors */}
                {rings.map((ringKey) => {
                  const rotClasses = RING_ROTATION_CLASSES[ringKey];
                  const hasActiveOnRing = activeClub?.ring === ringKey;

                  return (
                    <div
                      key={ringKey}
                      className={cn(
                        'campus-orbit-rotor',
                        rotClasses.rotor,
                        hasActiveOnRing ? 'z-40' : 'z-30',
                      )}
                    >
                      {ORBIT_BADGES.map((club, index) => {
                        if (club.ring !== ringKey) return null;
                        const isActive = active?.index === index;
                        const hasAnyActive = active !== null;

                        return (
                          <div
                            key={club.label}
                            style={getPolarPositionStyle(ringKey, club.angleDeg)}
                            className={cn(
                              'campus-orbit-badge',
                              isActive ? 'z-40 md:z-50' : 'z-30',
                            )}
                          >
                            <div className={cn('campus-orbit-upright', rotClasses.upright)}>
                              <button
                                type="button"
                                aria-label={club.label}
                                  aria-expanded={isActive}
                                  onMouseEnter={(event) => {
                                    setHovered({
                                      index,
                                      side: computeCardSide(event.currentTarget),
                                    });
                                  }}
                                  onMouseLeave={() => {
                                    setHovered(null);
                                    setTapped(null);
                                  }}
                                  onFocus={(event) => {
                                    setHovered({
                                      index,
                                      side: computeCardSide(event.currentTarget),
                                    });
                                  }}
                                  onBlur={() => setHovered(null)}
                                  onClick={(event) => {
                                    const side = computeCardSide(event.currentTarget);
                                    setTapped((prev) =>
                                      prev?.index === index ? null : { index, side },
                                    );
                                  }}
                                  className={cn(
                                    'group/badge pointer-events-auto relative flex size-[var(--orbit-badge-size)] cursor-pointer overflow-hidden rounded-full border-2 bg-[#0a0a0a] shadow-xl shadow-black/75 transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--mec-accent)]',
                                    isActive
                                      ? 'scale-[1.24] border-[var(--mec-accent)] shadow-[0_0_2rem_rgba(198,255,53,0.38)]'
                                      : hasAnyActive
                                        ? 'scale-90 border-white/10 opacity-25'
                                        : 'border-white/25 hover:border-[var(--mec-accent)]',
                                  )}
                                >
                                  <Image
                                    src={club.image}
                                    alt={club.label}
                                    fill
                                    unoptimized
                                    loading="eager"
                                    sizes="(min-width: 1280px) 104px, (min-width: 1024px) 92px, (min-width: 640px) 72px, 40px"
                                    className={cn(
                                      'object-cover transition-transform duration-500 ease-out',
                                      club.imageClassName,
                                      isActive ? 'scale-110' : 'group-hover/badge:scale-110',
                                    )}
                                  />
                                <span
                                  className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/25"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Enlarged centered MEC college shield crest & emitting ripples */}
            <div
              className={cn(
                'campus-orbit-center z-20 rounded-full border border-white/20 bg-[#090909] p-2 shadow-2xl transition-opacity duration-300 sm:p-2.5',
                active !== null && 'opacity-30',
              )}
            >
              <span className="campus-orbit-pulse" aria-hidden="true" />
              <span className="campus-orbit-pulse campus-orbit-pulse--delayed" aria-hidden="true" />
              <span className="campus-orbit-pulse campus-orbit-pulse--third" aria-hidden="true" />
              <motion.div
                title="Madras Engineering College"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="flex size-20 rounded-full border border-white/30 bg-black shadow-2xl sm:size-28 lg:size-[8.5rem] xl:size-[9.5rem] 2xl:size-[10.25rem]"
              >
                <div className="m-auto flex size-11 items-center justify-center sm:size-16 lg:size-20 xl:size-[5.5rem] 2xl:size-24">
                  <Image
                    src={sitePath('/mec-shield.png')}
                    alt="Madras Engineering College crest"
                    width={96}
                    height={96}
                    unoptimized
                    className="size-10 object-contain brightness-0 invert sm:size-14 lg:size-[4.75rem] xl:size-[5.25rem] 2xl:size-[5.75rem]"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeClub && (
              <motion.article
                key={activeClub.label}
                aria-label={`${activeClub.label} details`}
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 6 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  'campus-orbit-spotlight pointer-events-none absolute z-50 w-[min(94vw,26.25rem)] rounded-2xl border border-white/15 bg-[#0a0a09]/95 p-4 shadow-[0_1.75rem_5.625rem_rgba(0,0,0,0.92)] backdrop-blur-xl sm:w-[27.5rem] sm:p-5 md:z-40 md:w-[24.875rem] lg:w-[41.25rem] lg:rounded-3xl lg:p-6 2xl:w-[47.5rem] 2xl:p-7',
                  CARD_POSITION_CLASSES[activeSide],
                )}
              >
                <button
                  type="button"
                  aria-label="Close community details"
                  onClick={() => {
                    setTapped(null);
                    setHovered(null);
                  }}
                  className="campus-orbit-close pointer-events-auto absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white/75 transition-colors hover:border-white/35 hover:text-white md:hidden"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
                <div className="grid grid-cols-[8rem_1fr] items-center gap-4 sm:grid-cols-[10.25rem_1fr] sm:gap-5 md:grid-cols-[9.5rem_1fr] lg:grid-cols-[16.5rem_1fr] lg:gap-7 2xl:grid-cols-[19.25rem_1fr]">
                  <div className="campus-orbit-card-media relative aspect-square w-full overflow-hidden rounded-xl border border-white/15 bg-black lg:rounded-2xl">
                    <motion.div
                      key={`zoom-${activeClub.label}`}
                      initial={{ scale: 1 }}
                      animate={{ scale: 1.08 }}
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      className="relative size-full"
                    >
                      <Image
                        src={activeClub.image}
                        alt={activeClub.label}
                        fill
                        unoptimized
                        sizes="(min-width: 1536px) 308px, (min-width: 1024px) 264px, (min-width: 640px) 164px, 128px"
                        className={cn('object-cover', activeClub.imageClassName)}
                      />
                    </motion.div>
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5 sm:gap-2">
                    <span className="pr-7 font-mono text-[0.625rem] font-medium tracking-[0.14em] text-[var(--mec-accent)] uppercase md:pr-0 lg:text-[0.6875rem]">
                      {activeClub.eyebrow}
                    </span>
                    <h3 className="m-0 text-lg font-semibold leading-tight tracking-tight text-white sm:text-xl lg:text-3xl xl:text-[2.125rem]">
                      {activeClub.label}
                    </h3>
                    <p className="m-0 text-xs font-medium text-white/85 sm:text-sm lg:text-base xl:text-lg">
                      {activeClub.tagline}
                    </p>
                    <p className="m-0 text-xs leading-relaxed text-[var(--mec-secondary-text)] sm:text-[0.8125rem] lg:text-[0.9375rem]">
                      {activeClub.description}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5 lg:mt-2 lg:gap-2">
                      {activeClub.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[0.625rem] font-medium text-white/75 lg:px-3.5 lg:py-1 lg:text-xs"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative z-20 flex w-full flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12"
        >
          <div className="max-w-2xl">
            <p className="home-section-label mb-3 text-[var(--mec-accent)]">Campus Communities</p>
            <h2 id="campus-orbit-heading" className="campus-orbit-heading text-balance">
              Find your circle <span className="text-[var(--mec-accent)]">beyond class.</span>
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-5 text-left">
            <p className="m-0 text-[var(--mec-secondary-text)]">
              From six student communities — coding, startups, music, sports and esports — to AI labs, festivals and campus spaces every week at MEC.
            </p>
            <Link href="#campus-culturals" className="mec-hero-apply no-underline">
              Explore campus events
              <ArrowRight data-icon-size="small" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
