"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
// import { ArrowRight, Check, Rocket } from "lucide-react";
import { motion } from "motion/react";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";

const perks = [
  "14-day free trial",
  "No credit card required",
  "Cancel anytime",
];

export const Cta = () => {
  const [showSignup, setShowSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-14 sm:py-20">
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Glow behind card */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-[100px] dark:bg-blue-500/15" />

          {/* Card */}
          <div
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-gray-200/80
              bg-background/90
              px-6
              py-16
              text-center
              shadow-2xl
              shadow-blue-500/10
              backdrop-blur-xl
              sm:px-12
              sm:py-20
              dark:border-gray-800
            "
          >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0 -z-10">
              {/* Grid (faded toward the edges) */}
              <div
                className="absolute inset-0"
                style={{
                  maskImage:
                    "radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)",
                }}
              >
                {/* <div
                  className="
                    absolute inset-0
                    bg-size-[40px_40px]
                    bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px)]
                    dark:bg-[linear-gradient(to_right,#19191c_1px,transparent_1px)]
                  "
                />
                <div
                  className="
                    absolute inset-0
                    bg-size-[40px_40px]
                    bg-[linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]
                    dark:bg-[linear-gradient(to_bottom,#19191c_1px,transparent_1px)]
                  "
                /> */}
              </div>

              {/* Bottom blue glow */}
              <div
                className="
                  absolute left-1/2 -bottom-40
                  h-100 w-130
                  -translate-x-1/2
                  rounded-full
                  bg-blue-500/20
                  blur-[110px]
                  dark:bg-blue-500/15
                "
              />

              {/* Top highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-blue-500/40 to-transparent" />
            </div>

            {/* Heading */}
            <h2
              className="
                mx-auto
                max-w-3xl
                text-4xl
                font-semibold
                leading-[1.08]
                tracking-[-0.04em]
                text-gray-950
                sm:text-4xl
                md:text-5xl
                dark:text-white
              "
            >
              {/* Start building today. */}
              Launch this week
              {/* <br />
              <span className="bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500 bg-clip-text text-transparent">
                Launch this week.
              </span> */}
            </h2>

            {/* Description */}
            <p
              className="
                mx-auto
                mt-6
                max-w-xl
                leading-7
                text-gray-600
                sm:text-base
                dark:text-gray-300/70
              "
            >
              Join thousands of teams who plan, build, and ship better products
              with a single platform. Set up in minutes, scale when you need to.
            </p>

            {/* Buttons / Trial Signup */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3">
              {submitted ? (
                <div
                  role="status"
                  className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300"
                >
                  <IconCheck className="h-4 w-4 shrink-0" />
                  <span>
                    Check <span className="font-semibold">{email}</span> — your
                    14-day free trial invite is on the way.
                  </span>
                </div>
              ) : showSignup ? (
                <form
                  onSubmit={handleSubmit}
                  className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-label="Work email"
                    className="h-11 flex-1 rounded-lg border border-border bg-background/90 px-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primeblue focus-visible:ring-2 focus-visible:ring-primeblue/30"
                  />
                  <Button
                    type="submit"
                    size="xl"
                    className="group rounded-lg border-none bg-primeblue px-6 text-base text-white shadow-lg shadow-blue-500/25 hover:bg-primeblue/80 hover:shadow-blue-500/35"
                  >
                    Continue
                    <IconArrowRight
                      stroke={2.5}
                      className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    />
                  </Button>
                </form>
              ) : (
                <Button
                  size="xl"
                  onClick={() => setShowSignup(true)}
                  className="group w-full rounded-lg border-none bg-primeblue px-6 text-base text-white shadow-lg shadow-blue-500/25 hover:bg-primeblue/80 hover:shadow-blue-500/35 sm:w-auto"
                >
                  Start free trial
                  <IconArrowRight
                    stroke={2.5}
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Button>
              )}
            </div>

            {/* Perks */}
            <ul className="mt-8 flex flex-col items-center justify-center gap-x-6 gap-y-3 sm:flex-row">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300/70"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10">
                    <IconCheck className="h-3 w-3 text-green-500" />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};
