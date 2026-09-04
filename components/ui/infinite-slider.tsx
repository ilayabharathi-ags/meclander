"use client";

import { motion } from "framer-motion";
import { Children, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type InfiniteSliderProps = {
  children: ReactNode;
  className?: string;
  direction?: "horizontal" | "vertical";
  speed?: number;
  speedOnHover?: number;
};

export function InfiniteSlider({ children, className, direction = "horizontal", speed = 30, speedOnHover = 15 }: InfiniteSliderProps) {
  const items = Children.toArray(children);
  const vertical = direction === "vertical";
  return (
    <div className={cn("group overflow-hidden", vertical ? "h-full" : "w-full", className)}>
      <motion.div
        className={cn("flex w-max gap-6", vertical && "w-full flex-col")}
        animate={vertical ? { y: ["0%", "-50%"] } : { x: ["0%", "-50%"] }}
        transition={{ duration: speed, ease: "linear", repeat: Infinity }}
        whileHover={{ transition: { duration: speedOnHover, ease: "linear", repeat: Infinity } }}
      >
        <div className={cn("flex gap-6", vertical ? "flex-col" : "flex-row")}>{items}</div>
        <div className={cn("flex gap-6", vertical ? "flex-col" : "flex-row")} aria-hidden="true">{items}</div>
      </motion.div>
    </div>
  );
}
