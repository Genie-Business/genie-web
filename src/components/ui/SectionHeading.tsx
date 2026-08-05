import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Eyebrow label is a structural device that encodes something true here —
 * it names the section's category (Products, Process, FAQ) rather than
 * decorating with a number, since the content isn't a numbered sequence.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.16em]",
            isDark ? "text-teal-300" : "text-teal-500",
            align === "center" && "justify-center"
          )}
        >
          <span className={cn("h-px w-7", isDark ? "bg-teal-300" : "bg-teal-500")} />
          {eyebrow}
        </div>
      )}
      <h2
        className={cn(
          "font-display text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.08] tracking-tight text-balance",
          isDark ? "text-white" : "text-slate-heading"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[17px] leading-relaxed",
            isDark ? "text-white/65" : "text-slate"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
