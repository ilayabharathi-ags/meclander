'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './zoom-slider.css';

export interface ZoomSliderItem {
  src: string;
  title: string;
  desc: string;
}

interface ZoomSliderProps {
  sliderData: readonly ZoomSliderItem[];
  scaleOnHover?: boolean;
  textOnHover?: boolean;
  size?: number;
  easeScrollPercentage?: number;
}

export default function ZoomSlider({
  sliderData,
  scaleOnHover = true,
  textOnHover = true,
  size = 1,
  easeScrollPercentage = 100,
}: ZoomSliderProps) {
  const stage = useRef<HTMLDivElement>(null);
  const advance = useRef<(direction: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const element = stage.current;
    if (!element || !sliderData.length) return;

    const cards = Array.from(element.children) as HTMLElement[];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let step = 1;
    let height = 0;
    let current = 0;
    let target = 0;
    let frame = 0;
    let pointer: { id: number; x: number } | null = null;
    const wrap = (value: number, length: number) => ((value % length) + length) % length;

    const draw = () => {
      frame = 0;
      if (!width || !height) return;
      current += (target - current) * (reduced.matches ? 1 : .14);
      if (Math.abs(target - current) < .15) current = target;

      const position = wrap(current, cards.length * step);
      const first = Math.floor(position / step);
      const fraction = (position % step) / step;
      const gap = Math.max(8, Math.min(16, width * .012));
      const ease = width * Math.max(.2, easeScrollPercentage / 100);
      const project = (distance: number) => {
        if (distance <= 0) return 0;
        return distance >= ease ? distance - ease / 2 : distance ** 2 / (2 * ease);
      };

      let featured = first;
      cards.forEach((_, index) => {
        const cardIndex = (first + index) % cards.length;
        const card = cards[cardIndex];
        const distance = (index - fraction) * step;
        const projectedLeft = project(distance);
        const left = projectedLeft + (index - fraction) * gap;
        const cardWidth = project(distance + step) - projectedLeft;
        const progress = cardWidth / step;
        card.style.transform = `translateX(${left}px)`;
        card.style.width = `${cardWidth}px`;
        card.style.height = `${height * (.12 + .88 * progress)}px`;
        card.hidden = left >= width || left + cardWidth <= 0 || cardWidth < 1;
        if (!card.hidden && left + cardWidth / 2 <= width * .72) featured = cardIndex;
      });
      setActive(featured);
      if (current !== target) frame = requestAnimationFrame(draw);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = new ResizeObserver(() => {
      width = element.clientWidth;
      height = element.clientHeight;
      const cardWidth = Math.min(width, 400, width * .78) * Math.max(.5, size);
      const nextStep = cardWidth;
      current = current / step * nextStep;
      target = target / step * nextStep;
      step = nextStep;
      schedule();
    });
    resize.observe(element);

    const move = (delta: number) => {
      target += delta;
      schedule();
    };
    advance.current = direction => move(direction * step);
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return;

      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? step
        : 1;
      const isHorizontal = event.deltaX !== 0 && Math.abs(event.deltaX) >= Math.abs(event.deltaY);
      const delta = isHorizontal ? event.deltaX : event.deltaY;

      if (isHorizontal && event.cancelable) event.preventDefault();
      if (delta) move(delta * unit);
    };
    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = { id: event.pointerId, x: event.clientX };
      element.setPointerCapture(event.pointerId);
    };
    const drag = (event: PointerEvent) => {
      if (pointer?.id !== event.pointerId) return;
      move(pointer.x - event.clientX);
      pointer.x = event.clientX;
    };
    const end = (event: PointerEvent) => {
      if (pointer?.id === event.pointerId) pointer = null;
    };

    element.addEventListener('wheel', wheel, { passive: false });
    element.addEventListener('pointerdown', start);
    element.addEventListener('pointermove', drag);
    element.addEventListener('lostpointercapture', end);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener('wheel', wheel);
      element.removeEventListener('pointerdown', start);
      element.removeEventListener('pointermove', drag);
      element.removeEventListener('lostpointercapture', end);
      advance.current = () => {};
    };
  }, [sliderData, size, easeScrollPercentage]);

  return (
    <div className="zoom-slider" data-scale={scaleOnHover} data-hover-text={textOnHover}
      role="region" aria-label="Canteen food gallery" onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        advance.current(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div ref={stage} className="zoom-slider-stage" aria-hidden="true">
        {sliderData.map(item => (
          <figure className="zoom-slider-card" key={item.src}>
            <img src={item.src} alt="" loading="lazy" decoding="async" draggable={false} />
            <figcaption><strong>{item.title}</strong><span>{item.desc}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className="zoom-slider-controls">
        <p aria-live="polite">{sliderData[active]?.title}</p>
        <button type="button" aria-label="Previous dish" onClick={() => advance.current(-1)}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" aria-label="Next dish" onClick={() => advance.current(1)}><ChevronRight aria-hidden="true" /></button>
      </div>
    </div>
  );
}
