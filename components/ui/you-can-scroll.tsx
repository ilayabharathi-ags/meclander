'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './you-can-scroll.css';

const words = [
  'design.', 'prototype.', 'solve.', 'build.', 'develop.', 'debug.',
  'learn.', 'cook.', 'ship.', 'prompt.', 'collaborate.', 'create.',
  'inspire.', 'follow.', 'innovate.', 'test.', 'optimize.', 'teach.',
  'visualize.', 'transform.', 'scale.', 'do it.',
];

export default function ScrollAnimation() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const items = Array.from(sectionRef.current?.querySelectorAll<HTMLElement>('.mec-can-scroll-word') ?? []);
      items.forEach((item) => {
        gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'center 65%',
            end: 'center 35%',
            scrub: true,
          },
        })
          .fromTo(item, { opacity: 0.22 }, { opacity: 1, duration: 1, ease: 'none' })
          .to(item, { opacity: 0.22, duration: 1, ease: 'none' });
      });
    }, sectionRef);
    return () => media.revert();
  }, []);

  return (
    <section ref={sectionRef} className="mec-can-scroll" aria-labelledby="mec-can-scroll-title">
      <header className="mec-can-scroll-header">
        <p className="home-section-label">Make it possible</p>
        <h2 id="mec-can-scroll-title">Start with curiosity.<br /><span className="home-heading-highlight">See what you can do.</span></h2>
        <p className="home-section-description">Explore new skills, put ideas into practice and keep moving forward.</p>
      </header>
      <div className="mec-can-scroll-content">
        <p className="mec-can-scroll-prefix">You can</p>
        <ul className="mec-can-scroll-words" aria-label="Skills and possibilities">
          {words.map((word) => <li className="mec-can-scroll-word" key={word}><span>{word}</span></li>)}
        </ul>
      </div>
    </section>
  );
}
