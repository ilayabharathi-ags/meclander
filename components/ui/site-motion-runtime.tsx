'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MOTION_VIEWPORT, prefersReducedMotion } from '@/lib/motion';

interface RevealTarget {
  selector: string;
  style?: 'settle' | 'mask' | 'clip';
  staggerMs?: number;
}

/* Alternating editorial rhythm across homepage sections so adjacent bands never feel identical. */
const REVEAL_TARGETS: RevealTarget[] = [
  // BlocksSection (admissions transition banner)
  { selector: '.admissions-cta .home-section-label', style: 'settle' },
  { selector: '.admissions-cta h2', style: 'mask' },
  { selector: '.admissions-cta-content', style: 'settle' },

  // ProgramStack (#curriculum table)
  { selector: '#curriculum .home-section-label', style: 'settle' },
  { selector: '#curriculum h2', style: 'mask' },
  { selector: '#curriculum .home-section-description', style: 'settle' },
  { selector: '#curriculum .program-table tbody tr', style: 'settle', staggerMs: 55 },

  // AiFirstSection
  { selector: '.ai-home-redesign header > *', style: 'mask', staggerMs: 65 },
  { selector: '.ai-home-feature-row article', style: 'settle', staggerMs: 65 },

  // MecImpactCards
  { selector: '.mec-impact-header > *', style: 'settle', staggerMs: 60 },

  // LabToProduction (#internships) + TidelineCta
  { selector: '#internships .mec-lb-kicker, #internships h2', style: 'mask', staggerMs: 60 },
  { selector: '#internships .mec-lb-intro > p, #internships .mec-lb-placement-link', style: 'settle', staggerMs: 55 },
  { selector: '.mec-home-page .tideline-cta header, .mec-home-page .tideline-cta [data-tideline-content]', style: 'settle', staggerMs: 65 },

  // AcceleratedByTamilpreneur
  { selector: '#tamilpreneur-ecosystem .tamilpreneur-header > *', style: 'mask', staggerMs: 60 },
  { selector: '#tamilpreneur-ecosystem .tamilpreneur-cell', style: 'settle', staggerMs: 18 },

  // RealOutcomesEditorial (3 vertical video cards)
  { selector: '#career-paths .roe-reel-card', style: 'clip', staggerMs: 65 },

  // StatsBento (Life at MEC)
  { selector: '.stats-bento-campus header > *, .stats-bento-campus > div > div:first-child > *', style: 'mask', staggerMs: 60 },
  { selector: '.stats-bento-campus article[data-mec-video-surface]', style: 'clip', staggerMs: 60 },

  // Testimonials & FAQ
  { selector: '#student-testimonials > header > *', style: 'settle', staggerMs: 60 },
  { selector: '#faq header > *', style: 'mask', staggerMs: 60 },
  { selector: '#faq .home-faq-list > *', style: 'settle', staggerMs: 45 },

  // Footer
  { selector: '.mec-meadow-footer .mrf-hero > *', style: 'settle', staggerMs: 65 },
];

export default function SiteMotionRuntime() {
  const pathname = usePathname();

  // 1. Off-screen <video> auto-pause hygiene across every route
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observed = new WeakSet<HTMLVideoElement>();
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          // Ignore videos inside modals, dialogs, or full-screen players
          if (video.closest('[role="dialog"], .mec-site-video-player')) return;
          if (!entry.isIntersecting && !video.paused) {
            video.pause();
          }
        });
      },
      { threshold: 0.15 },
    );

    const scanVideos = () => {
      document.querySelectorAll('video').forEach((video) => {
        if (observed.has(video)) return;
        observed.add(video);
        videoObserver.observe(video);
      });
    };

    scanVideos();
    const mutation = new MutationObserver(scanVideos);
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutation.disconnect();
      videoObserver.disconnect();
    };
  }, [pathname]);

  // 2. Progressive, once-only editorial reveals (never leaves SSR/no-JS content hidden)
  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll<HTMLElement>('[data-mec-reveal]').forEach((el) => {
        el.dataset.mecReveal = 'visible';
      });
      return;
    }

    // Group reveal targets under their unclipped trigger ancestor so clip-path
    // animations on targets never shrink their own IntersectionObserver bounding box to 0.
    const triggerMap = new Map<Element, HTMLElement[]>();
    const seen = new Set<HTMLElement>();
    const pendingNodes: HTMLElement[] = [];

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const targets = triggerMap.get(entry.target);
          if (targets) {
            targets.forEach((node) => {
              node.dataset.mecReveal = 'visible';
            });
            triggerMap.delete(entry.target);
          }
          revealObserver.unobserve(entry.target);
        });
      },
      {
        // Use a low threshold so tall multi-card parent containers (>100vh)
        // still trigger reliably on short laptop viewports.
        threshold: 0.01,
        rootMargin: MOTION_VIEWPORT.rootMargin,
      },
    );

    REVEAL_TARGETS.forEach(({ selector, style = 'settle', staggerMs = 0 }) => {
      const nodes = document.querySelectorAll<HTMLElement>(selector);
      nodes.forEach((el, idx) => {
        if (seen.has(el)) return;
        seen.add(el);
        const rect = el.getBoundingClientRect();
        // Leave already-visible elements untouched to avoid flicker on mount/back-scroll
        if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) return;

        el.dataset.mecRevealStyle = style;
        el.dataset.mecReveal = 'pending';
        if (staggerMs > 0) {
          el.style.setProperty('--reveal-delay', `${Math.min(idx * staggerMs, 420)}ms`);
        }

        const trigger = el.parentElement ?? el;
        const list = triggerMap.get(trigger);
        if (list) {
          list.push(el);
        } else {
          triggerMap.set(trigger, [el]);
          revealObserver.observe(trigger);
        }
        pendingNodes.push(el);
      });
    });

    return () => {
      revealObserver.disconnect();
      pendingNodes.forEach((el) => {
        if (el.dataset.mecReveal === 'pending') {
          el.dataset.mecReveal = 'visible';
        }
      });
    };
  }, [pathname]);

  return null;
}
