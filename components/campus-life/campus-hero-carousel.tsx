'use client';

import { HeroCarousel, type HeroCarouselItem } from '@/components/ui/hero-carousel';
import './campus-hero-carousel.css';

const CAMPUS_LOOKS: HeroCarouselItem[] = [
  {
    id: 'pongal',
    title: 'Pongal\nMornings',
    image: 'https://www.madrascollege.ac.in/bucket/pongal.jpeg',
    accent: '#e07a14',
  },
  {
    id: 'madrascals',
    title: 'The Mad\nRascals',
    image: 'https://www.madrascollege.ac.in/bucket/madrascals.jpeg',
    accent: '#e11d74',
  },
  {
    id: 'football',
    title: 'Staff vs\nStudents',
    image: 'https://www.madrascollege.ac.in/bucket/football.jpeg',
    accent: '#15803d',
  },
  {
    id: 'student-life',
    title: 'Student\nLife',
    image: 'https://www.madrascollege.ac.in/bucket/student-life-one.png',
    accent: '#4f7a0b',
  },
  {
    id: 'genz-campus',
    title: 'Gen-Z\nCampus',
    image: 'https://www.madrascollege.ac.in/bucket/campus-thumbnail.avif',
    accent: '#0284c7',
  },
  {
    id: 'rookies',
    title: 'Rookies &\nRhythm',
    image: 'https://www.madrascollege.ac.in/bucket/roadies.jpeg',
    accent: '#7c3aed',
  },
  {
    id: 'campus-launches',
    title: 'Campus\nLaunches',
    image: 'https://www.madrascollege.ac.in/bucket/arun.avif',
    accent: '#4f46e5',
  },
];

/**
 * Large-card full-bleed filmstrip showcase of MEC campus photos without distracting small labels.
 */
export function CampusHeroCarousel() {
  return (
    <HeroCarousel
      items={CAMPUS_LOOKS}
      defaultIndex={3}
      autoplay
      autoplayDelay={4500}
      captureVerticalWheel={false}
      cardHeightRatio={0.48}
      stripTop={0.36}
      showRail={false}
      showArrows
      className="campus-hero-carousel-stage"
    />
  );
}

export default CampusHeroCarousel;
