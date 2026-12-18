import { Container } from "@/components/ui/Container";

type PageHeaderProps = {
  /** Small mono kicker above the title (e.g. "5 projects"). */
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Slot beside the title block on desktop (filters, tag nav…). */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/**
 * Shared interior-page header: kicker, title, description, with an optional
 * aside slot. Gives every index page the same treatment without repeating
 * markup.
 *
 * Server Component: nothing here needs the client, so no JS is shipped. The
 * ambient depth behind every route comes from the single fixed `GlobalBackground`
 * layer mounted once in app/layout.tsx.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  aside,
  children,
}: PageHeaderProps) {
  return (
    <header className="relative pb-10 pt-12 sm:pt-16">
      <Container
        wide
        className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-3xl">
          <p className="glass-subtle inline-flex rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-fg sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-fg sm:text-lg sm:leading-8">
              {description}
            </p>
          )}
        </div>

        {aside && <div className="shrink-0">{aside}</div>}
      </Container>

      {children}
    </header>
  );
}