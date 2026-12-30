"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
  blur?: string;
}

/**
 * Adapted from Magic UI "Blur Fade" (registry item blur-fade), fetched via the
 * Magic UI MCP server. Used only for the journey / care-path reveals, and
 * renders statically when the user prefers reduced motion.
 */
export function BlurFade({
  children,
  className,
  duration = 0.5,
  delay = 0,
  offset = 14,
  direction = "down",
  inView = false,
  blur = "6px",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const inViewResult = useInView(ref, { once: true, margin: "-40px" });
  const isInView = !inView || inViewResult;

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const hiddenOffset =
    direction === "right" || direction === "down" ? -offset : offset;

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={{
          hidden: { [axis]: hiddenOffset, opacity: 0, filter: `blur(${blur})` },
          visible: { [axis]: 0, opacity: 1, filter: "blur(0px)" },
        }}
        transition={{ delay: 0.04 + delay, duration, ease: "easeOut" }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
