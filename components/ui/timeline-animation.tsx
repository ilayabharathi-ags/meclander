"use client";

import type React from "react";
import { type HTMLMotionProps, motion, useInView } from "motion/react";
import type { Variants } from "motion/react";

type TimelineContentProps<T extends keyof HTMLElementTagNameMap> = {
  children?: React.ReactNode;
  animationNum: number;
  className?: string;
  timelineRef: React.RefObject<HTMLElement | null>;
  as?: T;
  customVariants?: Variants;
  once?: boolean;
} & HTMLMotionProps<T>;

export const TimelineContent = <T extends keyof HTMLElementTagNameMap = "div">({
  children,
  animationNum,
  timelineRef,
  className,
  as,
  customVariants,
  once = false,
  ...props
}: TimelineContentProps<T>) => {
  const defaultSequenceVariants: Variants = {
    visible: (index: number) => ({
      filter: "blur(0px)",
      y: 0,
      opacity: 1,
      transition: { delay: index * 0.15, duration: 0.5 },
    }),
    hidden: { filter: "blur(12px)", y: 12, opacity: 0 },
  };

  const isInView = useInView(timelineRef, { once });
  const MotionComponent = motion[as || "div"] as React.ComponentType<React.PropsWithChildren<Record<string, unknown>>>;

  return (
    <MotionComponent
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={animationNum}
      variants={customVariants || defaultSequenceVariants}
      className={className}
      {...props}
    >
      {children}
    </MotionComponent>
  );
};
