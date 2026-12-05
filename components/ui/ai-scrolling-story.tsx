'use client';

import { sitePath } from '@/lib/site-path';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import './ai-scrolling-story.css';

const slides = [
  { title: 'Generate Code', highlight: 'with AI', description: 'Describe your logic in plain English and explore how AI can help turn your ideas into code, from Python scripts to complex algorithms.', image: '44/441e2d9225210c3ab297292e0444ebaf0288a42eb6dc129f0ad48b70b50be2f8.jpg' },
  { title: 'Debug and Refactor', highlight: 'Smarter', description: 'Identify errors, explore improvements and refactor for better readability and performance. Test the results and understand every change.', image: '9a/9a96035039ab0c8aa0a586a10dabb05f009974c6cb760d6624ae0651cd131d45.jpg' },
  { title: 'Learn New', highlight: 'Languages', description: 'Translate code snippets between languages. Explore unfamiliar syntax and programming approaches by working with code you already understand.', image: 'bf/bf00620645cc90dc0c82ad213c1a340a9d76e93210ab6712049f093e323a8bc7.jpg' },
  { title: 'Automate Your', highlight: 'Workflow', description: 'From drafting documentation to generating unit tests, use AI to support repetitive tasks so you can focus on building and improving your work.', image: '03/03c7b1fa6166ecc3cfa69547197b6f0d6408819c8a99e9e1df1d0d593555fe61.jpg' },
];

export default function AiScrollingStory() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 550px)').matches) return;
      const section = root.current;
      if (!section) return;
      const distance = section.offsetHeight - window.innerHeight;
      if (distance <= 0) return;
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / distance));
      setActive(Math.min(slides.length - 1, Math.floor(progress * slides.length)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const navigate = (index: number) => {
    const section = root.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    setActive(index);
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-height: 550px)').matches) return;
    if (distance > 0) window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top + distance * (index + 0.1) / slides.length,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };

  return <section ref={root} className="mec-ai-story" aria-label="Build with AI">
    <div className="mec-ai-story-panel">
      <div className="mec-ai-story-copy">
        <nav className="mec-ai-story-nav" aria-label="AI features">
          {slides.map((slide, index) => <button key={slide.title} onClick={() => navigate(index)} aria-label={`${index + 1}. ${slide.title} ${slide.highlight}`} aria-current={index === active ? 'step' : undefined} />)}
        </nav>
        <p className="mec-ai-story-label">Build with AI · 0{active + 1} / 04</p>
        <div className="mec-ai-story-slides">
          {slides.map((slide, index) => <div key={slide.title} className="mec-ai-story-slide" aria-hidden={index !== active} data-active={index === active}>
            <h2>{slide.title}<br /><span className="home-heading-highlight">{slide.highlight}</span></h2>
            <p>{slide.description}</p>
          </div>)}
        </div>
        <a className="mec-ai-story-cta" href={sitePath("/contact-us?interest=Admissions")}>Talk to admissions <ArrowRight data-icon-size="default" aria-hidden="true" /></a>
      </div>
      <div className="mec-ai-story-visual">
        <div className="mec-ai-story-images">
          <div className="mec-ai-story-film" style={{ transform: `translateY(-${active * 100}%)` }}>
            {slides.map((slide, index) => <img key={slide.image} src={`https://cdn.21st.dev/assets/mirror/${slide.image}`} alt={index === active ? `${slide.title} ${slide.highlight}` : ''} aria-hidden={index !== active} loading="lazy" />)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
