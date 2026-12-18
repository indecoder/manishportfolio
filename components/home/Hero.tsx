import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/site/SocialLinks";
import { HeroProfileCard } from "@/components/home/HeroProfileCard";

/**
 * Home hero: a sell-first pitch in two columns.
 *
 * Left column - availability pill, outcome headline, role line, bio, the two
 * primary actions, proof stats and monochrome social links. Right column - a
 * floating profile card with overlapping chips.
 *
 * Motion: this section is entirely static. The only moving layer on the route
 * is the single fixed global background mounted once in app/layout.tsx, which
 * scrubs against scroll and is inert under prefers-reduced-motion. Nothing in
 * the hero itself animates, so the background parallax reads as depth instead
 * of smear.
 */
export function Hero() {
  return (
    <section className="relative pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <Container wide>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(320px,0.82fr)] lg:gap-16 xl:gap-24">
          <div>
            <p className="glass-subtle inline-flex min-h-8 items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-fg">
              <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
              {site.author.availability}
            </p>

            <h1 className="mt-7 text-[clamp(2.85rem,6vw,4.65rem)] font-semibold leading-[0.98] tracking-[-0.058em] text-fg">
              <span className="block">Hi, I&apos;m</span>
              <span className="block text-balance">{site.author.name}.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-balance text-[clamp(1.35rem,2.5vw,2rem)] font-medium leading-[1.18] tracking-[-0.038em]">
              <span className="bg-gradient-to-br from-[#0071e3] via-[#5266d9] to-[#7c3aed] bg-clip-text text-transparent">
                I take React, TypeScript and AI platforms from idea to production.
              </span>
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-muted-fg sm:text-lg sm:leading-8">
              {site.author.heroLead}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-fg sm:text-base sm:leading-7">
              {site.author.heroSupport}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/projects">
                View selected work <span aria-hidden>→</span>
              </Button>
              <Button href={site.author.resume} variant="secondary">
                Download résumé <span aria-hidden>↓</span>
              </Button>
            </div>

            <dl className="glass-subtle mt-9 grid max-w-lg grid-cols-3 divide-x divide-white/70 rounded-[1.5rem] p-2">
              {site.author.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse px-3 py-3 sm:px-5">
                  <dt className="mt-1 text-[11px] leading-4 text-muted-fg sm:text-xs">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl font-semibold tracking-[-0.045em] text-fg sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <SocialLinks
              links={site.socialLinks.filter((link) => link.icon !== "rss")}
              className="mt-5 flex flex-wrap items-center gap-2"
            />
          </div>

          <HeroProfileCard />
        </div>
      </Container>
    </section>
  );
}

