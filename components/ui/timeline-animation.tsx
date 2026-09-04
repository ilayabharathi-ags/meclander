"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { createElement, useRef, type ElementType, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

type TimelineContentProps = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  animationNum?: number;
  customVariants?: Variants;
  timelineRef?: RefObject<HTMLElement | null>;
};

export function TimelineContent({ as = "div", children, className, animationNum = 0, customVariants }: TimelineContentProps) {
  const itemRef = useRef<HTMLElement | null>(null);
  const inView = useInView(itemRef, { once: true, margin: "-10%" });
  const MotionComponent = motion.create(as);
  return createElement(MotionComponent, {
    ref: itemRef,
    className: cn(className),
    variants: customVariants,
    custom: animationNum,
    initial: "hidden",
    animate: inView ? "visible" : "hidden",
    children,
  });
}
