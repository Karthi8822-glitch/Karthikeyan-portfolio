import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { NEXUS_PROJECT, QUERYTRAIL_PROJECT } from "@/data/projects";
import ProjectGallery from "@/components/ProjectGallery";

export const metadata: Metadata = {
  title: "NEXUS — AI-Based Smart Blind Stick Case Study",
  description:
    "Academic assistive technology case study combining ESP32 obstacle detection, directional alerts, GPS/GSM SOS communication, exploratory AI vision, and a Supabase telemetry dashboard.",
};

export default function NexusCaseStudyPage() {
  const { caseStudy } = NEXUS_PROJECT;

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
            <span>Back to Selected Work</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            CASE STUDY {NEXUS_PROJECT.number} / {NEXUS_PROJECT.year}
          </span>
        </div>

        {/* Hero Title & Metadata */}
        <header className="border-b border-border py-12 sm:py-16">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {NEXUS_PROJECT.academicContext}
          </p>
          <h1 className="mt-4 max-w-5xl font-display text-[clamp(1.85rem,5.8vw,5.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            {NEXUS_PROJECT.fullTitle}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/85 sm:text-xl">
            {NEXUS_PROJECT.summary} {NEXUS_PROJECT.extendedDescription}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Academic Stage
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {NEXUS_PROJECT.year}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Category
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                {NEXUS_PROJECT.category}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Hardware &amp; Data Stack
              </p>
              <p className="mt-1.5 text-sm font-medium text-foreground">
                ESP32, Ultrasonic, GPS/GSM, Supabase
              </p>
            </div>
            <div className="flex items-start lg:justify-end">
              <a
                href={NEXUS_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-foreground"
              >
                <span>Open Live Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </header>

        {/* Visual Evidence Gallery */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                01 / VISUAL EVIDENCE
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
                Interface &amp; Telemetry Screenshots
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted sm:text-sm">
              Captured directly from the live NEXUS web interface. Click any
              main preview to inspect full screen.
            </p>
          </div>
          <ProjectGallery screenshots={NEXUS_PROJECT.screenshots} />
        </section>

        {/* Problem Statement & Proposed Solution */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              02 / PROBLEM STATEMENT
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Closing the Awareness Gap
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.problemStatement}
            </p>
          </div>

          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              03 / PROPOSED SOLUTION
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Multi-Modal Assistive Architecture
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.proposedSolution}
            </p>
          </div>
        </section>

        {/* Hardware & System Subsystems */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            04 / HARDWARE &amp; SYSTEM ARCHITECTURE
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Directional Sensing, Feedback, SOS &amp; Telemetry
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px border border-border bg-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {caseStudy.hardwareArchitecture.map((item) => (
              <div
                key={item.module}
                className="bg-background p-6 transition-colors duration-300 hover:bg-surface sm:p-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {item.module}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {item.component}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {item.role}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Transparent Scope Distinction */}
        <section className="border-b border-border py-14 sm:py-20">
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              05 / TRANSPARENCY &amp; SCOPE
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
              Prototype vs. Simulated vs. Proposed AI Scope
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              To maintain engineering clarity, working hardware features are
              explicitly separated from simulated dashboard states and proposed
              AI vision extensions. Demo telemetry values in screenshots do not
              represent independently verified accuracy, latency, or safety
              benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {caseStudy.featureDistinction.map((group) => (
              <div
                key={group.tag}
                className="flex flex-col justify-between border border-border bg-surface/75 p-6 sm:p-8"
              >
                <div>
                  <span className="inline-block border border-accent/40 bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {group.tag}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>
                  <ul className="mt-6 space-y-3 text-sm leading-relaxed text-foreground/90">
                    {group.items.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Challenges */}
        <section className="border-b border-border py-14 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            06 / TECHNICAL CHALLENGES
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-4xl">
            Real-World Engineering Constraints
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {caseStudy.technicalChallenges.map((challenge, i) => (
              <div
                key={challenge.title}
                className="border border-border bg-surface/40 p-6 transition-colors duration-300 hover:border-accent/40 sm:p-8"
              >
                <span className="font-mono text-xs tracking-[0.2em] text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {challenge.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                  {challenge.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Outcomes & Future Improvements */}
        <section className="grid grid-cols-1 gap-10 border-b border-border py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              07 / LEARNING OUTCOMES
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Key Engineering Takeaways
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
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
              08 / FUTURE IMPROVEMENTS
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              Next Iteration Roadmap
            </h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-foreground/85 sm:text-base">
              {caseStudy.futureImprovements.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom Case Study Footer Nav */}
        <div className="flex flex-col items-start justify-between gap-6 pt-12 sm:flex-row sm:items-center">
          <a
            href={NEXUS_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-surface px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-background"
          >
            <span>Visit Live Project</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <Link
            href={`/projects/${QUERYTRAIL_PROJECT.slug}`}
            className="group inline-flex items-center gap-3 font-display text-xl font-semibold text-foreground transition-colors hover:text-accent sm:text-2xl"
          >
            <span>Next Project: {QUERYTRAIL_PROJECT.shortTitle}</span>
            <ArrowUpRight className="h-5 w-5 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
