'use client';

import { useEffect, useRef, type ReactNode } from 'react';
type AnimationTimeline = ReturnType<typeof import('gsap').gsap.timeline>;

export default function EngineeringExperienceMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;
    const initialize = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('gsap'), import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add({
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1024px)',
        tablet: '(min-width: 600px) and (max-width: 1023px)',
      }, (context) => {
        if (!context.conditions?.motion) return;

        const heading = root.querySelector('h2')!;
        const subtitle = root.querySelector('[data-experience-subtitle]');
        const stripe = root.querySelector('.mec-engineering-experience__stripe');
        const years = [...root.querySelectorAll('.mec-engineering-experience__year')];
        const hiddenBlock = 'inset(100% 0% 0% 0%)';
        const shownBlock = 'inset(0% 0% 0% 0%)';
        const number = heading.querySelector('.mec-engineering-experience__number')!;
        const finalNumber = number.firstElementChild;
        const numberCounter = number.lastElementChild!;
        const [months, ...words] = heading.querySelectorAll('[data-heading-word]');
        const columns = context.conditions.desktop ? 4 : context.conditions.tablet ? 2 : 1;
        const headlineValue = { months: 0 };

        numberCounter.textContent = '0';
        gsap.set(finalNumber, { opacity: 0 });
        gsap.set(numberCounter, { opacity: 1 });
        gsap.set(root.querySelectorAll('.mec-engineering-experience__step'), { clipPath: hiddenBlock });
        gsap.set(root.querySelectorAll('[data-duration]'), { opacity: 0 });
        gsap.set(stripe, { clipPath: 'inset(0% 100% 0% 0%)' });

        const headingTimeline = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: root,
            start: 'top 96%',
            end: 'top 42%',
            scrub: 0.6,
          },
        });

        headingTimeline
          .to(headlineValue, {
            months: 18,
            snap: { months: 1 },
            ease: 'power1.inOut',
            duration: 0.85 + (columns - 1) * 0.15,
            onUpdate: () => { numberCounter.textContent = String(headlineValue.months); },
          }, 0)
          .to(numberCounter, { filter: 'blur(1.25px)', duration: 0.18 }, 0.06)
          .to(numberCounter, { filter: 'blur(0px)', duration: 0.34 }, 0.3)
          .from(months, { clipPath: hiddenBlock, yPercent: 12, duration: 0.52 }, 0.08)
          .from(words, { clipPath: hiddenBlock, yPercent: 12, duration: 0.32, stagger: 0.07 }, 0.21)
          .from(subtitle, { opacity: 0, duration: 0.26 }, 0.49);

        const addSteps = (timeline: AnimationTimeline, row: Element[], index: number, offset = 0) => {
          if (index === 0) {
            timeline.to(stripe, { clipPath: shownBlock, duration: 0.95 }, offset);
          }

          row.forEach((year, column) => {
            const start = offset + column * 0.15;
            const step = year.querySelector('.mec-engineering-experience__step');
            const title = year.querySelector('h3');
            const label = year.querySelector('.mec-engineering-experience__year-label');
            const description = year.querySelector('.mec-engineering-experience__description');
            const placement = year.querySelector('.mec-engineering-experience__placement');
            const duration = year.querySelector<HTMLElement>('[data-duration]')!;
            const counter = duration.querySelector<HTMLElement>('[aria-hidden="true"]')!;
            const value = { months: 0 };
            const suffix = duration.dataset.durationPlus === 'true' ? ' months\u2009+' : ' months';
            counter.textContent = `0${suffix}`;
            gsap.set(duration, { '--duration-opacity': 0, '--counter-opacity': 1 });

            timeline
              .to(step, { clipPath: shownBlock, duration: 0.72, ease: 'power2.inOut' }, start)
              .to(duration, { opacity: 1, duration: 0.24 }, start + 0.18)
              .from(label, { opacity: 0, duration: 0.2 }, start + 0.18)
              .from(title, { clipPath: hiddenBlock, y: 8, duration: 0.35 }, start + 0.24)
              .from(description, { opacity: 0, duration: 0.24 }, start + 0.36)
              .fromTo(placement, { '--divider-scale': 0 }, { '--divider-scale': 1, duration: 0.32 }, start + 0.4)
              .to(value, {
                months: Number(duration.dataset.duration),
                duration: 0.48,
                snap: { months: 1 },
                onUpdate: () => { counter.textContent = `${value.months}${suffix}`; },
              }, start + 0.18)
              .set(duration, { '--duration-opacity': 1, '--counter-opacity': 0 }, start + 0.66);
          });
        };

        if (columns > 1) addSteps(headingTimeline, years.slice(0, columns), 0, 0.37);
        for (let index = columns === 1 ? 0 : columns; index < years.length; index += columns) {
          const row = years.slice(index, index + columns);
          ScrollTrigger.create({
            trigger: row[0],
            start: 'top 90%',
            once: true,
            onEnter: () => context.add(() => {
              addSteps(gsap.timeline({ defaults: { ease: 'power2.out' } }), row, index);
            }),
          });
        }

      }, root);

      dispose = () => media.revert();
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void initialize().catch(() => {});
    }, { rootMargin: '600px 0px' });
    observer.observe(root);
    return () => {
      cancelled = true;
      observer.disconnect();
      dispose?.();
    };
  }, []);

  return (
    <section ref={section} className="mec-engineering-experience mec-wide-layout" aria-labelledby="mec-experience-heading">
      <div className="mec-engineering-experience__stripe" aria-hidden="true" />
      {children}
    </section>
  );
}
