import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely — clsx handles conditionals, tailwind-merge
 * resolves conflicting utility classes (e.g. "px-4" vs "px-6") so the last
 * one wins instead of both being emitted.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Slugify a string for URLs / ids. */
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/** Format an ISO date string as "12 March 2026". */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Clamp a number between min and max — used by scroll/pointer-driven UI. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation, used throughout the animation layer. */
export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}
