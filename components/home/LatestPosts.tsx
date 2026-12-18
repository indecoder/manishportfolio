import Link from "next/link";
import type { PostMeta } from "@/lib/mdx";
import { PostCard } from "@/components/blog/PostCard";
import { RevealGroup } from "@/components/ui/RevealGroup";

/**
 * "Latest writing" section on the home page.
 *
 * Same reveal choreography as the project grid: one RevealGroup, `data-reveal`
 * on the header and on each card wrapper, using the shared stagger value.
 */
export function LatestPosts({ posts }: { posts: PostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <RevealGroup className="relative">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              From the journal
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-fg sm:text-4xl">
              Ideas worth sharing.
            </h2>
          </div>
          <Link
            href="/blog"
            className="glass-subtle group inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium text-gray-700 transition-[background-color,color] hover:bg-white/75 hover:text-accent"
          >
            All posts <span aria-hidden className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-[1.12fr_0.88fr]">
          {posts.map((post, index) => (
            <div key={post.slug} data-reveal className="h-full">
              <PostCard post={post} emphasis={index === 0} />
            </div>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
