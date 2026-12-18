import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { RevealGroup } from "@/components/ui/RevealGroup";

/**
 * "Selected projects" section on the home page.
 *
 * The whole section sits inside one RevealGroup: the header and every card
 * wrapper carry `data-reveal`, so they fade up in sequence (0.1s apart) as the
 * grid scrolls into view. Animating the *wrapper* rather than the card keeps
 * the card's own `hover:-translate-y-1` working, because GSAP would otherwise
 * leave an inline transform behind that beats the hover class.
 */
export function ProjectGrid({ projects }: { projects: ProjectMeta[] }) {
  if (projects.length === 0) return null;

  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <RevealGroup className="relative">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Selected work
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.04em] text-fg sm:text-4xl">
              Projects with purpose.
            </h2>
          </div>
          <Link
            href="/projects"
            className="glass-subtle group inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium text-gray-700 transition-[background-color,color] hover:bg-white/75 hover:text-accent"
          >
            See all projects <span aria-hidden className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => (
            <div
              key={project.slug}
              data-reveal
              className={index === 0 ? "h-full md:col-span-2 lg:col-span-7 lg:row-span-2" : "h-full lg:col-span-5"}
            >
              <ProjectCard project={project} emphasis={index === 0} />
            </div>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}
