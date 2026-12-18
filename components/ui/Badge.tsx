import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Quiet glass metadata pill used for tags, stack items and status labels.
 * Semantic colour and spacing can still be refined with `className`.
 */
export function Badge({
  children,
  className,
  as: Tag = "span",
}: {
  children: ReactNode;
  className?: string;
  as?: "span" | "li" | "div";
}) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium tracking-[-0.01em] text-muted-fg",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
