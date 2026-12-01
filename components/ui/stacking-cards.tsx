// Adapted from Khoa Phan — https://www.pldkhoa.dev
"use client";

import { createContext, useContext, useRef, type CSSProperties, type HTMLAttributes, type PropsWithChildren } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue, type UseScrollOptions } from 'motion/react';
import { cn } from '@/lib/utils';

interface StackingCardsProps extends PropsWithChildren, HTMLAttributes<HTMLDivElement> {
  scrollOptions?: UseScrollOptions;
  scaleMultiplier?: number;
  totalCards: number;
}
interface StackingCardItemProps extends HTMLAttributes<HTMLDivElement>, PropsWithChildren {
  index: number;
  topPosition?: string;
}
const StackingCardsContext = createContext<{ progress: MotionValue<number>; scaleMultiplier?: number; totalCards: number } | null>(null);
export const useStackingCardsContext = () => {
  const context = useContext(StackingCardsContext);
  if (!context) throw new Error('StackingCardItem must be used within StackingCards');
  return context;
};
export default function StackingCards({ children, className, scrollOptions, scaleMultiplier, totalCards, ...props }: StackingCardsProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ offset: ['start start', 'end end'], ...scrollOptions, target: targetRef });
  return <StackingCardsContext.Provider value={{ progress: scrollYProgress, scaleMultiplier, totalCards }}><div className={cn(className)} ref={targetRef} {...props}>{children}</div></StackingCardsContext.Provider>;
}
export function StackingCardItem({ index, topPosition, className, children, ...props }: StackingCardItemProps) {
  const { progress, scaleMultiplier, totalCards } = useStackingCardsContext();
  const reducedMotion = useReducedMotion();
  const scaleTo = Math.max(.8, 1 - (totalCards - index - 1) * (scaleMultiplier ?? .03));
  const scale = useTransform(progress, [index / Math.max(1,totalCards), 1], [1, scaleTo]);
  return <div className={cn('stacking-card-item', className)} style={{ top: topPosition ?? '88px', paddingTop: index * 12, paddingBottom: (totalCards - index - 1) * 12, zIndex: index + 1, '--stack-index': index, '--stack-remaining': totalCards - index - 1, '--stack-mobile-scale': scaleTo } as CSSProperties} {...props}><motion.div className="stacking-card-surface" style={{ scale: reducedMotion ? 1 : scale }}>{children}</motion.div></div>;
}
