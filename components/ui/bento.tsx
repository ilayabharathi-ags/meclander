import type { ReactNode } from 'react';
import Image from 'next/image';
import './bento.css';

export function BentoGrid({ children }: { children: ReactNode }) {
  return <div className="bento-grid">{children}</div>;
}

export function BentoCard({ image, wide = false, children }: { image: string; wide?: boolean; children: ReactNode }) {
  return (
    <article className="bento-card" data-wide={wide || undefined}>
      <div className="bento-card__media">
        <Image
          src={image}
          alt=""
          fill
          sizes={wide ? '(min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
        />
      </div>
      {children}
    </article>
  );
}
