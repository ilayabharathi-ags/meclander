'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { sitePath } from '@/lib/site-path';

const founderNames = [
  'Arjun Narayanan',
  'Meera Krishnan',
  'Kavin Rajan',
  'Nila Raman',
  'Surya Anand',
  'Ananya Iyer',
  'Vikram Menon',
  'Yazhini Selvan',
  'Adhavan Kumar',
  'Keerthana Ravi',
  'Sanjay Prakash',
  'Janani Sundar',
  'Naveen Kumar',
  'Diya Nair',
  'Pranav Rao',
  'Kavya Ramesh',
  'Ashwin Venkatesh',
  'Harini Murali',
  'Rohan Srinivas',
  'Ishwarya Sekar',
  'Siddharth Mohan',
];

export default function StudentFounders() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ['start start', 'end end'],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useLayoutEffect(() => {
    const frame = viewport.current;
    const lineup = track.current;
    if (!frame || !lineup) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const measure = () => {
      setDistance(preference.matches ? 0 : Math.max(0, lineup.offsetWidth - frame.clientWidth));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    observer.observe(lineup);
    preference.addEventListener('change', measure);
    measure();

    return () => {
      observer.disconnect();
      preference.removeEventListener('change', measure);
    };
  }, []);

  return (
    <section
      ref={section}
      className="student-founders"
      aria-labelledby="student-founders-heading"
      style={distance ? { minHeight: `calc(100svh + ${Math.ceil(distance / 1.6)}px)` } : undefined}
      data-scroll-linked={distance > 0}
    >
      <div className="student-founders__viewport">
        <header className="student-founders__heading">
          <h2 id="student-founders-heading">Meet Our Student Founders</h2>
          <p>Illustrative portraits and fictional names</p>
        </header>
        <div
          ref={viewport}
          className="student-founders__window"
          tabIndex={distance ? undefined : 0}
          role="group"
          aria-label="Illustrative student portraits"
        >
          <motion.div ref={track} className="student-founders__track" style={distance ? { x } : undefined}>
            {founderNames.map((name, index) => (
              <figure key={name} className="student-founders__card">
                <img
                  className="student-founders__portrait"
                  src={sitePath(`/images/student-founders/portrait-lime-${index + 1}.jpg`)}
                  alt=""
                  decoding="async"
                />
                <figcaption>{name}</figcaption>
              </figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
