"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Add to globals.css if not already defined:
 *   :root { --primeblue: oklch(0.55 0.24 264); }
 */

type CtaSectionProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
};

export function Cta({
  title = "Launch your product page before the weekend",
  description = "Start from a finished template, swap in your copy and brand, and publish. Everything is already responsive and accessible.",
  primaryLabel = "Start free trial",
  primaryHref = "/signup",
  secondaryLabel = "Book a demo",
  secondaryHref = "/demo",
  note = "Free for 14 days. No credit card required.",
}: CtaSectionProps) {
  const reduce = useReducedMotion();

  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-b from-neutral-900 to-neutral-950 px-6 py-20 text-center ring-1 ring-white/10 sm:px-12 sm:py-28"
      >
        {/* Fine grid, faded toward the edges */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          }}
        />

        {/* The one moving element: a slow blue glow rising from the bottom */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 h-[90%] w-[130%] -translate-x-1/2 rounded-[100%] blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, var(--primeblue, oklch(0.55 0.24 264)), transparent)",
          }}
          animate={
            reduce
              ? undefined
              : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.08, 1] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Soft top highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
          {title}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-pretty text-base text-neutral-300 sm:text-lg">
          {description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={primaryHref}
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 rounded-full bg-white px-7 text-base font-medium text-neutral-950 shadow-lg shadow-black/20 transition-transform hover:bg-white/90 active:scale-[0.98]",
            )}
          >
            {primaryLabel}
          </Link>

          <Link
            href={secondaryHref}
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "h-12 rounded-full border-white/20 bg-white/5 px-7 text-base font-medium text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white",
            )}
          >
            {secondaryLabel}
          </Link>
        </div>

        <p className="mt-6 text-sm text-neutral-400">{note}</p>
      </motion.div>
    </section>
  );
}

export default Cta;
