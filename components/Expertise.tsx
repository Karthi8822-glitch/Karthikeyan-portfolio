"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_CONTENT } from "@/data/portfolio";
import { AnimatedText } from "@/components/AnimatedText";

export default function Expertise() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="expertise"
      className="border-b border-border bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{EXPERTISE_CONTENT.sectionLabel}</span>
          <span>FOUNDATIONAL STACK</span>
        </div>

        <AnimatedText
          as="h2"
          lines={EXPERTISE_CONTENT.headingLines}
          className="font-display text-[clamp(1.75rem,5.5vw,5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
        />

        {/* Interactive Numbered Expertise Areas */}
        <div className="mt-14 divide-y divide-border border-y border-border">
          {EXPERTISE_CONTENT.areas.map((area, index) => {
            const isActive = activeIndex === index;
            return (
              <div
                key={area.number}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group transition-colors duration-300 ${
                  isActive ? "bg-surface/70" : "hover:bg-surface/45"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-expanded={isActive}
                  className="flex w-full flex-col gap-4 px-2 py-7 text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 md:flex-row md:items-center md:justify-between md:py-9"
                >
                  <div className="flex items-baseline gap-5 sm:gap-10">
                    <span className="font-mono text-xs tracking-[0.2em] text-accent">
                      {area.number}
                    </span>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent sm:text-3xl lg:text-4xl">
                      {area.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-6 pl-9 md:max-w-lg md:pl-0">
                    <p className="text-sm leading-relaxed text-foreground/80 sm:text-base">
                      {area.summary}
                    </p>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "rotate-45 text-accent"
                          : "text-muted group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                      }`}
                    />
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                  }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col justify-between gap-4 px-2 pb-7 pl-11 sm:px-4 sm:pl-16 md:flex-row md:items-center">
                    <p className="max-w-2xl text-sm leading-relaxed text-muted">
                      {area.detail}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {area.focusTags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-accent/25 bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground"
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

        {/* Confirmed Technical Skills */}
        <div className="mt-16 lg:mt-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                CONFIRMED TECHNICAL FOUNDATION
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                Core Skills &amp; Fundamentals
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              Honest representation of current foundational skills actively being
              strengthened through coursework and academic projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border bg-foreground/10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {EXPERTISE_CONTENT.confirmedSkills.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col justify-between gap-5 bg-background p-6 transition-colors duration-300 hover:bg-surface"
              >
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <span>{skill.category}</span>
                  <span className="text-accent">•</span>
                </div>
                <div>
                  <p className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent">
                    {skill.name}
                  </p>
                  <p className="mt-1.5 font-mono text-xs text-muted">
                    {skill.level}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
