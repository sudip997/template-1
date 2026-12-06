"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
// import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Description } from "../Description";
import { IconPlus } from "@tabler/icons-react";

/* ---------------------------------------------------------------
   Content — founders only need to edit this block.
---------------------------------------------------------------- */
const FAQS: { q: string; a: string }[] = [
  {
    q: "How long does setup take?",
    a: "Most teams are live within an afternoon. Connect your data source, invite your teammates, and pick a template. There is nothing to install.",
  },
  {
    q: "Can I try it before I pay?",
    a: "Yes. Every plan starts with a 14-day free trial with full access. No credit card is required to start.",
  },
  {
    q: "Do you offer onboarding help?",
    a: "Every account gets access to guided setup and video walkthroughs. Team and Enterprise plans also include a live onboarding call.",
  },
  {
    q: "Can I import data from another tool?",
    a: "You can import CSV files in a few clicks, and we offer one-click imports from the most popular tools in your category.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes. Upgrade or downgrade at any time from your billing settings. Changes are prorated, so you only pay for what you use.",
  },
  //   {
  //     q: "What happens if I cancel?",
  //     a: "You keep access until the end of your billing period. Your data stays available for export for 30 days after that.",
  //   },
  //   {
  //     q: "Do you offer refunds?",
  //     a: "If you are not happy in the first 30 days of a paid plan, email us and we will refund you in full.",
  //   },
];

/* ---------------------------------------------------------------
   Section
---------------------------------------------------------------- */
export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const groupId = useId();

  return (
    <section
      id="faq"
      aria-labelledby={`${groupId}-title`}
      className="relative mx-auto w-full max-w-3xl scroll-mt-20 px-6 py-14 sm:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <h3
          id={`${groupId}-title`}
          className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          Frequently asked questions
        </h3>
        <Description>
          The questions we hear most from new teams, answered in plain language.
        </Description>
      </div>

      {/* Accordion */}
      <ul className="space-y-3">
        {FAQS.map((item, i) => (
          <FAQItem
            key={item.q}
            id={`${groupId}-${i}`}
            question={item.q}
            answer={item.a}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            reduce={!!reduce}
          />
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------
   Single accordion item
---------------------------------------------------------------- */
function FAQItem({
  id,
  question,
  answer,
  open,
  onToggle,
  reduce,
}: {
  id: string;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
  reduce: boolean;
}) {
  return (
    <li
      className={cn(
        "overflow-hidden rounded-2xl border transition-colors duration-300",
        open
          ? "border-[color-mix(in_oklch,var(--primeblue)_35%,transparent)] bg-[color-mix(in_oklch,var(--primeblue)_5%,transparent)]"
          : "bg-card hover:border-foreground/20",
      )}
    >
      <h3>
        <button
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 px-5 py-3.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primeblue sm:px-6 sm:py-4 cursor-pointer"
        >
          <span className="text-[15px] font-medium text-foreground">
            {question}
          </span>
          <motion.span
            aria-hidden
            animate={{ rotate: open ? 135 : 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : { type: "spring", stiffness: 300, damping: 24 }
            }
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-300",
              open
                ? "border-transparent bg-primeblue text-white"
                : "text-muted-foreground",
            )}
          >
            <IconPlus className="size-3.5" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={`${id}-trigger`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.28,
              ease: [0.32, 0.72, 0, 1],
            }}
          >
            <p className="max-w-prose px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:pb-6">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
