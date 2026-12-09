"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/portfolio";

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const open = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const triggerEl = toggleBtnRef.current;

    const focusTimer = setTimeout(() => {
      const firstLink = overlayRef.current?.querySelector<HTMLElement>(
        "a, button"
      );
      firstLink?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpenPath(null);
        triggerEl?.focus();
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusables = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"
          )
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = (href: string) => {
    setOpenPath(null);
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth" });
        }, 120);
      }
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled && !open
            ? "border-b border-border bg-background/85 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="font-display text-sm font-bold tracking-[0.06em] text-foreground transition-colors hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base"
          >
            {SITE_INFO.brand.replace("®", "")}
            <span className="text-accent">®</span>
          </Link>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() =>
              setOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={open}
            aria-controls="fullscreen-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="group inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-surface/85 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-background focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <span>{open ? "CLOSE" : "MENU"}</span>
            {open ? (
              <X className="h-3.5 w-3.5 text-accent transition-all duration-300 group-hover:rotate-90 group-hover:text-background" />
            ) : (
              <Plus className="h-3.5 w-3.5 text-accent transition-all duration-300 group-hover:rotate-90 group-hover:text-background" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="fullscreen-navigation"
            ref={overlayRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.95 }}
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
            }}
            exit={{
              clipPath: "inset(0% 0% 100% 0%)",
              opacity: 0.95,
              transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-background px-5 pb-6 pt-20 text-foreground sm:px-8 sm:pt-24 lg:px-12"
          >
            <nav
              aria-label="Primary sections"
              className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center"
            >
              <ul className="divide-y divide-border border-y border-border">
                {NAV_ITEMS.map((item, idx) => {
                  const isProjectsRoute =
                    item.href === "/#projects" &&
                    pathname.startsWith("/projects");
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: 36, opacity: 0 }}
                        animate={{
                          y: 0,
                          opacity: 1,
                          transition: {
                            duration: 0.45,
                            delay: 0.12 + idx * 0.045,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => handleLinkClick(item.href)}
                          className="group flex items-baseline justify-between py-2.5 transition-colors hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-3"
                        >
                          <div className="flex items-baseline gap-4 sm:gap-8">
                            <span className="font-mono text-xs tracking-[0.2em] text-accent">
                              {item.number}
                            </span>
                            <span
                              className={`font-display text-[clamp(1.6rem,4.1vw,3.35rem)] font-bold leading-[1.02] tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-3 ${
                                isProjectsRoute
                                  ? "text-accent"
                                  : "text-foreground group-hover:text-accent"
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent sm:h-6 sm:w-6" />
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mx-auto mt-5 flex w-full max-w-[1440px] flex-col gap-3 border-t border-border pt-4 font-mono text-xs uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="editorial-link text-foreground"
                >
                  {SITE_INFO.email}
                </a>
                <a
                  href={SITE_INFO.phoneHref}
                  className="editorial-link text-muted"
                >
                  {SITE_INFO.phone}
                </a>
              </div>

              <div className="flex items-center gap-6">
                <a
                  href={SITE_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-foreground"
                >
                  LinkedIn
                </a>
                <a
                  href={SITE_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-foreground"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
