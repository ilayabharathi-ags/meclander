'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { ReactNode } from 'react';
import './scroll-01.css';

type ScrollItem = {
  title: string;
  description: string;
  media: string;
  details?: ReactNode;
};

export function Scroll01({ items }: { items: readonly ScrollItem[] }) {
  const list = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const rows = Array.from(list.current?.children ?? []);
    const desktop = window.matchMedia('(min-width: 751px)');
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!desktop.matches) return;
      const center = window.innerHeight / 2;
      const index = rows.findIndex(row => row.getBoundingClientRect().bottom > center);
      setActive(index < 0 ? Math.max(0, rows.length - 1) : index);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);

  return (
    <div className="scroll-01">
      <div className="scroll-01-sticky" aria-hidden="true">
        {items.map((item, index) => (
          <Image key={item.title} src={item.media} alt="" fill unoptimized
            sizes="50vw" data-active={index === active} />
        ))}
      </div>
      <div ref={list} className="scroll-01-list">
        {items.map((item, index) => (
          <article key={item.title} className="scroll-01-row">
            <div className="scroll-01-inline">
              <Image src={item.media} alt="" fill unoptimized sizes="90vw" />
            </div>
            <div className="scroll-01-copy">
              <span className="scroll-01-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              {item.details}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
