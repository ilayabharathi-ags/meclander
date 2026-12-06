'use client';

import { Quote } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import './cse-testimonials.css';

type Testimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  description: string;
};

export default function CseTestimonials({ entries }: { entries: Testimonial[] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="cse-testimonials" aria-labelledby="cse-testimonials-heading">
      <header className="cse-testimonials__heading">
        <p className="type-eyebrow">Testimonials</p>
        <h2 id="cse-testimonials-heading">What our <span>students say</span></h2>
      </header>

      <Carousel
        aria-label="Student testimonials"
        opts={{
          align: 'start',
          loop: true,
          duration: reduceMotion ? 0 : 25,
          breakpoints: {
            '(min-width: 1000px)': {
              align: (viewSize, slideSize) => (viewSize - 2 * slideSize) / 2,
            },
          },
        }}
      >
        <CarouselContent className="cse-testimonials__track">
          {/* A second set allows the same testimonial to peek in from both sides. */}
          {[false, true].flatMap((copy) => entries.map(({ id, name, role, quote, description }, index) => (
            <CarouselItem
              key={copy ? `${id}-copy` : id}
              aria-label={name}
              aria-hidden={copy || undefined}
              className="cse-testimonials__slide"
              data-color={index % 3}
            >
              <figure className="cse-testimonials__card">
                <Quote aria-hidden="true" />
                <blockquote>“{quote}”</blockquote>
                <p>{description}</p>
                <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
              </figure>
            </CarouselItem>
          )))}
        </CarouselContent>

        <div className="cse-testimonials__controls">
          <CarouselPrevious className="cse-testimonials__arrow" />
          <CarouselNext className="cse-testimonials__arrow" />
        </div>
      </Carousel>
    </section>
  );
}
