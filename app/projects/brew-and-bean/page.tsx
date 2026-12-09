import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import {
  BREW_AND_BEAN_PROJECT,
  NEXUS_PROJECT,
  QUERYTRAIL_PROJECT,
} from "@/data/projects";
import ProjectGallery from "@/components/ProjectGallery";
import {
  AlternatingFeatureShowcases,
  BrewJourneyDiagram,
} from "@/components/BrewAndBeanShowcase";

export const metadata: Metadata = {
  title: {
    absolute: "BREW & BEAN — E-Commerce Web Development Project | Karthikeyan R.",
  },
  description:
    "Explore BREW & BEAN, a premium artisanal coffee website project by Karthikeyan R., featuring interactive product catalogues, cinematic motion design, responsive layouts and e-commerce interfaces.",
  openGraph: {
    title: "BREW & BEAN — E-Commerce Web Development Project | Karthikeyan R.",
    description:
      "Explore BREW & BEAN, a premium artisanal coffee website project by Karthikeyan R., featuring interactive product catalogues, cinematic motion design, responsive layouts and e-commerce interfaces.",
    images: [
      {
        url: "/images/projects/brew-and-bean/hero.webp",
        width: 1024,
        height: 554,
        alt: "BREW & BEAN — Premium Artisanal Coffee & E-Commerce Website",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BREW & BEAN — E-Commerce Web Development Project | Karthikeyan R.",
    description:
      "Explore BREW & BEAN, a premium artisanal coffee website project by Karthikeyan R., featuring interactive product catalogues, cinematic motion design, responsive layouts and e-commerce interfaces.",
    images: ["/images/projects/brew-and-bean/hero.webp"],
  },
};

export default function BrewAndBeanCaseStudyPage() {
  const { caseStudy } = BREW_AND_BEAN_PROJECT;

  return (
    <article className="bg-background pb-24 pt-24 text-foreground sm:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-accent" />
            <span>Back to All Projects</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            CASE STUDY {BREW_AND_BEAN_PROJECT.number} /{" "}
            {BREW_AND_BEAN_PROJECT.year}
          </span>
        </div>

        {/* Hero Title & Metadata */}
        <header className="border-b border-border py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {BREW_AND_BEAN_PROJECT.projectType} • {BREW_AND_BEAN_PROJECT.year}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,6.4vw,5.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            {BREW_AND_BEAN_PROJECT.shortTitle}
          </h1>
          <p className="mt-3 font-display text-lg font-medium uppercase tracking-[0.04em] text-accent sm:text-2xl">
            {BREW_AND_BEAN_PROJECT.heroTaglineLines.join(" ")}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-xl">
            {BREW_AND_BEAN_PROJECT.summary}{" "}
            {BREW_AND_BEAN_PROJECT.extendedDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {BREW_AND_BEAN_PROJECT.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-4 max-w-3xl font-mono text-[11px] leading-relaxed text-muted">
            {BREW_AND_BEAN_PROJECT.verifiedStackNote}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Year
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {BREW_AND_BEAN_PROJECT.year}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Project Type
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {BREW_AND_BEAN_PROJECT.projectType}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Category
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {BREW_AND_BEAN_PROJECT.category}
              </p>
            </div>
            <div className="flex items-start lg:justify-end">
              <a
                href={BREW_AND_BEAN_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground"
              >
                <span>Visit BREW &amp; BEAN</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Original Landing Page Hero Screenshot */}
          <div className="mt-12 overflow-hidden border border-border bg-surface">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={BREW_AND_BEAN_PROJECT.coverImage}
                alt="BREW & BEAN landing page featuring artisanal coffee hero and Quick Add card"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1344px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </header>

        {/* Project Overview, Design Challenge & Proposed Solution */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              01 / PROJECT OVERVIEW
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Artisanal Digital Storefront
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {BREW_AND_BEAN_PROJECT.overviewDescription}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 / DESIGN CHALLENGE
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Balancing Craft &amp; Usability
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.designChallenge}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              03 / PROPOSED SOLUTION
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Editorial Coffee Commerce
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* Visual Identity & Design System (Scoped Inside Case Study) */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              04 / VISUAL IDENTITY &amp; DESIGN SYSTEM
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              Original Roastery Palette &amp; Typography
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Colour values and typefaces observed directly in the deployed BREW
              &amp; BEAN storefront styling, showcased here without altering the
              global portfolio palette.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {caseStudy.visualIdentity.swatches.map((swatch) => (
              <div
                key={swatch.hex}
                className="border border-border bg-surface/65 p-4"
              >
                <div
                  className="h-20 w-full border border-foreground/15"
                  style={{ backgroundColor: swatch.hex }}
                />
                <p className="mt-3 font-mono text-xs font-medium tracking-[0.14em] text-accent">
                  {swatch.hex}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-foreground">
                  {swatch.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {swatch.usage}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {caseStudy.visualIdentity.typography.map((typeface) => (
                <div
                  key={typeface.family}
                  className="border border-border bg-surface/40 p-6"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {typeface.role}
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold text-foreground">
                    {typeface.family}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {typeface.style}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-border bg-background p-6 lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                BRAND SYSTEM CHARACTERISTICS
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {caseStudy.visualIdentity.characteristics.map((trait) => (
                  <span
                    key={trait}
                    className="border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-foreground/90"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* User Experience Workflow */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              05 / USER EXPERIENCE WORKFLOW
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              Intended Storefront Journey
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Interactive discovery flow guiding visitors from editorial brand
              storytelling into menu filtering, Quick Add actions, and the
              shopping bag interface (order records use Supabase bag/order state
              without an external payment gateway).
            </p>
          </div>
          <BrewJourneyDiagram />
        </section>

        {/* Five Alternating Feature Showcases */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            06 / FEATURE SHOWCASE
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Storefront Sections &amp; Interactions
          </h2>
          <AlternatingFeatureShowcases />
        </section>

        {/* Key Features Summary Grid */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            07 / IMPLEMENTED INTERFACES
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Key Storefront Features
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {BREW_AND_BEAN_PROJECT.features.map((feature, index) => (
              <div
                key={feature.name}
                className="bg-background p-6 transition-colors duration-300 hover:bg-surface sm:p-7"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {feature.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground/80">
                  {feature.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Screenshot Gallery */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                08 / INTERACTIVE SCREENSHOT GALLERY
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
                Storefront Captures in Detail
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              Original captures from the deployed BREW &amp; BEAN storefront.
              Click any preview to open the full-screen lightbox with keyboard
              and swipe controls.
            </p>
          </div>
          <ProjectGallery screenshots={BREW_AND_BEAN_PROJECT.screenshots} />
        </section>

        {/* Learning Outcomes & Future Improvements */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              09 / LEARNING OUTCOMES
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Web Design &amp; Storefront Takeaways
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.learningOutcomes.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              10 / FUTURE IMPROVEMENTS
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Potential Future Enhancements
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.futureImprovements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Case Study Footer Navigation */}
        <footer className="pt-12">
          <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 md:grid-cols-2">
            <Link
              href={`/projects/${QUERYTRAIL_PROJECT.slug}`}
              className="group border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/50 hover:bg-surface sm:p-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                PREVIOUS PROJECT
              </span>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                  {QUERYTRAIL_PROJECT.fullTitle}
                </p>
                <ArrowLeft className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-x-1" />
              </div>
            </Link>

            <Link
              href={`/projects/${NEXUS_PROJECT.slug}`}
              className="group border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/50 hover:bg-surface sm:p-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                FIRST PROJECT
              </span>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                  {NEXUS_PROJECT.fullTitle}
                </p>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-accent" />
              <span>Back to All Projects</span>
            </Link>

            <a
              href={BREW_AND_BEAN_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-300 hover:bg-foreground"
            >
              <span>Visit BREW &amp; BEAN</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
