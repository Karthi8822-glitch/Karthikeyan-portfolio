"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EDUCATION_CONTENT } from "@/data/portfolio";
import { AnimatedText } from "@/components/AnimatedText";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-edu-item]").forEach((item) => {
        gsap.fromTo(
          item,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="border-b border-border bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{EDUCATION_CONTENT.sectionLabel}</span>
          <span>ACADEMIC TIMELINE</span>
        </div>

        <AnimatedText
          as="h2"
          lines={EDUCATION_CONTENT.headingLines}
          className="font-display text-[clamp(1.75rem,5.5vw,5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
        />

        <div className="relative mt-14 pl-7 sm:mt-20 sm:pl-12">
          {/* Static background rail + animated foreground rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-1.5 top-2 w-[1px] bg-foreground/15 sm:left-3"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-1.5 top-2 w-[1px] origin-top bg-accent will-change-transform sm:left-3"
          />

          <div className="space-y-12 sm:space-y-16">
            {EDUCATION_CONTENT.items.map((item) => (
              <div
                key={item.period + item.degree}
                data-edu-item
                className="relative border-t border-border pt-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-9 h-2.5 w-2.5 rounded-full border border-accent bg-background sm:-left-[39px]"
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-sm font-medium tracking-[0.16em] text-accent">
                      {item.period}
                    </p>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {item.statusOrScore}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-foreground/90 sm:text-lg">
                      {item.field}
                    </p>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                      {item.institution} — {item.location}
                    </p>

                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-foreground/80 sm:text-base">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-3">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
