'use client';

import { ZoomParallax, type ZoomParallaxImage } from '@/components/ui/zoom-parallax';
import type { Program } from '@/lib/programs';
import { sitePath } from '@/lib/site-path';
import './program-immersion-zoom.css';

export default function ProgramImmersionZoom({ program }: { program: Program }) {
  const images: ZoomParallaxImage[] = [
    {
      src: sitePath('/images/mec-campus-building.jpg'),
      alt: 'Madras Engineering College main academic building',
    },
    {
      src: sitePath('/images/learning-journey/year-1.jpg'),
      alt: 'First-year student working on a laptop on campus',
      objectPosition: 'center 22%',
    },
    {
      src: sitePath('/images/learning-journey/year-2.jpg'),
      alt: 'Second-year engineering student collaborating in studio sprints',
      objectPosition: 'center 20%',
    },
    {
      src: sitePath('/hero-poster.webp'),
      alt: 'Students collaborating inside MEC campus spaces',
    },
    {
      src: sitePath('/images/learning-journey/year-3.jpg'),
      alt: 'Third-year student exploring specialisation systems',
      objectPosition: 'center 18%',
    },
    {
      src: sitePath('/awards/gold-trophy.jpg'),
      alt: 'MEC academic and innovation excellence trophy',
    },
    {
      src: sitePath('/images/learning-journey/year-4.jpg'),
      alt: 'Graduating student ready for industry and startup launch',
      objectPosition: 'center 20%',
    },
    {
      src: sitePath('/hero-poster.webp'),
      alt: 'Students collaborating inside MEC campus studio space',
      objectPosition: '85% 45%',
    },
    {
      src: sitePath('/images/learning-journey/year-3.jpg'),
      alt: 'Student builder preparing system architecture',
      objectPosition: 'center 20%',
    },
    {
      src: sitePath('/images/learning-journey/year-4.jpg'),
      alt: 'Graduate celebrating completion of engineering journey',
      objectPosition: 'center 20%',
    },
    {
      src: sitePath('/images/learning-journey/year-1.jpg'),
      alt: 'Campus corridor study and collaborative project sprint',
      objectPosition: '68% 24%',
    },
    {
      src: sitePath('/images/mec-campus-building.jpg'),
      alt: 'Madras Engineering College exterior campus quad',
    },
    {
      src: sitePath('/images/learning-journey/year-2.jpg'),
      alt: 'Students engaging in peer code reviews on campus',
      objectPosition: 'center 24%',
    },
  ];

  return (
    <section className="mec-immersion-zoom" aria-labelledby="immersion-zoom-title">
      <div className="mec-immersion-zoom__intro">
        <div className="mec-immersion-zoom__glow" aria-hidden="true" />
        <p className="mec-immersion-zoom__eyebrow type-eyebrow">Immersion in Focus</p>
        <h2 id="immersion-zoom-title">
          Step Inside <em>{program.title}</em>
        </h2>
        <p className="mec-immersion-zoom__lead">
          Scroll through campus studios, collaborative labs, and four years of real engineering
          immersion at Madras Engineering College.
        </p>
      </div>

      <ZoomParallax images={images} />
    </section>
  );
}
