'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { media } from './content';
import './campus-media-showcase.css';

const mosaic = [
  ['pongal', 'student-life', 'bootcamp'],
  ['football', 'community', 'madrascals'],
  ['students', 'roadies', 'slice'],
];
const mediaById = new Map(media.map(item => [item.id, item]));
export function CampusMediaShowcase() {
  const intro = useRef<HTMLElement>(null);

  useEffect(() => {
    const introSection = intro.current;
    if (!introSection) return;

    gsap.registerPlugin(ScrollTrigger);
    const responsive = gsap.matchMedia();
    responsive.add({
      motion: '(prefers-reduced-motion: no-preference)',
      pin: '(min-width: 900px) and (min-height: 700px)',
    }, ({ conditions }) => {
      if (!conditions?.motion) return;
      const pin = conditions.pin;
      const mosaicGrid = introSection.querySelector('.cl-showcase-mosaic-grid');
      const columns = introSection.querySelectorAll('.cl-showcase-mosaic-column');
      const hero = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: introSection,
          start: pin ? 'top top' : 'top 65%',
          end: pin ? () => '+=' + Math.round(innerHeight * .7) : 'bottom top',
          pin,
          scrub: .65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      hero.fromTo(mosaicGrid, { rotationX: 18, rotationY: -24, rotationZ: -12, z: -150 },
        { rotationX: 3, rotationY: -3, rotationZ: -5, z: 0, duration: 1 }, 0)
        .fromTo(columns, { yPercent: index => index === 1 ? -14 : 7 },
          { yPercent: index => index === 1 ? 8 : -16, duration: 1 }, 0);
    });

    return () => responsive.revert();
  }, []);

  return (
    <section ref={intro} className="cl-showcase-intro" aria-labelledby="cl-showcase-title">
      <div className="cl-showcase-wrap">
        <div className="cl-showcase-copy">
          <h2 id="cl-showcase-title">Campus life.<br /><em>In motion.</em></h2>
          <p>Get a closer look at the people, places and moments that make MEC.</p>
          <a className="cl-showcase-cta" href="#campus-culturals">
            Explore campus events <ArrowRight size={20} aria-hidden="true" />
          </a>
        </div>
        <div className="cl-showcase-mosaic" aria-hidden="true">
          <div className="cl-showcase-mosaic-grid">
            {mosaic.map(column => (
              <div className="cl-showcase-mosaic-column" key={column[0]}>
                {column.map(id => mediaById.get(id)).map(item => item && (
                  <Image key={item.id} src={item.image} alt="" width={280} height={330} unoptimized />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
