"use client";
import { useState, type ReactNode } from 'react';
import './marquee.css';

export function Marquee({ children, className = '', pauseOnHover = false }: { children: ReactNode; className?: string; pauseOnHover?: boolean }) {
  const [paused, setPaused] = useState(false);
  return <div className={`mec-portrait-marquee ${pauseOnHover ? 'pause-on-hover' : ''} ${className}`} data-paused={paused}>
    <div className="mec-portrait-viewport"><div className="mec-portrait-track">{children}</div><div className="mec-portrait-track" aria-hidden="true">{children}</div></div>
    <button type="button" className="mec-portrait-pause" onClick={() => setPaused(!paused)} aria-pressed={paused}>{paused ? 'Play portraits' : 'Pause portraits'}</button>
  </div>;
}
