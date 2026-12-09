"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * A single odometer column: a tall strip of 0-9 that slides so the wanted
 * digit sits in the window.
 *
 * An invisible copy of the digit sets the column's width and baseline, so the
 * number lines up with the text around it exactly like plain text would. The
 * window is clipped with clip-path (not overflow: hidden) because overflow
 * would move the baseline of an inline element to its bottom edge.
 */
function Digit({ digit, delay }: { digit: number; delay: number }) {
  return (
    <span className="relative inline-block [clip-path:inset(0)]">
      <span className="invisible">{digit}</span>
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 flex h-[1000%] flex-col text-center"
        initial={false}
        animate={{ y: `${digit * -10}%` }}
        transition={{
          type: "spring",
          stiffness: 170,
          damping: 22,
          mass: 0.9,
          delay,
        }}
      >
        {DIGITS.map((n) => (
          <span key={n} className="flex-1">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Shows a whole number whose digits roll to their new value when `value`
 * changes (e.g. $49 -> $39 when switching from monthly to yearly billing).
 *
 * - Pass the text styles (size, weight, colour) through `className`.
 * - Screen readers get the plain number; the rolling digits are decorative.
 * - `srValue` is what screen readers hear when it should differ from `value`
 *   (e.g. a count-up that starts at 0 but should always announce the target).
 * - `minDigits` pads with leading zeros so a count-up from 0 rolls every
 *   column instead of new columns popping in.
 * - With "reduce motion" on, MotionConfig makes the digits switch instantly.
 */
export function RollingNumber({
  value,
  className,
  srValue,
  minDigits = 1,
}: {
  value: number;
  className?: string;
  srValue?: number;
  minDigits?: number;
}) {
  const digits = String(Math.abs(Math.trunc(value)))
    .padStart(minDigits, "0")
    .split("")
    .map(Number);

  return (
    <span className={cn("inline-block tabular-nums", className)}>
      <span className="sr-only">{srValue ?? value}</span>
      {digits.map((digit, i) => {
        const fromRight = digits.length - 1 - i;
        return (
          // Keyed from the right so the ones/tens columns keep their identity
          // when the number gains or loses a digit (e.g. 99 -> 100).
          <Digit key={fromRight} digit={digit} delay={fromRight * 0.04} />
        );
      })}
    </span>
  );
}
