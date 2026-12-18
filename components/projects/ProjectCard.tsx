import Image from "next/image";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const ARTWORK: Record<string, string> = {
  "portfolio-blog-platform": "from-blue-900/20 via-indigo-900/20 to-violet-900/20",
  "jain-university-lms": "from-cyan-900/20 via-sky-900/20 to-blue-900/20",
  "askhr-hr-chatbot": "from-violet-900/20 via-fuchsia-900/20 to-rose-900/20",
  "kortex-power-platform": "from-emerald-900/20 via-teal-900/20 to-cyan-900/20",
  "very-group-checkout": "from-amber-900/20 via-orange-900/20 to-rose-900/20",
};

function projectInitials(slug: string): string {
  return slug
    .split("-")
    .filter((part) => !["the", "and", "for", "with"].includes(part))
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();
}

/** Project tile used on /projects and the home page. */
export function ProjectCard({
  project,
  emphasis = false,
}: {
  project: ProjectMeta;
  emphasis?: boolean;
}) {
  const stackLimit = emphasis ? 5 : 3;

  return (
    <Card
      as="article"
      hoverable
      className={cn("group flex h-full flex-col", emphasis && "sm:p-6 lg:p-7")}
    >
      <div
        className={cn(
          "relative mb-5 shrink-0 overflow-hidden rounded-[1.3rem] border border-white/12 bg-gradient-to-br shadow-inner",
          ARTWORK[project.slug] ?? "from-slate-100 via-blue-50 to-indigo-100/70",
          emphasis ? "min-h-60 sm:min-h-72 lg:min-h-80 lg:grow" : "aspect-[16/7]",
        )}
      >
        {project.cover ? (
          <Image
            src={project.cover}
            alt={project.coverAlt ?? project.title}
            fill
            sizes={emphasis ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div aria-hidden className="absolute inset-0">
            <div className="absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/12 bg-white/6" />
            <div className="absolute -right-2 -top-8 h-32 w-32 rounded-full border border-white/12" />
            <span className="absolute bottom-4 left-5 text-6xl font-semibold tracking-[-0.075em] text-slate-300/80 sm:text-7xl">
              {projectInitials(project.slug)}
            </span>
            <span className="glass-subtle absolute right-4 top-4 max-w-[70%] truncate rounded-full px-3 py-1.5 text-[11px] font-medium text-muted-fg">
              {project.stack[0] ?? "Case study"}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className={cn("font-semibold tracking-[-0.03em] text-fg transition-colors group-hover:text-accent", emphasis ? "text-2xl" : "text-xl")}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
            {project.title}
          </Link>
        </h3>
        {project.featured && (
          <span className="glass-subtle shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent">
            Featured
          </span>
        )}
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-fg">
        {project.description}
      </p>

      {project.stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, stackLimit).map((item) => (
            <li key={item}><Badge>{item}</Badge></li>
          ))}
          {project.stack.length > stackLimit && (
            <li><Badge>+{project.stack.length - stackLimit}</Badge></li>
          )}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
        <span className="text-xs text-muted-fg">
          {project.period ?? formatDate(project.date, "medium")}
        </span>
        <span className="flex items-center gap-3 text-xs">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-11 items-center font-medium text-accent hover:underline">
              Live ↗
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-11 items-center font-medium text-muted-fg hover:text-fg hover:underline">
              Source ↗
            </a>
          )}
          {!project.live && !project.repo && (
            <span aria-hidden className="font-medium text-accent">Case study →</span>
          )}
        </span>
      </div>
    </Card>
  );
}
