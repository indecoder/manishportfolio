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
        "inline-flex items-center rounded-full border border-white/60 bg-white/45 px-3 py-1 text-xs font-medium tracking-[-0.01em] text-gray-600",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
