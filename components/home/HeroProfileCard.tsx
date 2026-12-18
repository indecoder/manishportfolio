import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Floating profile card for the hero's right column.
 *
 * A layered frosted profile composition with an inset image, subtle rim
 * lighting, author details, and two floating specialty chips.
 *
 * Purely static markup: the depth on this route comes from the single fixed
 * global background layer mounted once in app/layout.tsx, so nothing here
 * needs JS, pointer listeners or reduced-motion handling.
 */
export function HeroProfileCard() {
  return (
    <figure className="relative mx-auto w-full max-w-[25rem] lg:mr-4">
      <div aria-hidden className="absolute -inset-3 -z-10 rounded-[3rem] bg-white/25 blur-2xl sm:-inset-6" />
      <div aria-hidden className="absolute -right-2 -top-4 -z-10 h-28 w-28 rounded-full border border-white/60 bg-white/20 sm:-right-7 sm:-top-7" />

      <div className="glass relative rounded-[2rem] p-3 shadow-[0_32px_80px_-36px_rgba(30,64,175,0.42)]">
        <div className="relative overflow-hidden rounded-[1.55rem]">
          <Image
            src={site.author.avatar}
            alt={site.author.avatarAlt}
            width={512}
            height={512}
            priority
            className="aspect-square h-auto w-full object-cover"
          />
          <div aria-hidden className="absolute inset-0 rounded-[1.55rem] ring-1 ring-inset ring-white/50" />
        </div>

        <figcaption className="flex items-center justify-between gap-3 px-2.5 pb-2 pt-5">
          <div>
            <p className="text-[15px] font-semibold tracking-[-0.02em] text-fg">
              {site.author.name}
            </p>
            <p className="mt-0.5 text-xs text-muted-fg">{site.author.location}</p>
          </div>
          <span className="glass-subtle shrink-0 rounded-full px-3 py-1.5 text-[11px] font-medium text-gray-700">
            9+ years
          </span>
        </figcaption>
      </div>

      <span aria-hidden className="glass-strong absolute left-5 top-5 rounded-full px-3.5 py-2 text-xs font-medium text-gray-700 shadow-lg">
        React · TypeScript
      </span>
      <span aria-hidden className="glass-strong absolute bottom-24 right-5 rounded-full px-3.5 py-2 text-xs font-medium text-gray-700 shadow-lg">
        MCP · AI automation
      </span>
    </figure>
  );
}
