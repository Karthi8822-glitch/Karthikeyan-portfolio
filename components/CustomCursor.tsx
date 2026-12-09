"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button, [role='button']");

      const el = cursorRef.current;
      const label = labelRef.current;
      if (!el || !label) return;

      el.style.opacity = "1";

      if (cursorZone?.dataset.cursor) {
        el.dataset.mode = "label";
        label.textContent = cursorZone.dataset.cursor;
      } else if (interactive) {
        el.dataset.mode = "active";
        label.textContent = "";
      } else {
        el.dataset.mode = "idle";
        label.textContent = "";
      }
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.2;
      currentY += (mouseY - currentY) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-mode="idle"
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-2.5 -mt-2.5 opacity-0 transition-opacity duration-200 will-change-transform [&[data-mode='active']>div]:h-9 [&[data-mode='active']>div]:w-9 [&[data-mode='active']>div]:-ml-2 [&[data-mode='active']>div]:-mt-2 [&[data-mode='active']>div]:border-accent [&[data-mode='active']>div]:bg-accent/15 [&[data-mode='label']>div]:h-14 [&[data-mode='label']>div]:w-14 [&[data-mode='label']>div]:-ml-4 [&[data-mode='label']>div]:-mt-4 [&[data-mode='label']>div]:border-accent [&[data-mode='label']>div]:bg-accent [&[data-mode='label']>div]:text-background"
    >
      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-accent/55 bg-transparent backdrop-invert-[0.04] transition-all duration-200 ease-out">
        <span
          ref={labelRef}
          className="font-mono text-[9px] font-medium uppercase tracking-widest"
        />
      </div>
    </div>
  );
}
