"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

/**
 * Applies the visitor's "reduce motion" OS setting to every `motion`
 * component below it. With reducedMotion="user", transform and layout
 * animations (x, y, scale, rotate, layoutId...) are skipped while opacity and
 * color changes still play.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
