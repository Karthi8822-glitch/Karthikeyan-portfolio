"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowDownRight } from "lucide-react";
import { ACHIEVEMENTS_CONTENT } from "@/data/portfolio";
import { AnimatedText } from "@/components/AnimatedText";

export default function Achievements() {
  const [openId, setOpenId] = useState<string | null>(
    ACHIEVEMENTS_CONTENT.items[0].id
  );

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="achievements"
      className="border-b border-border bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{ACHIEVEMENTS_CONTENT.sectionLabel}</span>
          <span>AWARDS &amp; CERTIFICATIONS</span>
        </div>

        <AnimatedText
          as="h2"
          lines={ACHIEVEMENTS_CONTENT.headingLines}
          className="font-display text-[clamp(1.75rem,5.5vw,5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
        />

        <div className="mt-14 divide-y divide-border border-y border-border">
          {ACHIEVEMENTS_CONTENT.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`group transition-colors duration-300 ${
                  isOpen ? "bg-surface/65" : "hover:bg-surface/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`recognition-panel-${item.id}`}
                  className="flex w-full flex-col gap-4 px-2 py-7 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 md:flex-row md:items-center md:justify-between md:py-8"
                >
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <span className="border border-accent/40 bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                      {item.badge}
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        {item.type} · {item.issuer}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent sm:text-2xl lg:text-3xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 md:justify-end">
                    <span className="font-mono text-xs tracking-[0.18em] text-muted">
                      {item.year}
                    </span>
                    <ArrowDownRight
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen
                          ? "-rotate-90 text-accent"
                          : "rotate-0 text-muted group-hover:text-accent"
                      }`}
                    />
                  </div>
                </button>

                <motion.div
                  id={`recognition-panel-${item.id}`}
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col justify-between gap-5 px-2 pb-8 sm:px-4 lg:flex-row lg:items-center">
                    <p className="max-w-3xl text-sm leading-relaxed text-foreground/85 sm:text-base">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.skillsOrContext.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
