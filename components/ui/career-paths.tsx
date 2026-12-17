'use client';
import { playSiteVideo } from '@/components/ui/site-video-player';
import { VideoPlayGlyph } from '@/components/ui/video-play-button';
import { VideoFullscreenControl } from '@/components/ui/video-fullscreen-control';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { campusVideos } from '@/lib/campus-videos';
import './career-paths.css';

const paths = [
  {
    id: 'startup',
    label: 'The start-up path',
    title: ['Technology', 'Entrepreneurship'],
    description: 'Don’t just code - turn bold ideas into products & rise like a true technopreneur.',
    image: 'technology.png',
  },
  {
    id: 'leadership',
    label: 'The leadership path',
    title: ['Product', 'Owner/Manager'],
    description: 'Align product vision with tech & business goals to build products users love.',
    image: 'product.png',
  },
  {
    id: 'software',
    label: 'The code-centric path',
    title: ['Software', 'Engineering'],
    description: 'Transform requirements into robust code that powers scalable, real-world software.',
    image: 'software.png',
  },
  {
    id: 'study',
    label: 'The study abroad path',
    title: ['MS/MBA', 'Higher Studies'],
    description: 'Study at top international universities & step into the elite league of future leaders.',
    image: 'study-abroads.png',
  },
];

const chapterFootage = [campusVideos[7], campusVideos[0], campusVideos[2], campusVideos[1]];

function CareerFilm({ selected, choosePath, detailId, panel = false }: { selected: number; choosePath: (index: number) => void; detailId: string; panel?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const path = paths[selected];
  const footage = chapterFootage[selected];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (filmRef.current) observer.observe(filmRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => { setFailed(false); }, [selected]);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && !paused) {
      void video.play().catch(() => setPlaying(false));
    } else video.pause();
  }, [visible, paused, selected]);

  return (
    <div ref={filmRef} data-mec-video-surface="true" className={`mec-career-film${panel ? ' mec-career-film--panel' : ''}`}>
      <video key={footage.id} ref={videoRef} className="mec-career-film-video"
        src={visible ? footage.video : undefined} poster={footage.poster}
        muted loop playsInline preload="none" aria-hidden="true"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <div className="mec-career-film-shade" />
      <div className="mec-career-film-topline">
        <span>Explore your future</span>
        <span>0{selected + 1} <span className="mec-career-film-total">/ 04</span></span>
      </div>
      <article id={detailId} className="mec-career-film-copy" aria-live="polite" aria-atomic="true">
        <p>{path.label}</p>
        <h3>{path.title[0]}<br />{path.title[1]}</h3>
        <div>{path.description}</div>
      </article>
      <div className="mec-career-film-controls">
        {failed && <span>Video unavailable · Select another path</span>}
        <button type="button" aria-label={playing ? 'Pause career video' : 'Play career video'}
          disabled={failed} onClick={() => {
            if (playing) { setPaused(true); videoRef.current?.pause(); }
            else { setPaused(false); if (videoRef.current) playSiteVideo(videoRef.current); }
          }}>{!playing && <VideoPlayGlyph />}</button>
      </div>
      {!panel && <div className="mec-career-film-chapters" role="group" aria-label="Choose a video chapter">
        {paths.map((chapter, index) => (
          <button type="button" key={chapter.id} aria-pressed={selected === index} aria-controls={detailId} onClick={() => choosePath(index)}>
            <span className="mec-career-film-track" />
            <span className="mec-career-film-chapter-number">0{index + 1}</span>
            <span>{chapter.title.join(' ')}</span>
          </button>
        ))}
      </div>}
      <VideoFullscreenControl containerRef={filmRef} videoRef={videoRef} playing={playing} label={path.title.join(' ')} />
    </div>
  );
}

export default function CareerPaths({ id = 'career-paths', video = false }: { id?: string; video?: boolean }) {
  const headingId = `${id}-heading`;
  const detailId = `${id}-detail`;
  const [selected, setSelected] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      if (!section || !viewport) return;
      const travel = section.offsetHeight - viewport.offsetHeight;
      const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / Math.max(1, travel)));
      setSelected(Math.min(paths.length - 1, Math.floor(progress * paths.length)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    if (sectionRef.current) observer.observe(sectionRef.current);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const choosePath = (index: number) => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    if (!section || !viewport) return;
    const travel = section.offsetHeight - viewport.offsetHeight;
    // Land inside each path's scroll interval, away from rounding boundaries.
    const progress = (index + 0.15) / paths.length;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top + travel * progress,
      behavior: 'instant',
    });
    setSelected(index);
  };
  return (
    <section ref={sectionRef} id={id} className="mec-career-paths" aria-labelledby={headingId}>
      <div ref={viewportRef} className="mec-career-viewport">
      <header className="mec-career-heading">
        <p className="mec-career-eyebrow">The Career Path</p>
        <h2 id={headingId}>Education, built differently.</h2>
        <p className="mec-career-introduction">See how an AI-native education turns every semester into practical experience.</p>
      </header>
      {video ? <CareerFilm selected={selected} choosePath={choosePath} detailId={detailId} /> : <div className="mec-career-explorer">
        <div className="mec-career-choices" role="group" aria-label="Choose a career path">
        {paths.map((path, index) => (
          <button key={path.id} type="button" className="mec-career-choice"
            aria-pressed={selected === index} aria-controls={detailId}
            onClick={() => choosePath(index)}>
            <span className="mec-career-choice-number" aria-hidden="true">0{index + 1}</span>
            <span>{path.title.join(' ')}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        ))}
        </div>
        <CareerFilm selected={selected} choosePath={choosePath} detailId={detailId} panel />
      </div>}
      </div>
    </section>
  );
}
