import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
  hover?: boolean;
}

export function GlassCard({ children, className, tone = "dark", hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl2 p-7",
        tone === "dark" ? "glass" : "glass-light",
        hover &&
          (tone === "dark"
            ? "transition-all duration-300 hover:bg-white/[0.09] hover:border-white/25"
            : "transition-all duration-300 hover:bg-white/75"),
        className
      )}
    >
      {children}
    </div>
  );
}
