import Link from "next/link";
import type { PostMeta } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { TagList } from "@/components/blog/TagList";

/** Editorial article tile used on the blog, tag pages, and home page. */
export function PostCard({
  post,
  emphasis = false,
}: {
  post: PostMeta;
  emphasis?: boolean;
}) {
  const [category, ...rest] = post.tags;

  return (
    <Card as="article" hoverable className={cn("flex h-full flex-col", emphasis && "sm:p-8")}>
      <Link href={`/blog/${post.slug}`} className="group block focus-visible:outline-none">
        <div className="flex items-center justify-between gap-4">
          <span className="glass-subtle rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
            {category ?? "Journal"}
          </span>
          <span aria-hidden className="glass-subtle flex h-9 w-9 items-center justify-center rounded-full text-sm text-gray-600 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-accent">
            ↗
          </span>
        </div>

        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-fg">
          <time dateTime={post.date}>{formatDate(post.date, "medium")}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </p>

        <h3 className={cn("mt-3 font-semibold tracking-[-0.035em] text-fg transition-colors group-hover:text-accent group-focus-visible:text-accent", emphasis ? "text-2xl leading-tight sm:text-3xl" : "text-xl leading-snug")}>
          <span className="after:absolute after:inset-0">{post.title}</span>
        </h3>

        {post.description && (
          <p className={cn("mt-3 text-sm leading-6 text-muted-fg", emphasis ? "line-clamp-4 sm:text-base sm:leading-7" : "line-clamp-3")}>
            {post.description}
          </p>
        )}
      </Link>

      {rest.length > 0 && (
        <div className="relative mt-auto pt-5">
          <TagList tags={rest} />
        </div>
      )}
    </Card>
  );
}
