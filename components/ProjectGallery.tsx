"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryProps {
  screenshots: readonly ProjectScreenshot[];
  initialIndex?: number;
}

export default function ProjectGallery({
  screenshots,
  initialIndex = 0,
}: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activePreview, setActivePreview] = useState<number>(initialIndex);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % screenshots.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, screenshots.length]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (
    e: TouchEvent,
    onPrev: () => void,
    onNext: () => void
  ) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) onNext();
    else onPrev();
  };

  const currentShot = screenshots[activePreview] ?? screenshots[0];

  return (
    <div className="space-y-4">
      {/* Main Interactive Frame */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={(e) =>
          handleTouchEnd(
            e,
            () =>
              setActivePreview(
                (activePreview - 1 + screenshots.length) % screenshots.length
              ),
            () => setActivePreview((activePreview + 1) % screenshots.length)
          )
        }
        className="group relative overflow-hidden border border-border bg-surface transition-colors duration-300 hover:border-accent/50"
      >
        <button
          type="button"
          onClick={() => setLightboxIndex(activePreview)}
          aria-label={`Open full-screen preview of ${currentShot.title}`}
          data-cursor="ZOOM"
          className="relative block aspect-[16/9] w-full overflow-hidden text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src={currentShot.src}
            alt={currentShot.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/65 to-transparent p-4 pt-12 sm:p-6 sm:pt-14">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                {currentShot.category}
              </span>
              <p className="mt-1 font-display text-base font-medium text-foreground sm:text-lg">
                {currentShot.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-background/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              <Expand className="h-3 w-3" />
              <span className="hidden sm:inline">Expand</span>
            </span>
          </div>
        </button>
      </div>

      {/* Caption */}
      <p className="text-sm leading-relaxed text-muted">
        {currentShot.caption}
      </p>

      {/* Thumbnail Switcher Strip */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {screenshots.map((shot, idx) => {
          const isSelected = idx === activePreview;
          return (
            <button
              key={shot.id}
              type="button"
              onClick={() => setActivePreview(idx)}
              aria-pressed={isSelected}
              className={`group relative overflow-hidden border text-left transition-all focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isSelected
                  ? "border-accent bg-surface"
                  : "border-border bg-surface/50 opacity-70 hover:border-accent/40 hover:opacity-100"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, 18vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-2">
                <p
                  className={`truncate font-mono text-[10px] uppercase tracking-[0.12em] ${
                    isSelected ? "text-accent" : "text-foreground/85"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} · {shot.category}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Project screenshot lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-background/95 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              className="flex items-center justify-between border-b border-border pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(screenshots.length).padStart(2, "0")} —{" "}
                  {screenshots[lightboxIndex].category}
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-foreground">
                  {screenshots[lightboxIndex].title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-surface text-foreground transition-colors hover:bg-accent hover:text-background"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative my-auto flex max-h-[72vh] w-full items-center justify-center py-4"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchEnd={(e) =>
                handleTouchEnd(
                  e,
                  () =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + screenshots.length) %
                        screenshots.length
                    ),
                  () =>
                    setLightboxIndex((lightboxIndex + 1) % screenshots.length)
                )
              }
            >
              <div className="relative aspect-[16/9] w-full max-w-6xl overflow-hidden border border-border bg-surface">
                <Image
                  src={screenshots[lightboxIndex].src}
                  alt={screenshots[lightboxIndex].alt}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>
            </div>

            <div
              className="flex flex-col items-start justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="max-w-2xl text-xs leading-relaxed text-foreground/80 sm:text-sm">
                {screenshots[lightboxIndex].caption}
              </p>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + screenshots.length) %
                        screenshots.length
                    )
                  }
                  aria-label="Previous screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-background"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % screenshots.length)
                  }
                  aria-label="Next screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-background"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
