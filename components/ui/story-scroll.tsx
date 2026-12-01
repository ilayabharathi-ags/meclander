'use client';

import { Children, useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

export interface FlowSectionProps { className?: string; style?: CSSProperties; children: ReactNode; 'aria-label'?: string; }
export function FlowSection({ className, style, children, 'aria-label': label }: FlowSectionProps) {
  return <section data-flow-section aria-label={label} className={cn('mec-flow-section',className)}><div data-flow-inner className="flow-art-container" style={style}>{children}</div></section>;
}
export interface FlowArtProps { children: ReactNode; className?: string; 'aria-label'?: string; }
export default function FlowArt({ children, className, 'aria-label': label = 'MEC story' }: FlowArtProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      const sections = Array.from(containerRef.current?.querySelectorAll<HTMLElement>('[data-flow-section]') ?? []);
      sections.forEach((section,index) => {
        gsap.set(section,{zIndex:index+1});
        const inner=section.querySelector<HTMLElement>('[data-flow-inner]');
        if (!inner) return;
        if(index>0) gsap.fromTo(inner,{rotation:30,transformOrigin:'bottom left'},{rotation:0,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'top 25%',scrub:true,invalidateOnRefresh:true}});
        if(index<sections.length-1) ScrollTrigger.create({trigger:section,start:'bottom bottom',end:'bottom top',pin:true,pinSpacing:false,invalidateOnRefresh:true});
      });
      ScrollTrigger.refresh();
    },containerRef);
    return () => media.revert();
  },[count]);
  return <div ref={containerRef} aria-label={label} className={cn('mec-flow-art',className)}>{children}</div>;
}
