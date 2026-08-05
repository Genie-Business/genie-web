import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeItem {
  label: string;
  style: CSSProperties;
}

/**
 * A looping wordmark row: each label rendered in a different font/weight/
 * case, evoking a "wall of recognizable names" without needing real logo
 * image assets. The list is rendered twice back-to-back and the whole
 * track is animated -50% so the loop is seamless (see the `marquee`
 * keyframe in tailwind.config.ts).
 */
export function MarqueeRow({
  items,
  speed = "marquee",
  itemClassName,
}: {
  items: MarqueeItem[];
  speed?: "marquee" | "marquee-fast" | "marquee-slow";
  itemClassName?: string;
}) {
  const looped = [...items, ...items];
  const speedClass = {
    marquee: "animate-marquee",
    "marquee-fast": "animate-marquee-fast",
    "marquee-slow": "animate-marquee-slow",
  }[speed];
  return (
    <div className="w-full overflow-hidden">
      <div className={cn("flex w-max items-center", speedClass)}>
        {looped.map((item, i) => (
          <span
            key={`${item.label}-${i}`}
            className={cn("mx-7 shrink-0 whitespace-nowrap", itemClassName)}
            style={item.style}
          >
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
