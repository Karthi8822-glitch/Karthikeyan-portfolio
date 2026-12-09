"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
} from "lucide-react";
import { CONTACT_CONTENT, SITE_INFO } from "@/data/portfolio";
import { AnimatedText, Magnetic } from "@/components/AnimatedText";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: SITE_INFO.timezone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("Asia/Kolkata");
      }
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      className="flex min-h-[90svh] flex-col justify-between border-b border-border bg-background py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        <div>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            <span className="text-accent">{CONTACT_CONTENT.sectionLabel}</span>
            <span>
              {SITE_INFO.shortLocation} •{" "}
              <span className="tabular-nums text-accent">
                {localTime || "IST"}
              </span>
            </span>
          </div>

          <AnimatedText
            as="h2"
            lines={CONTACT_CONTENT.headingLines}
            className="font-display text-[clamp(1.75rem,5.5vw,5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-foreground"
          />

          <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-foreground/85 sm:text-lg md:text-[1.15rem] md:leading-[1.7]">
            {CONTACT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Quick Links Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-5 font-mono text-xs uppercase tracking-[0.16em] text-foreground">
            <a href={SITE_INFO.phoneHref} className="editorial-link">
              <Phone className="h-3.5 w-3.5 text-accent" />
              <span>Call Me</span>
            </a>
            <span aria-hidden="true" className="text-muted">
              |
            </span>
            <a
              href={SITE_INFO.resumePath}
              download="Karthikeyan-Resume.pdf"
              className="editorial-link"
            >
              <Download className="h-3.5 w-3.5 text-accent" />
              <span>Download Resume</span>
            </a>
            <span aria-hidden="true" className="text-muted">
              |
            </span>
            <a
              href={SITE_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </a>
            <span aria-hidden="true" className="text-muted">
              |
            </span>
            <a
              href={SITE_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
            </a>
          </div>
        </div>

        {/* GET IN TOUCH Block */}
        <div className="mt-16 flex flex-col justify-between gap-8 pt-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {CONTACT_CONTENT.ctaLabel}
            </p>
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="editorial-link mt-3 font-display text-[clamp(1.05rem,3vw,1.875rem)] font-semibold tracking-[-0.02em] text-foreground"
            >
              {SITE_INFO.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-background transition-colors duration-300 hover:bg-foreground focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Mail className="h-4 w-4" />
                <span>{CONTACT_CONTENT.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 rounded-full border border-foreground/20 bg-surface px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent" />
                    <span className="text-accent">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-accent" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </Magnetic>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-accent" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
