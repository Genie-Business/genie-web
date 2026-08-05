import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PillCTAProps {
  href: string;
  children: ReactNode;
  className?: string;
  size?: "md" | "lg";
}

/**
 * The black-pill-with-white-arrow-circle button used across the new
 * fintech-style homepage sections. Kept separate from the site-wide
 * <Button /> primitive (used everywhere else) because its shape — a
 * leading label with generous left padding and a circular icon chip
 * flush to the right edge — is a distinct visual idiom for this page only.
 */
export function PillCTA({ href, children, className, size = "md" }: PillCTAProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full bg-black text-white transition-colors duration-200 hover:bg-gray-800",
        size === "lg" ? "py-2 pl-8 pr-2 text-base md:text-lg" : "py-1.5 pl-6 pr-1.5 text-[15px]",
        className
      )}
    >
      {children}
      <span className="flex items-center justify-center rounded-full bg-white p-2 text-black">
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={2.5} />
      </span>
    </Link>
  );
}
