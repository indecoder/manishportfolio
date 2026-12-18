"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { RevealGroup } from "@/components/ui/RevealGroup";

/**
 * Contact block: a rounded light panel washed in faint blue and purple, with an
 * "Email me" CTA, a résumé link and a copy-email affordance. The drifting orbs
 * behind it give the end of the page the same ambient depth as the hero, with
 * no moving text anywhere.
 */
export function ContactCTA() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.author.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <RevealGroup className="relative">
        <div data-reveal className="glass relative overflow-hidden rounded-[2rem] p-8 sm:p-12">
          <div aria-hidden className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />

          <div className="relative flex flex-col gap-9 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Start a conversation
              </p>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.045em] text-fg sm:text-5xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-fg">
                Open to interesting work, collaborations and speaking opportunities.
                The fastest way to reach me is email — I usually reply within a couple of days.
              </p>
              <p className="mt-4 text-sm font-medium text-gray-700">{site.author.email}</p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 lg:max-w-xs lg:justify-end">
              <Button href={`mailto:${site.author.email}`}>Email me <span aria-hidden>↗</span></Button>
              <Button href={site.author.resume} variant="secondary">Download résumé</Button>
              <button
                type="button"
                onClick={copyEmail}
                aria-live="polite"
                className="inline-flex min-h-11 items-center rounded-full px-3 text-xs font-medium text-muted-fg transition-colors hover:bg-white/50 hover:text-accent"
              >
                {copied ? "Copied to clipboard" : "Copy email address"}
              </button>
            </div>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
