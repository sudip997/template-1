"use client";

/**
 * CommandWindow
 * -------------
 * A macOS-style terminal window that "runs" a sequence of commands on loop —
 * built for a bento grid cell on a SaaS landing page.
 *
 * Stack: Next.js (App Router, client component) + Tailwind + Motion (motion/react)
 *
 * Install:
 *   npm install motion lucide-react
 *
 * Usage:
 *   <CommandWindow />
 *   // or with your own script:
 *   <CommandWindow
 *     title="zsh — deploy"
 *     steps={[
 *       { command: "vercel deploy --prod", output: "Deployed to production" },
 *       { command: "npm run test", output: "42 passed, 0 failed" },
 *     ]}
 *   />
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
// import { Check, Circle } from "lucide-react";
import { IconCheck, IconCircle } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type Step = {
  command: string;
  /** Line printed once the command finishes. Omit for a silent command. */
  output?: string;
  /** How long the command appears to "run" before it resolves, in ms. */
  runMs?: number;
};

type CommandWindowStep = {
  command: string;
  status: "typing" | "running" | "done";
  output?: string;
  charsShown: number;
};

const DEFAULT_STEPS: Step[] = [
  { command: "npx create-next-app@latest", output: "Project scaffolded" },
  { command: "npm install", output: "412 packages installed" },
  { command: "npm run build", output: "Build completed in 3.2s" },
  { command: "vercel deploy --prod", output: "Live at your-app.vercel.app" },
];

const TYPE_MS_PER_CHAR = 28;
const RUN_MS_DEFAULT = 900;
const PAUSE_BETWEEN_STEPS_MS = 450;
const PAUSE_BEFORE_LOOP_MS = 1800;

export default function CommandWindow({
  steps = DEFAULT_STEPS,
  title = "zsh — bento",
  className,
}: {
  steps?: Step[];
  title?: string;
  className?: string;
}) {
  const [history, setHistory] = useState<CommandWindowStep[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // The demo only runs while it is on screen, and is replaced by a static,
  // finished transcript when the visitor prefers reduced motion.
  const inView = useInView(rootRef, { amount: 0.3 });
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Reduced motion: show every step as already finished. No typing, no loop.
    // (Inside a timeout for the same reason as appendLine below.)
    if (reduceMotion) {
      timeoutRef.current = setTimeout(() => {
        setHistory(
          steps.map((s) => ({
            command: s.command,
            status: "done" as const,
            output: s.output,
            charsShown: s.command.length,
          })),
        );
      }, 0);
      return () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }

    // Off-screen: do nothing. When it scrolls back into view this effect runs
    // again and the current step starts over (see appendLine).
    if (!inView) return;

    const step = steps[stepIndex];
    let char = 0;

    // Push a fresh "typing" line for this step, then start typing it out.
    // This runs inside a timeout (not synchronously in the effect body) so
    // React doesn't flag a same-tick setState-in-effect cascade.
    // Keeping only the lines before this step makes it safe to run twice for
    // the same step, which happens when the window is paused mid-line and
    // resumed.
    const appendLine = () => {
      setHistory((prev) => [
        ...prev.slice(0, stepIndex),
        {
          command: step.command,
          status: "typing",
          output: step.output,
          charsShown: 0,
        },
      ]);
      timeoutRef.current = setTimeout(typeNext, TYPE_MS_PER_CHAR);
    };

    const typeNext = () => {
      char += 1;
      setHistory((prev) => {
        const next = [...prev];
        next[next.length - 1] = { ...next[next.length - 1], charsShown: char };
        return next;
      });

      if (char < step.command.length) {
        timeoutRef.current = setTimeout(typeNext, TYPE_MS_PER_CHAR);
      } else {
        // Typing finished — show the "running" spinner, then resolve.
        setHistory((prev) => {
          const next = [...prev];
          next[next.length - 1] = {
            ...next[next.length - 1],
            status: "running",
          };
          return next;
        });

        timeoutRef.current = setTimeout(() => {
          setHistory((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              ...next[next.length - 1],
              status: "done",
            };
            return next;
          });

          const isLastStep = stepIndex === steps.length - 1;
          timeoutRef.current = setTimeout(
            () => {
              if (isLastStep) {
                setHistory([]);
                setStepIndex(0);
              } else {
                setStepIndex((i) => i + 1);
              }
            },
            isLastStep ? PAUSE_BEFORE_LOOP_MS : PAUSE_BETWEEN_STEPS_MS,
          );
        }, step.runMs ?? RUN_MS_DEFAULT);
      }
    };

    timeoutRef.current = setTimeout(appendLine, 0);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, inView, reduceMotion]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex h-80 w-full mb-9 mt-3 flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04)_inset] dark:border-white/10 dark:bg-[#0b0b0d] dark:shadow-[0_1px_0_rgba(255,255,255,0.06)_inset]",
        className,
      )}
    >
      {/* Title bar */}
      <div className="flex shrink-0 items-center gap-1.5 border-b border-black/10 bg-black/[0.02] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.03]">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 select-none truncate text-[11px] text-black/40 dark:text-white/40">
          {title}
        </span>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-hidden p-3.5 font-mono text-[12.5px] leading-relaxed">
        <AnimatePresence initial={false} mode="popLayout">
          {history.map((line, i) => (
            <motion.div
              key={`${stepIndex}-${i}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-1.5"
            >
              <div className="flex items-start gap-1.5 text-black/85 dark:text-white/85">
                <span className="text-emerald-600 dark:text-emerald-400/80">
                  &gt;
                </span>
                <span>
                  {line.command.slice(0, line.charsShown)}
                  {line.status === "typing" && (
                    <span className="ml-px inline-block h-[1.1em] w-[6px] translate-y-[2px] animate-pulse motion-reduce:animate-none bg-black/50 align-middle dark:bg-white/60" />
                  )}
                </span>
              </div>

              {line.status !== "typing" && line.output && (
                <div className="mt-1 flex items-center gap-1.5 pl-4 text-black/45 dark:text-white/45">
                  {line.status === "running" ? (
                    <IconCircle
                      className="h-3 w-3 shrink-0 animate-spin motion-reduce:animate-none text-black/30 dark:text-white/30"
                      strokeWidth={3}
                    />
                  ) : (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      className="flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 dark:bg-emerald-500/20"
                    >
                      <IconCheck
                        className="h-2 w-2 text-emerald-600 dark:text-emerald-400"
                        strokeWidth={4}
                      />
                    </motion.span>
                  )}
                  <span>
                    {line.status === "running" ? "running…" : line.output}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
