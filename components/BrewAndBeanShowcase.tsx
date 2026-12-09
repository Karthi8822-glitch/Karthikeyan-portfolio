"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  Coffee,
  Compass,
  Filter,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { BREW_AND_BEAN_PROJECT } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

const JOURNEY_ICONS = [
  Sparkles,
  UtensilsCrossed,
  Filter,
  Coffee,
  Compass,
  ShoppingBag,
];

export function BrewJourneyDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stages = BREW_AND_BEAN_PROJECT.caseStudy.userJourney;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-journey-node]",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mt-10">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, index) => {
          const Icon = JOURNEY_ICONS[index] ?? Coffee;
          const isLast = index === stages.length - 1;
          return (
            <div
              key={stage}
              data-journey-node
              className="group relative flex flex-col justify-between border border-border bg-surface/65 p-5 transition-colors duration-300 hover:border-accent/55 hover:bg-surface"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span className="inline-flex items-center gap-2 text-accent">
                  <Icon className="h-3.5 w-3.5" />
                  <span>STEP {String(index + 1).padStart(2, "0")}</span>
                </span>
                {!isLast && (
                  <>
                    <ArrowRight className="hidden h-3.5 w-3.5 text-accent/70 transition-transform duration-300 group-hover:translate-x-1 sm:block" />
                    <ArrowDown className="h-3.5 w-3.5 text-accent/70 sm:hidden" />
                  </>
                )}
              </div>
              <p className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">
                {stage}
              </p>
              <div className="mt-4 h-[1px] w-full bg-border">
                <div className="h-full w-0 bg-accent transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AlternatingFeatureShowcases() {
  const containerRef = useRef<HTMLDivElement>(null);
  const showcases = BREW_AND_BEAN_PROJECT.caseStudy.featureShowcases;
  const screenshots = BREW_AND_BEAN_PROJECT.screenshots;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-feature-row]").forEach((row) => {
        gsap.fromTo(
          row,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mt-12 space-y-16 lg:space-y-24">
      {showcases.map((item, idx) => {
        const shot = screenshots[item.screenshotIndex] ?? screenshots[0];
        const imageFirst = idx % 2 === 1;

        return (
          <div
            key={item.number}
            data-feature-row
            className="grid grid-cols-1 items-center gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-12"
          >
            <div
              className={`lg:col-span-5 ${
                imageFirst ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {item.number} — FEATURE SPOTLIGHT
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
                {item.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <span
                    key={detail}
                    className="border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground/90"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`lg:col-span-7 ${
                imageFirst ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <div className="group overflow-hidden border border-border bg-surface transition-colors duration-300 hover:border-accent/50">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                  <span className="text-accent">{shot.category}</span>
                  <span>{shot.title}</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
