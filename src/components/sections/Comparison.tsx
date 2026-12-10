"use client";

import { motion } from "motion/react";
import { IconCheck, IconX } from "@tabler/icons-react";
import { Container } from "../Container";
import { Heading } from "../Heading";
import { Description } from "../Description";
import { cn } from "@/lib/utils";

type Row = {
  topic: string;
  before: string;
  after: string;
};

const rows: Row[] = [
  {
    topic: "Launch time",
    before: "Weeks of design and development",
    after: "A live page in an afternoon",
  },
  {
    topic: "Cost",
    before: "Thousands for an agency or freelancer",
    after: "One flat price, no surprise invoices",
  },
  {
    topic: "Updates",
    before: "Every change waits on a developer",
    after: "Edit copy and sections yourself, anytime",
  },
  {
    topic: "Design",
    before: "Inconsistent layouts from page to page",
    after: "Polished, consistent sections out of the box",
  },
  {
    topic: "Performance",
    before: "Slow pages and manual SEO fixes",
    after: "Fast by default, SEO-ready from day one",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function ComparisonCard({
  side,
  delay,
}: {
  side: "before" | "after";
  delay: number;
}) {
  const isAfter = side === "after";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease }}
      className={cn(
        "rounded-2xl border border-neutral-200 p-8 dark:border-neutral-800",
        isAfter
          ? "bg-[oklch(0.985_0.012_264)] dark:bg-[oklch(0.22_0.03_264)]"
          : "bg-white dark:bg-neutral-900",
      )}
    >
      <div className="mb-5 flex h-7 items-center gap-3">
        <h4
          className={cn(
            "text-lg font-semibold",
            isAfter
              ? "text-neutral-900 dark:text-white"
              : "text-neutral-600 dark:text-neutral-400",
          )}
        >
          {isAfter ? "The new way" : "The old way"}
        </h4>
        {isAfter && (
          <span className="rounded-2xl bg-blue-100 px-3 py-1 text-xs font-medium text-blue-600 dark:bg-blue-900/50 dark:text-blue-300">
            Recommended
          </span>
        )}
      </div>

      <ul>
        {rows.map((row, i) => (
          <motion.li
            key={row.topic}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: delay + 0.15 + i * 0.06, ease }}
            className="flex min-h-[84px] items-center gap-3 border-t border-neutral-200/80 py-4 dark:border-neutral-800"
          >
            <span
              aria-hidden
              className={cn(
                "flex size-[22px] shrink-0 items-center justify-center rounded-full",
                isAfter
                  ? "bg-primeblue/10 text-primeblue dark:bg-primeblue/25 dark:text-blue-300"
                  : "bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",
              )}
            >
              {isAfter ? (
                <IconCheck className="size-3.5" stroke={2.4} />
              ) : (
                <IconX className="size-3.5" stroke={2.4} />
              )}
            </span>
            <div>
              <p className="mb-1 text-xs font-medium uppercase leading-4 tracking-wider text-neutral-500 dark:text-neutral-400">
                {row.topic}
              </p>
              <p
                className={cn(
                  "text-[15px] leading-[22px]",
                  isAfter
                    ? "text-neutral-900 dark:text-neutral-50"
                    : "text-neutral-600 dark:text-neutral-400",
                )}
              >
                {isAfter ? row.after : row.before}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function Comparison() {
  return (
    <section id="comparison" className="scroll-mt-20 py-14 sm:py-20">
      <Container>
        <div className="mb-12 text-center">
          <Heading>Stop rebuilding what should just work</Heading>
          <Description>
            See what changes when your site is fast to launch and easy to keep
            up.
          </Description>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <ComparisonCard side="before" delay={0} />
          <ComparisonCard side="after" delay={0.15} />
        </div>
      </Container>
    </section>
  );
}
