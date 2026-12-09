"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { SITE_INFO } from "@/data/portfolio";
import { AnimatedText, Magnetic } from "@/components/AnimatedText";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: "inset(100% 0% 0% 0%)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.1,
            delay: 0.2,
            ease: "power4.out",
          }
        );
      }

      if (portraitInnerRef.current && sectionRef.current) {
        gsap.to(portraitInnerRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    let onMove: ((e: MouseEvent) => void) | undefined;
    let onLeave: (() => void) | undefined;
    const section = sectionRef.current;

    if (finePointer && portraitInnerRef.current && section) {
      const target = portraitInnerRef.current;
      onMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(target, {
          x: relX * 14,
          y: relY * 10,
          duration: 0.65,
          ease: "power2.out",
          overwrite: "auto",
        });
      };
      onLeave = () => {
        gsap.to(target, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });
      };
      section.addEventListener("mousemove", onMove, { passive: true });
      section.addEventListener("mouseleave", onLeave);
    }

    return () => {
      ctx.revert();
      if (onMove && section) {
        section.removeEventListener("mousemove", onMove);
      }
      if (onLeave && section) {
        section.removeEventListener("mouseleave", onLeave);
      }
    };
  }, []);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between border-b border-border bg-background px-5 pb-8 pt-24 sm:px-8 sm:pt-28 lg:px-12 lg:pb-12"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        {/* Top Metadata Strip */}
        <div className="flex items-center justify-end border-b border-border pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          <span className="text-accent">{SITE_INFO.portfolioLabel}</span>
        </div>

        {/* Main Editorial Composition */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
          <div className="order-2 flex flex-col items-start justify-center text-left lg:order-1 lg:col-span-7 xl:col-span-8">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-accent sm:text-sm">
              ASPIRING DATA ENGINEER &amp;
              <br />
              FULL STACK DEVELOPER
            </p>

            <AnimatedText
              as="h1"
              immediate
              lines={["KARTHIKEYAN R"]}
              className="font-display whitespace-nowrap text-left text-[clamp(1.65rem,7vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.04em] text-foreground lg:text-[clamp(3rem,5.2vw,5.75rem)]"
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/85 sm:mt-8 sm:text-lg md:text-xl">
              {SITE_INFO.shortIntro}
            </p>

            {/* Primary Actions & Secondary Social Links */}
            <div className="mt-8 flex flex-wrap items-center justify-start gap-4 sm:mt-10">
              <Magnetic>
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <span>Explore My Work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={SITE_INFO.resumePath}
                  download="Karthikeyan-Resume.pdf"
                  className="inline-flex items-center gap-2.5 rounded-full border border-foreground/20 bg-surface px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <Download className="h-3.5 w-3.5 text-accent" />
                  <span>Download Resume</span>
                </a>
              </Magnetic>
            </div>

            <div className="mt-7 flex items-center justify-start gap-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              <a
                href={SITE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-foreground"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
              </a>
              <a
                href={SITE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-foreground"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
              </a>
            </div>
          </div>

          {/* Portrait Column */}
          <div className="order-1 lg:order-2 lg:col-span-5 xl:col-span-4">
            <div
              ref={portraitWrapRef}
              data-cursor="COLOR"
              className="group relative mx-auto aspect-[3/4] w-full max-w-[380px] overflow-hidden border border-border bg-surface transition-colors duration-500 hover:border-accent/50 lg:ml-auto lg:max-w-none"
            >
              <div
                ref={portraitInnerRef}
                className="relative -top-[4%] h-[108%] w-full will-change-transform"
              >
                <Image
                  src={SITE_INFO.portraitPath}
                  alt="Portrait of Karthikeyan R., Aspiring Data Engineer and Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 32vw"
                  className="object-cover object-[50%_24%] grayscale contrast-[1.06] transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-background/90 via-background/40 to-transparent px-4 pb-3 pt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground">
                <span>SNSCT • B.E. ECE</span>
                <span className="text-accent">2024—2028</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="flex items-center justify-between border-t border-border pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <a
            href="#about"
            className="inline-flex items-center gap-2.5 text-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-accent" />
            <span>Scroll to explore</span>
          </a>
          <span className="hidden sm:inline">Third-Year Engineering Student</span>
        </div>
      </div>
    </section>
  );
}
