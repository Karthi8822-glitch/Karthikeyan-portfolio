"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT_CONTENT, SITE_INFO } from "@/data/portfolio";
import { AnimatedText } from "@/components/AnimatedText";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !imageWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-border bg-background pt-20 sm:pt-28 lg:pt-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{ABOUT_CONTENT.sectionLabel}</span>
          <span>{SITE_INFO.shortLocation}</span>
        </div>

        <AnimatedText
          as="h2"
          lines={ABOUT_CONTENT.headlineLines}
          className="font-display text-[clamp(1.65rem,5.6vw,5.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 pb-20 lg:mt-16 lg:grid-cols-12 lg:gap-16 lg:pb-28">
          {/* Secondary Portrait Crop */}
          <div className="lg:col-span-5">
            <div
              ref={imageWrapRef}
              className="group relative aspect-[4/5] w-full max-w-[440px] overflow-hidden border border-border bg-surface transition-colors duration-500 hover:border-accent/50"
            >
              <Image
                src={SITE_INFO.portraitPath}
                alt="Karthikeyan R. editorial portrait"
                fill
                sizes="(max-width: 1024px) 90vw, 38vw"
                className="object-cover object-[50%_18%] grayscale contrast-[1.08] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {ABOUT_CONTENT.languages.map((lang) => (
                <span
                  key={lang}
                  className="border border-border bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/85"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-6 text-base leading-relaxed text-foreground/85 sm:text-lg md:text-[1.15rem] md:leading-[1.7]">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Degree
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  B.E. Electronics &amp; Communication
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Institution
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  SNS College of Technology
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Current Year
                </p>
                <p className="mt-1.5 text-sm font-medium text-foreground">
                  Third Year (2024–2028)
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Animated Text Marquee */}
      <div className="marquee-wrapper overflow-hidden border-t border-border bg-surface/50 py-5">
        <div className="animate-marquee">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="mx-8 whitespace-nowrap font-display text-lg font-medium uppercase tracking-[0.28em] text-muted sm:text-2xl"
            >
              {ABOUT_CONTENT.marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
