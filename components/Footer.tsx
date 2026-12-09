"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-border pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-[clamp(1.65rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.04em] text-foreground">
              {SITE_INFO.brand.replace("®", "")}
              <span className="text-accent">®</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.16em] text-foreground">
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </a>
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </a>
            <a href={`mailto:${SITE_INFO.email}`} className="editorial-link">
              <span>Email</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center">
          <p className="text-foreground/85">{SITE_INFO.footerCopyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-accent" />
          </button>
        </div>
      </div>
    </footer>
  );
}
