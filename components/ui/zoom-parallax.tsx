'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export interface ZoomParallaxImage {
  src: string;
  alt?: string;
  objectPosition?: string;
}

export interface ZoomParallaxProps {
  /** Array of images displayed in the edge-to-edge parallax mosaic (up to 13 slots). */
  images: ZoomParallaxImage[];
}

const slotConfigs = [
  { top: '0vh', left: '0vw', width: '24vw', height: '26vh', tier: 0 },
  { top: '-31vh', left: '4vw', width: '32vw', height: '30vh', tier: 1 },
  { top: '1vh', left: '-24.5vw', width: '21vw', height: '36vh', tier: 2 },
  { top: '0vh', left: '24vw', width: '21vw', height: '28vh', tier: 1 },
  { top: '31vh', left: '2vw', width: '24vw', height: '30vh', tier: 2 },
  { top: '34vh', left: '-23.5vw', width: '24vw', height: '24vh', tier: 3 },
  { top: '31.5vh', left: '25vw', width: '19vw', height: '29vh', tier: 4 },
  { top: '-33vh', left: '-31vw', width: '32vw', height: '26vh', tier: 3 },
  { top: '-33vh', left: '35vw', width: '26vw', height: '28vh', tier: 4 },
  { top: '4vh', left: '-43vw', width: '14vw', height: '42vh', tier: 3 },
  { top: '3vh', left: '43vw', width: '14vw', height: '38vh', tier: 4 },
  { top: '37vh', left: '-43.5vw', width: '13vw', height: '19vh', tier: 4 },
  { top: '35vh', left: '43vw', width: '14vw', height: '23vh', tier: 3 },
] as const;

export function ZoomParallax({ images }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 24,
    mass: 0.45,
    restDelta: 0.0005,
  });

  const scaleCenter = useTransform(smoothProgress, [0, 1], [1, 4.25]);
  const scaleMidA = useTransform(smoothProgress, [0, 1], [1, 4.7]);
  const scaleMidB = useTransform(smoothProgress, [0, 1], [1, 5.2]);
  const scaleOuterA = useTransform(smoothProgress, [0, 1], [1, 5.7]);
  const scaleOuterB = useTransform(smoothProgress, [0, 1], [1, 6.2]);

  const outerOpacity = useTransform(smoothProgress, [0.42, 0.88], [1, 0]);
  const centerRadius = useTransform(smoothProgress, [0.72, 1], [14, 0]);

  const tierScales = [scaleCenter, scaleMidA, scaleMidB, scaleOuterA, scaleOuterB];

  return (
    <div
      ref={container}
      className={reducedMotion ? 'relative h-screen' : 'relative h-[240svh]'}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-black">
        {slotConfigs.map((slot, index) => {
          const item = images[index % images.length];
          const isCenter = index === 0;
          const scale = tierScales[slot.tier];

          return (
            <motion.div
              key={index}
              style={
                reducedMotion
                  ? { zIndex: isCenter ? 2 : 1 }
                  : {
                      scale,
                      opacity: isCenter ? 1 : outerOpacity,
                      zIndex: isCenter ? 2 : 1,
                      willChange: 'transform, opacity',
                      backfaceVisibility: 'hidden',
                    }
              }
              className="pointer-events-none absolute top-0 flex h-full w-full items-center justify-center"
            >
              <motion.div
                style={{
                  top: slot.top,
                  left: slot.left,
                  width: slot.width,
                  height: slot.height,
                  borderRadius: isCenter && !reducedMotion ? centerRadius : 14,
                }}
                className="relative overflow-hidden border border-white/15 bg-[#0d100a]"
              >
                <Image
                  src={item.src}
                  alt={item.alt || `MEC immersion view ${index + 1}`}
                  fill
                  sizes={isCenter ? '(max-width: 767px) 80vw, 100vw' : '(max-width: 767px) 45vw, 35vw'}
                  className="object-cover"
                  style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                  loading="eager"
                  decoding="async"
                  priority={isCenter}
                  unoptimized
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
