'use client';

import React, { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { sitePath } from '@/lib/site-path';
import './stagger-testimonials.css';

const SQRT_5000 = Math.sqrt(5000);

export type Slide = {
  title: string;
  desc: string;
  label: string;
  image?: string;
};

export type StaggerTestimonialItem = {
  tempId: number;
  testimonial: string;
  by: string;
  imgSrc: string;
};

const defaultTestimonials: StaggerTestimonialItem[] = [
  {
    tempId: 0,
    testimonial: 'We brainstorm, prototype, and pitch like actual founders from semester one.',
    by: 'Pon Mareeswaran, B.E. CSE',
    imgSrc: sitePath('/images/learning-journey/year-3.jpg'),
  },
  {
    tempId: 1,
    testimonial: 'My hostel gang feels like family. Living on campus gave us space to ship side projects together.',
    by: 'Priya, B.Tech AI & Data Science',
    imgSrc: sitePath('/images/learning-journey/year-1.jpg'),
  },
  {
    tempId: 2,
    testimonial: 'Pure fun, zero dull moments—between studio sprints, Pongal celebrations, and tech clubs.',
    by: 'Maheshwari, B.E. CSE',
    imgSrc: sitePath('/images/learning-journey/year-2.jpg'),
  },
  {
    tempId: 3,
    testimonial: 'Weekly code reviews and mentor clinics turned our rough ideas into deployable systems.',
    by: 'Kavya, B.E. CSE (AI & ML)',
    imgSrc: sitePath('/images/learning-journey/year-4.jpg'),
  },
  {
    tempId: 4,
    testimonial: 'Building Linux pipelines and distributed APIs in Year 02 prepared me directly for internships.',
    by: 'Rohan, B.Tech Information Technology',
    imgSrc: sitePath('/images/learning-journey/year-3.jpg'),
  },
  {
    tempId: 5,
    testimonial: 'The entrepreneurship lab helped our team take a weekend hack into a working product.',
    by: 'Divya, B.E. CSBS',
    imgSrc: sitePath('/images/learning-journey/year-1.jpg'),
  },
  {
    tempId: 6,
    testimonial: 'Every semester ends with working software we can demo live rather than memorised theory.',
    by: 'Arjun, B.E. CSE (Cyber Security)',
    imgSrc: sitePath('/images/learning-journey/year-2.jpg'),
  },
  {
    tempId: 7,
    testimonial: 'Faculty mentors push us to read architecture trade-offs and debug real production issues.',
    by: 'Meera, B.E. CSE',
    imgSrc: sitePath('/images/learning-journey/year-4.jpg'),
  },
];

type TestimonialCardProps = {
  position: number;
  testimonial: StaggerTestimonialItem;
  handleMove: (steps: number) => void;
  cardSize: number;
};

function TestimonialCard({
  position,
  testimonial,
  handleMove,
  cardSize,
}: TestimonialCardProps) {
  const isCenter = position === 0;
  const authorName = testimonial.by.split(',')[0] ?? testimonial.by;
  const depth = isCenter ? 40 : Math.max(1, 35 - Math.abs(position));

  return (
    <button
      type="button"
      onClick={() => handleMove(position)}
      aria-label={
        isCenter
          ? `Active testimonial by ${testimonial.by}`
          : `Show testimonial by ${testimonial.by}`
      }
      aria-current={isCenter ? 'true' : undefined}
      className={cn(
        'absolute left-1/2 top-1/2 flex cursor-pointer flex-col items-start justify-start border-2 p-7 sm:p-8 text-left transition-all duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9FF00]',
        isCenter
          ? 'bg-[#D9FF00] text-[#0B0C10] border-[#D9FF00]'
          : 'bg-[#12151E] text-[#F5F5F2] border-[#323846] hover:border-[#D9FF00]/70',
      )}
      style={{
        zIndex: depth,
        width: cardSize,
        height: cardSize,
        clipPath:
          'polygon(0 0, calc(100% - 48px) 0%, 100% 48px, 100% 100%, 0 100%)',
        transform: `
          translate(-50%, -50%)
          translateX(${(cardSize / 1.32) * position}px)
          translateY(${isCenter ? -56 : position % 2 ? 18 : -18}px)
          rotate(${isCenter ? 0 : position % 2 ? 2.5 : -2.5}deg)
        `,
        boxShadow: isCenter
          ? '0 0.625rem 0 0.25rem rgba(255, 255, 255, 0.16), 0 1.75rem 3.75rem rgba(0, 0, 0, 0.72)'
          : '0 1.125rem 2.25rem rgba(0, 0, 0, 0.55)',
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute block origin-top-right rotate-45',
          isCenter ? 'bg-[#D9FF00]' : 'bg-[#323846]',
        )}
        style={{
          right: -2,
          top: 46,
          width: SQRT_5000,
          height: 2,
        }}
      />
      <Image
        unoptimized
        loading="eager"
        src={testimonial.imgSrc}
        alt={authorName}
        width={48}
        height={56}
        className="mb-5 h-14 w-12 shrink-0 bg-[#1B1F2A] object-cover object-top"
        style={{
          boxShadow: isCenter ? '0.1875rem 0.1875rem 0 #0B0C10' : '0.1875rem 0.1875rem 0 #000000',
        }}
      />
      <p
        className={cn(
          'text-lg sm:text-xl font-semibold leading-snug',
          isCenter ? 'text-[#0B0C10]' : 'text-[#F5F5F2]',
        )}
      >
        “{testimonial.testimonial}”
      </p>
      <span
        className={cn(
          'absolute bottom-7 sm:bottom-8 left-7 sm:left-8 right-7 sm:right-8 text-xs sm:text-sm italic',
          isCenter ? 'text-[#0B0C10]/80' : 'text-[#9BA1AD]',
        )}
      >
        — {testimonial.by}
      </span>
    </button>
  );
}

export function StaggerTestimonialsDeck({
  items,
  className,
}: {
  items?: StaggerTestimonialItem[];
  className?: string;
}) {
  const source = items && items.length > 0 ? items : defaultTestimonials;
  const [cardSize, setCardSize] = useState(365);
  const [testimonialsList, setTestimonialsList] = useState<StaggerTestimonialItem[]>(() => source);
  const uidRef = useRef(source.length + 10);

  const handleMove = (steps: number) => {
    if (!steps || testimonialsList.length < 2) return;
    const newList = [...testimonialsList];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: uidRef.current++ });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: uidRef.current++ });
      }
    }
    setTestimonialsList(newList);
  };

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia('(min-width: 640px)');
      setCardSize(matches ? 365 : 290);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <div
      className={cn('relative w-full overflow-hidden bg-black', className)}
      style={{ height: cardSize < 340 ? 520 : 600 }}
    >
      {testimonialsList.map((testimonial, index) => {
        const position =
          testimonialsList.length % 2
            ? index - (testimonialsList.length - 1) / 2
            : index - testimonialsList.length / 2;
        return (
          <TestimonialCard
            key={testimonial.tempId}
            testimonial={testimonial}
            handleMove={handleMove}
            position={position}
            cardSize={cardSize}
          />
        );
      })}
      <div className="absolute bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-2">
        <button
          type="button"
          onClick={() => handleMove(-1)}
          className={cn(
            'flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center text-2xl transition-colors cursor-pointer',
            'bg-[#0B0C10] text-white border-2 border-white/25 hover:bg-[#D9FF00] hover:text-[#0B0C10] hover:border-[#D9FF00]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-black',
          )}
          aria-label="Previous testimonial"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => handleMove(1)}
          className={cn(
            'flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center text-2xl transition-colors cursor-pointer',
            'bg-[#0B0C10] text-white border-2 border-white/25 hover:bg-[#D9FF00] hover:text-[#0B0C10] hover:border-[#D9FF00]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-black',
          )}
          aria-label="Next testimonial"
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/**
 * Dual-mode StaggerTestimonials export: renders Campus Life plate reviews when passed `slides`,
 * or the rotated card deck when rendered directly with `items` or default data.
 */
