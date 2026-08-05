"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

/**
 * Parses a display value like "120+", "63%", "4x", "~9" or "04" into a
 * numeric target plus the surrounding prefix/suffix text, then counts up
 * to it once the element scrolls into view. Values with more than one
 * number in them (e.g. "1 to 500+") are rendered statically — animating
 * only the first number in a range reads as a bug, not a feature.
 */
function parseStat(raw: string): { prefix: string; target: number; suffix: string; decimals: number } | null {
  const match = raw.match(/^(\D*?)(\d+(?:\.\d+)?)(\D*)$/);
  if (!match) return null;
  const [, prefix = "", numberStr = "", suffix = ""] = match;
  if (/\d/.test(suffix)) return null; // second number present — bail to static render
  const decimals = numberStr.includes(".") ? numberStr.split(".")[1]!.length : 0;
  return { prefix, target: parseFloat(numberStr), suffix, decimals };
}

export function AnimatedCounter({ value, className, duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const prefersReducedMotion = useReducedMotion();
  const parsed = parseStat(value);
  const [display, setDisplay] = useState(parsed ? `${parsed.prefix}0${parsed.suffix}` : value);

  useEffect(() => {
    if (!parsed) return;
    if (!isInView || prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, parsed.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const formatted =
          parsed.decimals > 0 ? latest.toFixed(parsed.decimals) : Math.round(latest).toString();
        setDisplay(`${parsed.prefix}${formatted}${parsed.suffix}`);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
