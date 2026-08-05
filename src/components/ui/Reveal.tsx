"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds, useful when several Reveals sit in one grid. */
  delay?: number;
  /** Direction the content travels in from. */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Distance travelled, in pixels. */
  distance?: number;
  /** Only ever plays once per mount (default) or replays every time it re-enters view. */
  once?: boolean;
}

const offsets: Record<NonNullable<RevealProps["direction"]>, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
  none: {},
};

/**
 * Shared scroll-reveal grammar for the whole site. One motion vocabulary
 * used everywhere (fade + slight travel, out-expo-ish spring) rather than a
 * different animation per section — the frontend-design skill's guidance is
 * that an orchestrated, consistent motion system reads as more intentional
 * than scattered one-off effects.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance,
  once = true,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const offset = offsets[direction];
  const scaledOffset = distance
    ? Object.fromEntries(Object.entries(offset).map(([k, v]) => [k, v ? (v > 0 ? distance : -distance) : v]))
    : offset;

  const variants: Variants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, ...scaledOffset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.7,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2, margin: "-40px" }}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