export function StaggerTestimonials({
  slides,
  items,
  className,
}: {
  slides?: Slide[];
  items?: StaggerTestimonialItem[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  const [entering, setEntering] = useState(false);
  const platesRoot = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const count = slides?.length ?? 0;

  useEffect(() => {
    const root = platesRoot.current;
    if (!root || !count) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const delta = event.key === 'ArrowLeft' ? -1 : 1;
      setEntering(false);
      setActive((index) => index + delta);
    };
    root.addEventListener('keydown', onKeyDown);
    return () => root.removeEventListener('keydown', onKeyDown);
  }, [count]);

  useEffect(() => {
    const element = stage.current;
    if (!element || !count) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setEntering(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [count]);

  if (!slides) {
    return <StaggerTestimonialsDeck items={items} className={className} />;
  }

  if (!count) return null;

  const activeIndex = ((active % count) + count) % count;
  const move = (steps: number) => {
    if (!steps || count < 2) return;
    setEntering(false);
    setActive((index) => index + steps);
  };
  const center = slides[activeIndex];
  const radius = count > 2 ? 4 : count - 1;
  const plates = Array.from({ length: radius * 2 + 1 }, (_, index) => {
    const offset = index - radius;
    const position = active + offset;
    const slide = slides[((position % count) + count) % count];
    return { slide, position, offset };
  });

  return (
    <div
      ref={platesRoot}
      className="stagger-plates"
      style={{
        '--plate-art': `url("${sitePath('/images/campus-review-plate.png')}")`,
      } as CSSProperties}
    >
      <div ref={stage} className="stagger-plates-stage" data-entering={entering || undefined}>
        {plates.map(({ slide, position, offset }) => (
          <button
            key={position}
            type="button"
            className="stagger-plate"
            data-position={Math.abs(offset)}
            tabIndex={Math.abs(offset) > 1 ? -1 : undefined}
            style={{ '--offset': offset, '--distance': Math.abs(offset) } as CSSProperties}
            aria-label={`${slide.title}. ${slide.label}. ${slide.desc}`}
            aria-current={offset === 0 ? 'true' : undefined}
            onClick={() => move(offset)}
          >
            <span className="stagger-plate-content" aria-hidden="true">
              {slide.image ? (
                <Image
                  className="stagger-plate-portrait"
                  src={slide.image}
                  alt=""
                  width={64}
                  height={64}
                  unoptimized
                  draggable={false}
                />
              ) : null}
              <span className="stagger-plate-label">{slide.label}</span>
              <strong>{slide.desc}</strong>
              <span className="stagger-plate-name">{slide.title}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="stagger-plates-controls">
        <button type="button" aria-label="Previous plate" onClick={() => move(-1)} disabled={count < 2}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <div aria-live="polite" aria-atomic="true">
          {activeIndex + 1} / {count}
          <span className="sr-only">
            . {center.title}. {center.label}. {center.desc}
          </span>
        </div>
        <button type="button" aria-label="Next plate" onClick={() => move(1)} disabled={count < 2}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
