"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
// import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Heading } from "../Heading";
import { Description } from "../Description";
import { IconCheck } from "@tabler/icons-react";

type Cycle = "monthly" | "yearly";

type Tier = {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    tagline: "Ship your first product without the overhead.",
    monthly: 19,
    yearly: 15,
    features: [
      "1 project",
      "Up to 1,000 monthly visitors",
      "Community support",
      "Basic analytics",
    ],
    cta: "Start building",
  },
  {
    name: "Pro",
    tagline: "For teams past first revenue, scaling fast.",
    monthly: 49,
    yearly: 39,
    features: [
      "Unlimited projects",
      "Up to 25,000 monthly visitors",
      "Priority email support",
      "Advanced analytics",
      "Team roles & permissions",
    ],
    cta: "Get started",
    highlighted: true,
  },
  {
    name: "Scale",
    tagline: "Custom limits and support for larger teams.",
    monthly: 99,
    yearly: 79,
    features: [
      "Everything in Pro",
      "Unlimited visitors",
      "Dedicated Slack channel",
      "SSO & audit logs",
      "Custom contracts",
    ],
    cta: "Talk to sales",
  },
];

export default function PricingSection() {
  const [cycle, setCycle] = useState<Cycle>("monthly");

  return (
    <section
      id="pricing"
      className="relative w-full scroll-mt-20 overflow-hidden bg-white px-6 py-14 dark:bg-neutral-950 sm:py-20"
      style={{ ["--primeblue" as string]: "oklch(0.55 0.24 264)" }}
    >
      {/* ambient glow, single deliberate accent */}
      {/* <div
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-[0.15] blur-3xl"
        style={{ backgroundColor: "var(--primeblue)" }}
      /> */}

      <div className="relative mx-auto max-w-5xl">
        <div className="text-center mb-14">
          <Heading>Pricing that grows with you</Heading>
          <Description>
            Start free, upgrade when your product starts pulling its weight.
          </Description>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="relative inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-1.5">
            {(["monthly", "yearly"] as Cycle[]).map((option) => (
              <button
                key={option}
                onClick={() => setCycle(option)}
                className={cn(
                  "relative z-10 px-4 py-1.5 text-sm cursor-pointer font-medium rounded-full transition-colors duration-300",
                  cycle === option
                    ? "text-white"
                    : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
                )}
              >
                {cycle === option && (
                  <motion.span
                    layoutId="cycle-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primeblue"
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 40,
                      mass: 0.6,
                    }}
                  />
                )}
                <span className="relative">
                  {option === "monthly" ? "Monthly" : "Yearly"}
                  {option === "yearly" && (
                    <span
                      className={cn(
                        "ml-2 text-xs font-normal",
                        cycle === "yearly"
                          ? "text-white/80"
                          : "text-neutral-400 dark:text-neutral-500",
                      )}
                    >
                      save 20%
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                "group h-full flex flex-col rounded-2xl border p-8 transition-all duration-300 ease-out",
                tier.highlighted
                  ? "relative border-transparent shadow-[0_0_0_1.5px_var(--primeblue)]/50 md:-translate-y-3 bg-white dark:bg-neutral-900 pt-11"
                  : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700",
              )}
            >
              {tier.highlighted && (
                <span aria-hidden className="pricing-beam" />
              )}
              <div className="flex items-center gap-3">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                  {tier.name}
                </h3>
                {tier.highlighted && (
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-300 rounded-2xl px-3 py-1 bg-blue-100 dark:bg-blue-900/50">
                    Most popular
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {tier.tagline}
              </p>

              <div className="mt-7 flex items-baseline gap-1 h-10">
                <span className="text-lg text-neutral-500 dark:text-neutral-400">
                  $
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={cycle}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="text-4xl font-semibold text-neutral-900 dark:text-white tabular-nums"
                  >
                    {cycle === "monthly" ? tier.monthly : tier.yearly}
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-neutral-500 dark:text-neutral-400">
                  / month
                </span>
              </div>
              <p className="mt-1 text-xs text-neutral-400 dark:text-neutral-500 h-4">
                {cycle === "yearly" ? "billed annually" : "\u00A0"}
              </p>

              <Link
                href="#contact"
                prefetch={false}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-7 w-full cursor-pointer rounded-lg transition duration-300 active:scale-[0.98]",
                  tier.highlighted
                    ? "text-white bg-primeblue shadow-lg shadow-blue-500/25 hover:bg-primeblue/90 hover:shadow-blue-500/35 border-none"
                    : "bg-neutral-900 text-white hover:bg-neutral-900/90 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-100/90 shadow-lg shadow-neutral-500/25 hover:shadow-neutral-500/35 border-none",
                )}
              >
                {tier.cta}
              </Link>

              <ul className="mt-8 space-y-3.5">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-neutral-600 dark:text-neutral-300"
                  >
                    <IconCheck
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: "var(--primeblue)" }}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
