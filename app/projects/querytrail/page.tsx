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
  AnimatedPipelineDiagram,
  DemonstrationMetrics,
  InteractiveEtlSection,
} from "@/components/QueryTrailShowcase";

export const metadata: Metadata = {
  title: {
    absolute: "QueryTrail — Data Engineering Project | Karthikeyan R.",
  },
  description:
    "Explore QueryTrail, an e-commerce data engineering and analytics project by Karthikeyan R., featuring CSV ingestion, ETL processing, SQLite, SQL exploration and interactive analytics.",
};

export default function QueryTrailCaseStudyPage() {
  const { caseStudy } = QUERYTRAIL_PROJECT;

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
            CASE STUDY {QUERYTRAIL_PROJECT.number} / {QUERYTRAIL_PROJECT.year}
          </span>
        </div>

        {/* Hero Title & Metadata */}
        <header className="border-b border-border py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {QUERYTRAIL_PROJECT.projectType} • {QUERYTRAIL_PROJECT.year}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.25rem,6.4vw,5.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            {QUERYTRAIL_PROJECT.shortTitle}
          </h1>
          <p className="mt-3 font-display text-lg font-medium uppercase tracking-[0.04em] text-accent sm:text-2xl">
            {QUERYTRAIL_PROJECT.heroTaglineLines.join(" ")}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-xl">
            {QUERYTRAIL_PROJECT.summary} {QUERYTRAIL_PROJECT.extendedDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {QUERYTRAIL_PROJECT.technologies.map((tech) => (
              <span
                key={tech}
                className="border border-border bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Year
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {QUERYTRAIL_PROJECT.year}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Project Type
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {QUERYTRAIL_PROJECT.projectType}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Category
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {QUERYTRAIL_PROJECT.category}
              </p>
            </div>
            <div className="flex items-start lg:justify-end">
              <a
                href={QUERYTRAIL_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Hero Dashboard Overview Image */}
          <div className="mt-12 overflow-hidden border border-border bg-surface">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={QUERYTRAIL_PROJECT.coverImage}
                alt="QueryTrail dashboard overview presenting sales KPIs, revenue trends, and category share"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1344px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </header>

        {/* Project Overview, Problem Statement & Proposed Solution */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              01 / PROJECT OVERVIEW
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Unified Data Workspace
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {QUERYTRAIL_PROJECT.overviewDescription}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 / PROBLEM STATEMENT
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Unclean Raw Datasets
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              03 / PROPOSED SOLUTION
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
              Structured ETL Pipeline
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* Data Engineering Architecture Diagram */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            04 / DATA ENGINEERING ARCHITECTURE
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            End-to-End Pipeline Flow
          </h2>
          <AnimatedPipelineDiagram />
        </section>

        {/* Interactive ETL Workflow Section */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            05 / ETL WORKFLOW
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Extract, Transform &amp; Load
          </h2>
          <InteractiveEtlSection />
        </section>

        {/* Sample Dataset Demonstration Results */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              06 / PROJECT DEMONSTRATION RESULTS
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              Sample Dataset Processing &amp; Analytics Output
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              {caseStudy.demoResults.disclaimer}
            </p>
          </div>
          <DemonstrationMetrics />
        </section>

        {/* Key Features Matrix */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            07 / WORKSPACE CAPABILITIES
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Key Platform Features
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {QUERYTRAIL_PROJECT.features.map((feature, index) => (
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
                Workspace Stages in Detail
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              Original workspace captures from QueryTrail. Click to open
              full-screen lightbox with keyboard arrows and mobile swipe.
            </p>
          </div>
          <ProjectGallery screenshots={QUERYTRAIL_PROJECT.screenshots} />
        </section>

        {/* Learning Outcomes & Future Improvements */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              09 / LEARNING OUTCOMES
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Data Engineering Foundations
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
              href={`/projects/${NEXUS_PROJECT.slug}`}
              className="group border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/50 hover:bg-surface sm:p-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                PREVIOUS PROJECT
              </span>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                  {NEXUS_PROJECT.fullTitle}
                </p>
                <ArrowLeft className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-x-1" />
              </div>
            </Link>

            <Link
              href={`/projects/${BREW_AND_BEAN_PROJECT.slug}`}
              className="group border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-accent/50 hover:bg-surface sm:p-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                NEXT PROJECT
              </span>
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="font-display text-xl font-semibold text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                  {BREW_AND_BEAN_PROJECT.fullTitle}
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
              href={QUERYTRAIL_PROJECT.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-300 hover:bg-foreground"
            >
              <span>Visit QueryTrail</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
