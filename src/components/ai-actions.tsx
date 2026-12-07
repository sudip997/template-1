"use client";

/**
 * AIActionRadial
 * ---------------
 * A central "AI is thinking" orb that fans out into suggestion pills,
 * connected by two drawn-on curves. Built with Tailwind + shadcn tokens,
 * animated with Motion (`motion/react`), icon from lucide-react.
 *
 * Install (if you don't have them yet):
 *   npm i motion lucide-react
 *   npx shadcn@latest add badge   // optional, only if you want <Badge/> instead of the custom pill
 *
 * Usage:
 *   import { AIActionRadial } from "@/components/ai-action-radial";
 *   <AIActionRadial />
 */

import { useState } from "react";
import { useReducedMotion, motion, type Variants } from "motion/react";
// import { Sparkle } from "lucide-react";
import { IconSparkle } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Suggestion = {
  id: string;
  label: string;
  highlighted?: boolean;
  rotate: number; // deg, scatter feel
  y: number; // px, row jitter
};

const TOP_ROW: Suggestion[] = [
  { id: "pricing", label: "Raise pricing tier", rotate: -6, y: 6 },
  {
    id: "onboarding",
    label: "Optimize onboarding flow",
    highlighted: true,
    rotate: 0,
    y: -6,
  },
  { id: "premium", label: "Test premium model", rotate: 5, y: 10 },
  { id: "churn", label: "Fix churn spike", rotate: 9, y: -2 },
];

const BOTTOM_ROW: Suggestion[] = [
  { id: "retention", label: "Target high-retention users", rotate: -4, y: 0 },
  { id: "adoption", label: "Improve feature adoption", rotate: 2, y: 4 },
  { id: "prompt", label: "Refine upgrade prompt", rotate: 6, y: -2 },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.09,
    },
  },
};

const pillVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22 },
  },
};

function Pill({
  s,
  active,
  onSelect,
}: {
  s: Suggestion;
  active: boolean;
  onSelect: () => void;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      variants={pillVariants}
      style={{ rotate: s.rotate, y: s.y }}
      whileHover={{ scale: 1.05, rotate: 0, y: 0 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium shadow-sm",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        active
          ? "border-blue-200 bg-blue-50 text-blue-600 focus-visible:ring-blue-400 dark:border-blue-400/30 dark:bg-blue-500/15 dark:text-blue-300"
          : "border-border bg-card text-foreground/75 hover:text-foreground focus-visible:ring-ring",
      )}
    >
      {active && !reduceMotion && (
        <motion.span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-blue-400/25 blur-md"
          animate={{ opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
      <span className="relative">{s.label}</span>
    </motion.button>
  );
}

export function AIActions() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>("onboarding");

  return (
    <div className="relative mx-auto flex w-full flex-col items-center gap-10 px-6 mb-15 sm:px-10">
      {/* connecting bracket + orb */}
      <div className="relative flex h-28 w-full items-end justify-center">
        {/* <svg
          viewBox="0 0 320 120"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <motion.path
            d="M 60 118 C 60 40, 60 80, 96 80 L 224 80 C 260 80, 260 40, 260 118"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="text-border"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: "easeInOut", delay: 0.15 }}
          />
          {/* endpoint dots 
          {[60, 260].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy={118}
              r={3.5}
              className="fill-blue-400"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 1.1 + i * 0.1,
                type: "spring",
                stiffness: 400,
                damping: 15,
              }}
            />
          ))}
        </svg> */}

        {/* orb */}
        <motion.div
          className="relative z-10 flex h-18 w-18 items-center justify-center rounded-full bg-white shadow-[0_8px_30px_rgba(59,130,246,0.25)] ring-1 ring-black/5 dark:bg-neutral-900"
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-full bg-blue-400/20 blur-xl"
            animate={
              reduceMotion
                ? undefined
                : { scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <IconSparkle
              className="h-9 w-9 fill-blue-500 text-blue-500"
              strokeWidth={1}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* suggestion pills */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className="flex w-full flex-col items-center gap-4"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          {TOP_ROW.map((s) => (
            <div key={s.id} className="relative">
              <Pill
                s={s}
                active={activeId === s.id}
                onSelect={() => setActiveId(s.id)}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {BOTTOM_ROW.map((s) => (
            <div key={s.id} className="relative">
              <Pill
                s={s}
                active={activeId === s.id}
                onSelect={() => setActiveId(s.id)}
              />
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
