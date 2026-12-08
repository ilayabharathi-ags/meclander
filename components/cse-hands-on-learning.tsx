'use client';

import { useEffect, useRef, type PointerEvent } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import './cse-hands-on-learning.css';

export default function CseHandsOnLearning({
  description = 'Experience hands-on engineering with modern AI tools, active build labs, and direct industry mentorship from day one.',
  actionHref = '/contact-us?interest=Admissions',
}: {
  description?: string;
  actionHref?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === 'undefined') return;

    card.setAttribute('data-anim-ready', '');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        card.setAttribute('data-revealed', '');
        observer.disconnect();
      },
      { threshold: 0.18 },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene || e.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    scene.style.setProperty('--scene-ry', `${(px * 10).toFixed(2)}deg`);
    scene.style.setProperty('--scene-rx', `${(-py * 7).toFixed(2)}deg`);
    scene.style.setProperty('--parallax-x', `${(px * 18).toFixed(1)}px`);
    scene.style.setProperty('--parallax-y', `${(py * 12).toFixed(1)}px`);
  };

  const handlePointerLeave = () => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.style.setProperty('--scene-ry', '0deg');
    scene.style.setProperty('--scene-rx', '0deg');
    scene.style.setProperty('--parallax-x', '0px');
    scene.style.setProperty('--parallax-y', '0px');
  };

  return (
    <section className="cse-hands-on" aria-labelledby="cse-hands-on-title">
      <div className="cse-hands-on__inner">
        <div ref={cardRef} className="cse-cta-banner">
          <div
            className="cse-cta-banner__surface"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="cse-cta-banner__copy">
              <h2 id="cse-hands-on-title">
                Ready to Shape Your
                <br />
                Engineering Future?
              </h2>
              <p>{description}</p>
              <a className="cse-cta-banner__button" href={sitePath(actionHref)}>
                <span>Apply or Talk to Us</span>
                <ArrowRight aria-hidden="true" />
              </a>
            </div>

            <div className="cse-cta-banner__visual" aria-hidden="true">
              <div ref={sceneRef} className="cse-cta-3d-scene">
                <div className="cse-cta-aura" />
                <div className="cse-cta-portrait">
                  <Image
                    src={sitePath('/smiling-indian-woman.png')}
                    alt=""
                    fill
                    sizes="(max-width: 959px) 260px, 380px"
                    style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
