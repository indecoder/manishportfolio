import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** The single high-emphasis action in a region. */
  primary:
    "bg-accent-button text-accent-fg shadow-[0_8px_24px_-10px_rgba(0,113,227,0.8)] hover:bg-[#147de5] hover:shadow-[0_12px_28px_-10px_rgba(0,113,227,0.75)]",
  /** Frosted, quiet, and readable over every part of the ambient canvas. */
  secondary:
    "glass-subtle text-fg hover:border-white/30 hover:bg-white/10",
  ghost: "text-muted-fg hover:bg-white/10 hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Internal link button. */
export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
}: CommonProps & { href: string }) {
  const isExternal = /^https?:\/\//.test(href) || href.startsWith("mailto:");

  if (isExternal) {
    return (
      <a
        href={href}
        className={cn(base, variants[variant], sizes[size], className)}
        {...(href.startsWith("mailto:")
          ? {}
          : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}
