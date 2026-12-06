'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'motion/react';
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi,
} from '@/components/ui/carousel';
import './cse-hands-on-learning.css';

const activities = [
  {
    title: 'Ship a product every semester',
    image: 'ship.avif',
    description: 'Take a project from an idea to a live product. Share it with users and use their feedback to improve what you build.',
  },
  {
    title: 'Live system design sessions',
    image: 'live.avif',
    description: 'Work through the architecture behind search engines, payment gateways, and social feeds. Explore the trade-offs that matter at scale.',
  },
  {
    title: 'Code reviews like a real team',
    image: 'code.avif',
    description: 'Review each other’s code, get feedback from faculty, and revise your work the way engineering teams do.',
  },
  {
    title: 'Data structures and algorithms sprints',
    image: 'dsa.avif',
    description: 'Tackle weekly problems in the style of LeetCode and HackerRank. Practise explaining your approach as you prepare for interviews.',
  },
  {
    title: 'Build with AI tools',
    image: 'ai-tool.avif',
    description: 'Use GitHub Copilot, Cursor, and other AI tools while writing, testing, and refining software.',
  },
  {
    title: 'Pitch what you built',
    image: 'pitch.avif',
    description: 'Present your product to founders and investors. Explain what you built, who it helps, and what you learned from feedback.',
  },
];

const mediaUrl = 'https://www.madrascollege.ac.in/bucket/';

export default function CseHandsOnLearning({
  description = 'Put what you learn to work by building, testing, and sharing real software.',
  items,
}: {
  description?: string;
  items?: { title: string; body: string }[];
}) {
  const slides = items?.map(({ title, body }, index) => ({
    title,
    description: body,
    image: activities[index % activities.length].image,
  })) ?? activities;
  const [api, setApi] = useState<CarouselApi>();
  const [snapCount, setSnapCount] = useState(0);
  const [selected, setSelected] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setSnapCount(api.scrollSnapList().length);
      setSelected(api.selectedScrollSnap());
    };
    sync();
    api.on('select', sync);
    api.on('reInit', sync);
    return () => {
      api.off('select', sync);
      api.off('reInit', sync);
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const viewport = api.rootNode();
    let lastEventTime = -Infinity;
    let direction = 0;
    let distance = 0;
    let moved = false;

    function onWheel(event: WheelEvent) {
      // Vertical gestures and pinch-to-zoom still belong to the browser.
      const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
      if (event.ctrlKey || !delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
      if (event.cancelable) event.preventDefault();

      const nextDirection = Math.sign(delta);
      if (event.timeStamp - lastEventTime > 160 || nextDirection !== direction) {
        direction = nextDirection;
        distance = 0;
        moved = false;
      }
      lastEventTime = event.timeStamp;
      if (moved) return;

      distance += Math.abs(delta);
      if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && distance < 32) return;

      moved = true;
      if (direction > 0) api?.scrollNext(!!reduceMotion);
      else api?.scrollPrev(!!reduceMotion);
    }

    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', onWheel);
  }, [api, reduceMotion]);

  return (
    <section className="cse-hands-on" aria-labelledby="cse-hands-on-title">
      <div className="cse-hands-on__inner">
        <header className="cse-hands-on__intro">
          <p className="cse-hands-on__eyebrow">Hands-on learning</p>
          <h2 id="cse-hands-on-title">You just don’t study. You do it.</h2>
          <p className="cse-hands-on__description">{description}</p>
        </header>

        <Carousel
          className="cse-hands-on__carousel"
          aria-label="Hands-on learning activities"
          opts={{ align: 'start', duration: reduceMotion ? 0 : 25 }}
          setApi={setApi}
        >
          <CarouselContent className="cse-hands-on__track">
            {slides.map(({ title, image, description }) => (
              <CarouselItem key={title} aria-label={title} className="cse-hands-on__slide">
                <article className="cse-hands-on__card">
                  <div className="cse-hands-on__image">
                    <Image src={mediaUrl + image} alt="" fill sizes="(max-width: 599px) 84vw, (max-width: 999px) 46vw, 32vw" draggable={false} unoptimized />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="cse-hands-on__controls">
            <CarouselPrevious className="cse-hands-on__arrow" />
            <div className="cse-hands-on__dots" role="group" aria-label="Choose a carousel position">
              {Array.from({ length: snapCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to position ${index + 1}`}
                  aria-current={index === selected ? 'true' : undefined}
                  onClick={() => api?.scrollTo(index, !!reduceMotion)}
                />
              ))}
            </div>
            <CarouselNext className="cse-hands-on__arrow" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
