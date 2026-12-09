"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  BREW_AND_BEAN_PROJECT,
  NEXUS_PROJECT,
  QUERYTRAIL_PROJECT,
} from "@/data/projects";
import { AnimatedText, Magnetic } from "@/components/AnimatedText";
import ProjectGallery from "@/components/ProjectGallery";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const reveals = gsap.utils.toArray<HTMLElement>("[data-project-reveal]");
      reveals.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-project-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b border-border bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">03 / SELECTED WORK</span>
          <span>03 PROJECTS</span>
        </div>

        <AnimatedText
          as="h2"
          lines={["IDEAS INTO", "REALITY."]}
          className="font-display text-[clamp(1.75rem,5.5vw,5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
        />

        {/* Project 01 — NEXUS */}
        <article
          data-project-reveal
          className="mt-16 border-t border-border pt-12 lg:mt-20 lg:pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent">
                    PROJECT {NEXUS_PROJECT.number}
                  </span>
                  <span>{NEXUS_PROJECT.year}</span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.05]">
                  {NEXUS_PROJECT.fullTitle}
                </h3>

                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {NEXUS_PROJECT.category}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-foreground/85 sm:text-base">
                  {NEXUS_PROJECT.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {NEXUS_PROJECT.extendedDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {NEXUS_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <a
                      href={NEXUS_PROJECT.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>View Live Project</span>
                      <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>

                  <Magnetic>
                    <Link
                      href={`/projects/${NEXUS_PROJECT.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" data-project-parallax>
              <ProjectGallery screenshots={NEXUS_PROJECT.screenshots} />
            </div>
          </div>
        </article>

        {/* Project 02 — QueryTrail */}
        <article
          data-project-reveal
          className="mt-20 border-t border-border pt-12 lg:mt-28 lg:pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent">
                    PROJECT {QUERYTRAIL_PROJECT.number} / {QUERYTRAIL_PROJECT.year}
                  </span>
                  <span>{QUERYTRAIL_PROJECT.projectType}</span>
                </div>

                <AnimatedText
                  as="h3"
                  lines={[QUERYTRAIL_PROJECT.shortTitle]}
                  className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.02]"
                />

                <p className="mt-2 font-display text-sm font-medium uppercase tracking-[0.06em] text-accent sm:text-base">
                  {QUERYTRAIL_PROJECT.taglineLines.join(" ")}
                </p>

                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {QUERYTRAIL_PROJECT.shortCategory}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-foreground/85 sm:text-base">
                  {QUERYTRAIL_PROJECT.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {QUERYTRAIL_PROJECT.extendedDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {QUERYTRAIL_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Link
                      href={`/projects/${QUERYTRAIL_PROJECT.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Magnetic>

                  <Magnetic>
                    <a
                      href={QUERYTRAIL_PROJECT.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" data-project-parallax>
              <ProjectGallery screenshots={QUERYTRAIL_PROJECT.screenshots} />
            </div>
          </div>
        </article>

        {/* Project 03 — BREW & BEAN */}
        <article
          data-project-reveal
          className="mt-20 border-t border-border pt-12 lg:mt-28 lg:pt-16"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  <span className="text-accent">
                    PROJECT {BREW_AND_BEAN_PROJECT.number} /{" "}
                    {BREW_AND_BEAN_PROJECT.year}
                  </span>
                  <span>{BREW_AND_BEAN_PROJECT.projectType}</span>
                </div>

                <AnimatedText
                  as="h3"
                  lines={[BREW_AND_BEAN_PROJECT.shortTitle]}
                  className="mt-4 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.02]"
                />

                <p className="mt-2 font-display text-sm font-medium uppercase tracking-[0.06em] text-accent sm:text-base">
                  {BREW_AND_BEAN_PROJECT.taglineLines.join(" ")}
                </p>

                <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {BREW_AND_BEAN_PROJECT.shortCategory}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-foreground/85 sm:text-base">
                  {BREW_AND_BEAN_PROJECT.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {BREW_AND_BEAN_PROJECT.extendedDescription}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {BREW_AND_BEAN_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Link
                      href={`/projects/${BREW_AND_BEAN_PROJECT.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </Magnetic>

                  <Magnetic>
                    <a
                      href={BREW_AND_BEAN_PROJECT.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </Magnetic>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7" data-project-parallax>
              <ProjectGallery screenshots={BREW_AND_BEAN_PROJECT.screenshots} />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
