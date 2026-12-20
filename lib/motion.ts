/* -------------------------------------------------------------------------- */
/* Centralized Motion Tokens — "Swiss-Mechanical, Zero AI Feel"               */
/* One shared choreography language across every page and component.          */
/* -------------------------------------------------------------------------- */

export const MOTION_EASE = {
  /** Primary editorial settle: swift start, calm precision stop, zero overshoot. */
  editorial: [0.22, 1, 0.36, 1] as const,
  editorialCss: 'cubic-bezier(0.22, 1, 0.36, 1)',

  /** Tactile micro-interactions: buttons, arrows, underlines, hovers. */
  micro: [0.25, 1, 0.5, 1] as const,
  microCss: 'cubic-bezier(0.25, 1, 0.5, 1)',

  /** Reveal curtain: images, video frames, hairline wipes. */
  curtain: [0.76, 0, 0.24, 1] as const,
  curtainCss: 'cubic-bezier(0.76, 0, 0.24, 1)',
} as const;

export const MOTION_DURATION = {
  /** Hover, focus, arrow nudge, press feedback. */
  micro: 0.26,
  /** Standard section reveals, text swaps, tab switches. */
  standard: 0.58,
  /** Hero & large media clip-path settles. */
  media: 0.92,
  /** KPI roll-up duration (ease-out quint). */
  countUp: 1.1,
} as const;

export const MOTION_STAGGER = {
  tight: 0.055,
  normal: 0.07,
} as const;

export const MOTION_VIEWPORT = {
  threshold: 0.16,
  rootMargin: '0px 0px -8% 0px',
} as const;

/** Shared ease-out quint curve for numeric counters and rAF scroll sync. */
export function easeOutQuint(t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - clamped, 5);
}

/** Check reduced-motion preference safely in browser contexts. */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
