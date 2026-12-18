'use client';
import { sitePath } from '@/lib/site-path';

import { HeroCarousel, type HeroCarouselItem } from '@/components/ui/hero-carousel';
import './campus-hero-carousel.css';

const CAMPUS_LOOKS: HeroCarouselItem[] = [
  {
    id: 'pongal',
    title: 'Pongal\nMornings',
    image: sitePath('/images/campus-media/pongal.webp'),
    accent: '#e07a14',
  },
  {
    id: 'madrascals',
    title: 'The Mad\nRascals',
    image: sitePath('/images/campus-media/madrascals.webp'),
    accent: '#e11d74',
  },
  {
    id: 'football',
    title: 'Staff vs\nStudents',
    image: sitePath('/images/campus-media/football.webp'),
    accent: '#15803d',
  },
  {
    id: 'student-life',
    title: 'Student\nLife',
    image: sitePath('/images/campus-media/student-life-one.webp'),
    accent: '#4f7a0b',
  },
  {
    id: 'genz-campus',
    title: 'Gen-Z\nCampus',
    image: sitePath('/images/campus-media/campus-thumbnail.webp'),
    accent: '#0284c7',
  },
  {
    id: 'rookies',
    title: 'Rookies &\nRhythm',
    image: sitePath('/images/campus-media/roadies.webp'),
    accent: '#7c3aed',
  },
  {
    id: 'campus-launches',
    title: 'Campus\nLaunches',
    image: sitePath('/images/campus-media/arun.webp'),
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
