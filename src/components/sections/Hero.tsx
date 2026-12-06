"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { cn } from "@/lib/utils";
// import { ArrowRight, Check, Layers, Sparkles, TrendingUp } from "lucide-react";
import { IconBoxMultiple, IconArrowRight } from "@tabler/icons-react";
import { motion } from "motion/react";
import { Dashboard } from "./Dashboard";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden mb-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Grid */}
        {/* <div className="pointer-events-none absolute inset-0 bg-size-[40px_40px] bg-[linear-gradient(to_right,#E4E4E7_1px,transparent_1px),linear-gradient(to_bottom,#E4E4E7_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#19191C_1px,transparent_1px),linear-gradient(to_bottom,#19191C_1px,transparent_1px)]" /> */}

        {/* Top fade */}
        {/* <div className="absolute inset-x-0 top-0 h-30 bg-linear-to-b from-background to-transparent" /> */}

        {/* Grid with radial fade */}
        <div
          className="
			pointer-events-none absolute inset-0
			bg-size-[40px_40px]
			bg-[linear-gradient(to_right,#E4E4E7_1px,transparent_1px),linear-gradient(to_bottom,#E4E4E7_1px,transparent_1px)]
			dark:bg-[linear-gradient(to_right,#19191C_1px,transparent_1px),linear-gradient(to_bottom,#19191C_1px,transparent_1px)]
			mask-[radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_100%)]
			[-webkit-mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_30%,transparent_100%)]"
        />

        {/* Bottom blue glow */}
        <div
          className="
            absolute left-1/2 top-[55%]
            h-150 w-150
            -translate-x-1/2
            rounded-full
            bg-blue-500/15
            blur-[120px]
            dark:bg-blue-500/10     
          "
        />

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-background via-background/70 to-transparent" />
      </div>

      <Container className="relative">
        <div className="flex min-h-[calc(100svh-4rem)] flex-col items-center pt-24 text-center md:pt-28">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="absolute -inset-px rounded-xl bg-linear-to-r from-blue-500/40 via-indigo-500/20 to-blue-500/40 blur-[3px]" />

            <Link
              href="#features"
              prefetch={false}
              className="relative inline-flex items-center rounded-2xl border border-gray-200/80 bg-background/90 px-3 py-1.5 text-sm font-medium text-gray-600 backdrop-blur-sm transition-colors hover:text-gray-900 dark:border-gray-800/80 dark:text-gray-300 dark:hover:text-white"
            >
              <IconBoxMultiple className="mr-2 h-4 w-4 text-blue-500" />

              <span>Introducing our new platform</span>

              <IconArrowRight
                stroke={2}
                className="ml-2 h-4 w-4 text-gray-400"
              />
            </Link>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="
              mt-7
              max-w-4xl
              text-5xl
              font-semibold
              leading-[1.05]
              tracking-[-0.04em]
              text-gray-950
              sm:text-6xl
              md:text-7xl
              dark:text-white
            "
          >
            Build better products.
            <br />
            <span className="bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Ship them faster.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="
              mt-6
              max-w-2xl
              text-base
              leading-7
              text-gray-600
              sm:text-lg
              dark:text-gray-300/70
            "
          >
            Everything your team needs to plan, build, and grow better products.
            Powerful tools designed for modern teams that move fast.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="#pricing"
              prefetch={false}
              className={cn(
                buttonVariants({ size: "xl" }),
                "group rounded-lg border-none bg-primeblue px-6 text-base text-white shadow-lg shadow-blue-500/25 hover:bg-primeblue/80 hover:shadow-blue-500/35",
              )}
            >
              Get started
              <IconArrowRight
                stroke={2.5}
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>

            <Link
              href="#features"
              prefetch={false}
              className={cn(
                buttonVariants({ size: "xl", variant: "outline" }),
                "rounded-lg border border-gray-300 bg-background/80 px-6 text-base backdrop-blur-sm hover:bg-background/60 hover:text-gray-600/90 dark:border-gray-700 dark:bg-background/80 dark:hover:bg-background/60 dark:hover:text-gray-300/90",
              )}
            >
              Learn more
            </Link>
          </motion.div>

          {/* Product Preview */}
          <Dashboard />
        </div>
      </Container>
    </section>
  );
};
