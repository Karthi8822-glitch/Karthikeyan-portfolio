"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { QUERYTRAIL_PROJECT } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export function AnimatedPipelineDiagram() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stages = QUERYTRAIL_PROJECT.caseStudy.pipelineStages;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-pipeline-node]",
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
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((stage, index) => {
          const isLast = index === stages.length - 1;
          return (
            <div
              key={stage}
              data-pipeline-node
              className="group relative flex flex-col justify-between border border-border bg-surface/65 p-5 transition-colors duration-300 hover:border-accent/55 hover:bg-surface"
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                <span className="text-accent">
                  STAGE {String(index + 1).padStart(2, "0")}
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

export function InteractiveEtlSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const steps = QUERYTRAIL_PROJECT.caseStudy.etlWorkflow;
  const etlShot = QUERYTRAIL_PROJECT.screenshots[3];

  return (
    <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        {steps.map((step, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={step.stage}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              aria-pressed={active}
              className={`w-full border p-6 text-left transition-all duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active
                  ? "border-accent bg-surface"
                  : "border-border bg-background hover:border-accent/40 hover:bg-surface/45"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-accent">
                  0{idx + 1} · {step.stage}
                </span>
                <span className="text-muted">{step.subtitle}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85 sm:text-base">
                {step.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div className="overflow-hidden border border-border bg-surface">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={etlShot.src}
              alt={etlShot.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="text-accent">
              ACTIVE STAGE: {steps[activeIndex].stage}
            </span>
            <span>{etlShot.category}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function useCountUp(target: number, decimals = 0, active = false) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!active) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let raf = 0;
    const duration = 900;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setValue(
        decimals > 0
          ? Number(current.toFixed(decimals))
          : Math.round(current)
      );
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, decimals, target]);

  return value;
}

export function DemonstrationMetrics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [triggered, setTriggered] = useState(false);
  const { pipeline, analytics } = QUERYTRAIL_PROJECT.caseStudy.demoResults;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 82%",
      once: true,
      onEnter: () => setTriggered(true),
    });

    return () => trigger.kill();
  }, []);

  const rawCount = useCountUp(pipeline.rawRecords, 0, triggered);
  const loadedCount = useCountUp(pipeline.loadedRecords, 0, triggered);
  const dupCount = useCountUp(pipeline.duplicateRecords, 0, triggered);
  const rejectedCount = useCountUp(pipeline.rejectedRecords, 0, triggered);
  const pctCount = useCountUp(pipeline.loadedPercentage, 1, triggered);

  const revCount = useCountUp(analytics[0].value, 0, triggered);
  const orderCount = useCountUp(analytics[1].value, 0, triggered);
  const custCount = useCountUp(analytics[2].value, 0, triggered);
  const prodCount = useCountUp(analytics[3].value, 0, triggered);

  const pipelineCards = [
    { label: "Raw Records", display: rawCount.toLocaleString("en-US") },
    {
      label: "Successfully Loaded",
      display: loadedCount.toLocaleString("en-US"),
    },
    { label: "Duplicate Records Removed", display: String(dupCount) },
    { label: "Rejected Records", display: String(rejectedCount) },
    { label: "Load Success Rate", display: `${pctCount.toFixed(1)}%` },
  ];

  const analyticsCards = [
    { label: "Total Revenue", display: `₹${revCount.toLocaleString("en-IN")}` },
    { label: "Total Orders", display: orderCount.toLocaleString("en-US") },
    { label: "Total Customers", display: custCount.toLocaleString("en-US") },
    { label: "Total Products", display: String(prodCount) },
  ];

  return (
    <div ref={sectionRef} className="mt-10 space-y-10">
      {/* ETL Record Processing Breakdown */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-px border border-border bg-foreground/10 sm:grid-cols-3 lg:grid-cols-5">
          {pipelineCards.map((item) => (
            <div key={item.label} className="bg-background p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {item.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tabular-nums text-foreground sm:text-3xl">
                {item.display}
              </p>
            </div>
          ))}
        </div>

        {/* Minimal Data-Processing Distribution Bar */}
        <div className="border border-border bg-surface/50 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className="text-accent">
              SAMPLE PIPELINE RUN • ECOMMERCE_SAMPLE.CSV
            </span>
            <span className="tabular-nums text-foreground">
              984 LOADED (98.4%) · 16 DUPLICATES (1.6%) · 0 REJECTED (0%)
            </span>
          </div>
          <div className="mt-4 flex h-2 w-full overflow-hidden bg-background">
            <div
              className="h-full bg-accent transition-all duration-700"
              style={{ width: triggered ? "98.4%" : "0%" }}
              title="98.4% Successfully Loaded"
            />
            <div
              className="h-full bg-muted transition-all duration-700"
              style={{ width: triggered ? "1.6%" : "0%" }}
              title="1.6% Duplicates Removed"
            />
          </div>
        </div>
      </div>

      {/* Analytics Dashboard Sample KPIs */}
      <div>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">
          SAMPLE ANALYTICS DASHBOARD METRICS
        </p>
        <div className="grid grid-cols-2 gap-px border border-border bg-foreground/10 lg:grid-cols-4">
          {analyticsCards.map((card) => (
            <div key={card.label} className="bg-surface/65 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {card.label}
              </p>
              <p className="mt-2 font-display text-3xl font-bold tabular-nums text-foreground sm:text-4xl">
                {card.display}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
