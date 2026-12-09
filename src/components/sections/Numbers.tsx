"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Container } from "../Container";
import { Heading } from "../Heading";
import { Description } from "../Description";
import { RollingNumber } from "../rolling-number";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

type Stat = {
  /** Whole number that the digits roll to. */
  value: number;
  /** Shown after the number, e.g. "k+", "%", " min". */
  suffix?: string;
  label: string;
  description: string;
};

const stats: Stat[] = [
  {
    value: 12,
    suffix: "k+",
    label: "Teams on board",
    description: "Founders and product teams shipping with us every week.",
  },
  {
    value: 40,
    suffix: "M+",
    label: "Events processed daily",
    description: "Reliable at scale, from your first user to your millionth.",
  },
  {
    value: 98,
    suffix: "%",
    label: "Customer satisfaction",
    description: "Based on post-onboarding surveys from active accounts.",
  },
  {
    value: 5,
    suffix: " min",
    label: "Average setup time",
    description: "From sign-up to your first live page, no engineers needed.",
  },
];

// Divider classes per cell: 2x2 grid on mobile, 4 across from lg up.
const cellBorders = [
  "border-b border-r lg:border-b-0",
  "border-b lg:border-b-0 lg:border-r",
  "border-r",
  "",
];

function StatCell({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = usePrefersReducedMotion();
  const shown = inView || reduceMotion;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
      className={cn(
        "border-gray-200/80 px-6 py-8 dark:border-gray-800 sm:px-8 sm:py-10",
        cellBorders[index],
      )}
    >
      <div className="flex items-baseline">
        <RollingNumber
          value={shown ? stat.value : 0}
          srValue={stat.value}
          minDigits={String(stat.value).length}
          className="text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl"
        />
        {stat.suffix && (
          <span className="whitespace-pre text-2xl font-semibold text-primeblue sm:text-3xl">
            {stat.suffix}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm font-medium text-neutral-900 dark:text-neutral-100">
        {stat.label}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
        {stat.description}
      </p>
    </motion.div>
  );
}

export function Numbers() {
  return (
    <section id="numbers" className="scroll-mt-20 py-14 sm:py-20">
      <Container>
        <div className="mb-12 text-center">
          <Heading>Numbers that back the promise</Heading>
          <Description>
            A snapshot of how teams use the platform to launch faster and stay
            reliable.
          </Description>
        </div>

        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-gray-200/80 dark:border-gray-800 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCell key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
