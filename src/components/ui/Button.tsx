import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost-dark" | "ghost-light" | "outline" | "gold";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: boolean;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

interface ActualButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  href?: undefined;
}

const variantClasses: Record<Variant, string> = {
  primary: "bg-teal-400 text-ink hover:bg-teal-300 shadow-glow",
  gold: "bg-gold text-ink hover:bg-gold-soft",
  "ghost-dark": "bg-white/5 text-white border border-white/20 hover:bg-white/10 backdrop-blur-sm",
  "ghost-light": "bg-ink/[0.03] text-slate-heading border border-ink/10 hover:bg-ink/[0.06]",
  outline: "bg-transparent text-slate-heading border border-slate-heading/20 hover:border-teal-400 hover:text-teal-600",
};

const sizeClasses: Record<Size, string> = {
  md: "px-6 py-3 text-[14.5px]",
  lg: "px-8 py-4 text-[15px]",
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight " +
  "transition-all duration-300 ease-out-expo whitespace-nowrap " +
  "hover:scale-[1.02] active:scale-[0.98]";

function IconTail() {
  return (
    <ArrowUpRight
      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      strokeWidth={2.5}
    />
  );
}

/**
 * Single button primitive for the whole site — internal links use next/link,
 * external links get rel="noopener noreferrer", real <button> submits work
 * identically. One component keeps hover/tap physics consistent everywhere
 * instead of drifting per page.
 */
export function Button(props: LinkButtonProps | ActualButtonProps) {
  const { children, variant = "primary", size = "md", className, icon = true } = props;
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props && props.href) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
          {icon && <IconTail />}
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {children}
        {icon && <IconTail />}
      </Link>
    );
  }

  const buttonProps = props as ActualButtonProps;
  return (
    <button {...buttonProps} className={classes}>
      {children}
      {icon && <IconTail />}
    </button>
  );
}
