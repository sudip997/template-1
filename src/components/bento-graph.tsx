"use client";

import { motion } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

const LINE =
  "M0,235 C55,230 85,172 150,176 S230,232 290,206 S360,120 420,130 S480,172 520,112 S575,62 600,46";
const AREA = `${LINE} L600,300 L0,300 Z`;
// const Y_TICKS = [
//   { label: "0", y: 300 },
//   { label: "1K", y: 255 },
//   { label: "2K", y: 211 },
//   { label: "3K", y: 166 },
//   { label: "4K", y: 121 },
//   { label: "5K", y: 76 },
// ];
// const X_TICKS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
//   (label, i) => ({
//     label,
//     x: 35 + 85 * i,
//     active: label === "Thu",
//   }),
// );
const draw = { duration: 2, ease: [0.22, 1, 0.36, 1] as const };

export function BentoGraph({ className = "" }: { className?: string }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <div className={className}>
      <svg viewBox="0 0 600 360" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="bg-stroke" x1="0" x2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset=".55" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="bg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b82f6" stopOpacity=".55" />
            <stop offset=".6" stopColor="#2563eb" stopOpacity=".12" />
            <stop offset="1" stopColor="#1e3a8a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bg-cross" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#93c5fd" stopOpacity=".9" />
            <stop offset="1" stopColor="#93c5fd" stopOpacity="0" />
          </linearGradient>
          <filter id="bg-glow">
            <feGaussianBlur stdDeviation="11" />
          </filter>
        </defs>

        {/* Grid + Y axis */}
        {/* {Y_TICKS.map(({ label, y }) => (
          <g key={label}>
            <line
              x1={0}
              x2={600}
              y1={y}
              y2={y}
              stroke="#fff"
              strokeOpacity={label === "0" ? 0.18 : 0.06}
            />
            <text x={14} y={y - 6} fill="#a1a1aa" fontSize={11}>
              {label}
            </text>
          </g>
        ))} */}

        {/* X axis */}
        {/* {X_TICKS.map(({ label, x, active }) => (
          <g key={label}>
            <line
              x1={x}
              x2={x}
              y1={300}
              y2={305}
              stroke="#fff"
              strokeOpacity={0.18}
            />
            <text
              x={x}
              y={326}
              textAnchor="middle"
              fontSize={11}
              fill={active ? "#bfdbfe" : "#a1a1aa"}
              fontWeight={active ? 600 : 400}
            >
              {label}
            </text>
          </g>
        ))} */}

        <motion.path
          d={AREA}
          fill="url(#bg-area)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
        />

        {/* Line draws forward once */}
        <motion.path
          d={LINE}
          fill="none"
          stroke="#3b82f6"
          strokeWidth={10}
          strokeOpacity={0.55}
          filter="url(#bg-glow)"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={draw}
        />
        <motion.path
          d={LINE}
          fill="none"
          stroke="url(#bg-stroke)"
          strokeWidth={3.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={draw}
        />

        {/* Fixed dot: fades in as the line reaches it */}
        <motion.g
          transform="translate(290,206)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <rect x={-1} y={0} width={2} height={94} fill="url(#bg-cross)" />
          {/* Endless pulse ring: skipped entirely for reduced motion */}
          {!reduceMotion && (
            <motion.circle
              r={8}
              fill="none"
              stroke="#60a5fa"
              strokeWidth={2}
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: [1, 3.25], opacity: [0.7, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <circle r={14} fill="#3b82f6" fillOpacity={0.22} />
          <circle r={6.5} fill="#2563eb" stroke="#eff6ff" strokeWidth={2.5} />
          <g transform="translate(0,-40)">
            <rect
              x={-36}
              y={-15}
              width={72}
              height={30}
              rx={15}
              fill="#18181b"
              stroke="#3b82f6"
              strokeOpacity={0.5}
            />
            <text
              textAnchor="middle"
              y={5}
              fill="#e0f2fe"
              fontSize={14}
              fontWeight={600}
              fontFamily="ui-monospace, monospace"
            >
              2,101
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
