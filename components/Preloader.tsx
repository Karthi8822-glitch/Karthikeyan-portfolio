"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_INFO } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export default function Preloader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  const shouldSkip = useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      sessionStorage.getItem("kr_preloader_seen") === "1",
    () => false
  );

  const visible = !shouldSkip && !done;

  useEffect(() => {
    if (shouldSkip) return;

    let frame = 0;
    let assetsReady = false;
    const startTime = performance.now();
    const minDuration = 950;

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        if (document.readyState === "complete") {
          resolve();
        } else {
          window.addEventListener("load", () => resolve(), { once: true });
          setTimeout(resolve, 1400);
        }
      }),
    ]).then(() => {
      assetsReady = true;
    });

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const targetRatio = Math.min(elapsed / minDuration, 1);
      const next = assetsReady
        ? Math.min(100, Math.round(targetRatio * 100))
        : Math.min(92, Math.round(targetRatio * 92));

      setProgress(next);

      if (assetsReady && elapsed >= minDuration) {
        setProgress(100);
        sessionStorage.setItem("kr_preloader_seen", "1");
        setTimeout(() => setDone(true), 220);
        return;
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [shouldSkip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[80] flex flex-col justify-between overflow-hidden bg-background px-5 py-6 text-foreground sm:px-10 sm:py-8 md:px-16"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted sm:text-[11px] sm:tracking-[0.2em]">
            <span>{SITE_INFO.shortLocation}</span>
            <span className="text-accent">{SITE_INFO.portfolioLabel}</span>
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-center text-[clamp(1.45rem,7vw,6.25rem)] font-bold tracking-[-0.04em] text-foreground"
              >
                {SITE_INFO.brand.replace("®", "")}
                <span className="text-accent">®</span>
              </motion.p>
            </div>

            <div className="mx-auto mt-8 max-w-md">
              <div className="h-[1px] w-full overflow-hidden bg-foreground/15">
                <div
                  className="h-full bg-accent transition-all duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-xs tracking-[0.18em] text-muted">
                <span>INITIALIZING</span>
                <span className="tabular-nums text-accent">
                  {String(progress).padStart(3, "0")}%
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:text-[11px] sm:tracking-[0.2em]">
            <span>{SITE_INFO.legalName}</span>
            <span>DATA ENGINEERING &amp; FULL STACK</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
