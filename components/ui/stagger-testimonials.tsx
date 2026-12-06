'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './stagger-testimonials.css';

type Slide = { title: string; desc: string; label: string; image?: string };

export function StaggerTestimonials({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [entering, setEntering] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const count = slides.length;

  useEffect(() => {
    const element = stage.current;
    if (!element) return;

    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      setEntering(true);
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(element);
    return () => observer.disconnect();
  }, [count]);

  if (!count) return null;

  const activeIndex = ((active % count) + count) % count;
  const move = (steps: number) => {
    if (!steps || count < 2) return;
    setEntering(false);
    setActive(index => index + steps);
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
    <div className="stagger-plates" style={{
      '--plate-art': `url("${sitePath('/images/campus-review-plate.png')}")`,
    } as CSSProperties} onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }}>
      <div ref={stage} className="stagger-plates-stage" data-entering={entering || undefined}>
        {plates.map(({ slide, position, offset }) => {
          return (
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
                {slide.image && <img className="stagger-plate-portrait" src={slide.image} alt="" loading="lazy" draggable={false} />}
                <span className="stagger-plate-label">{slide.label}</span>
                <strong>{slide.desc}</strong>
                <span className="stagger-plate-name">{slide.title}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="stagger-plates-controls">
        <button type="button" aria-label="Previous plate" onClick={() => move(-1)} disabled={count < 2}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <div aria-live="polite" aria-atomic="true">
          {activeIndex + 1} / {count}<span className="sr-only">. {center.title}. {center.label}. {center.desc}</span>
        </div>
        <button type="button" aria-label="Next plate" onClick={() => move(1)} disabled={count < 2}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
