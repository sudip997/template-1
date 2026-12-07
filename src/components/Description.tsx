"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const Description = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      // Follows the heading by a beat so the two read as one entrance.
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "mt-4 text-base text-neutral-500 dark:text-neutral-400 max-w-md mx-auto",
        className,
      )}
    >
      {children}
    </motion.p>
  );
};
