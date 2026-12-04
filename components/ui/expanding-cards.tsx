"use client";

import * as React from 'react';
import { cn } from '@/lib/utils';
import './expanding-cards.css';

export interface CardItem {
  id: string | number;
  title: string;
  description: string;
  imgSrc: string;
  icon?: React.ReactNode;
  linkHref?: string;
  content?: React.ReactNode;
}

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items: CardItem[];
  defaultActiveIndex?: number;
}

export const ExpandingCards = React.forwardRef<HTMLUListElement, ExpandingCardsProps>(
  ({ items, defaultActiveIndex = 0, className, style, ...props }, ref) => {
    const [active, setActive] = React.useState(defaultActiveIndex);
    const tracks = items.map((_, index) => index === active ? '7fr' : '1fr').join(' ');
    return (
      <ul ref={ref} className={cn('mec-expanding-cards', className)} style={{ '--card-tracks': tracks, ...style } as React.CSSProperties} {...props}>
        {items.map((item, index) => (
          <li key={item.id} data-active={active === index}>
            <button type="button" aria-expanded={active === index} aria-label={item.title}
              onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)}>
              <img src={item.imgSrc} alt="" loading="lazy" />
              <span className="mec-expanding-shade" />
              <span className="mec-expanding-collapsed" aria-hidden="true">{item.title}</span>
              <span className="mec-expanding-copy" aria-hidden={active !== index}>
                {item.icon}
                <strong>{item.title}</strong>
                <span>{item.description}</span>
                {item.content}
              </span>
            </button>
          </li>
        ))}
      </ul>
    );
  }
);
ExpandingCards.displayName = 'ExpandingCards';
