"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { ReactNode, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

interface OrbitRingProps {
  /** Radius of this ring's orbit path, in px */
  radius: number;
  /** Duration of one full orbit, in seconds */
  duration: number;
  /** Diameter of each orbiting dot, in px */
  dotSize?: number;
  /** Orbit direction */
  reverse?: boolean;
  /** Number of objects evenly spaced on this ring */
  count?: number;
  /** Content for each dot (defaults to a plain filled circle) */
  renderDot?: (index: number) => ReactNode;
  /** Faint dashed guide ring */
  showGuide?: boolean;
}

function OrbitRing({
  radius,
  duration,
  dotSize = 28,
  reverse = false,
  count = 3,
  renderDot,
  showGuide = true,
  paused,
}: OrbitRingProps & {
  /** Hold the ring still (used while it is off-screen) */
  paused: boolean;
}) {
  const angleStep = 360 / count;
  const reduceMotion = usePrefersReducedMotion();

  // One angle drives both the ring and the counter-rotation of its dots, so
  // they can never drift apart, and the whole thing can be paused by simply
  // not advancing it. Under reduced motion it stays at 0 (a static ring).
  const rotation = useMotionValue(0);
  const counterRotation = useTransform(rotation, (angle) => -angle);

  useAnimationFrame((_, delta) => {
    if (paused || reduceMotion) return;
    const step = (delta / 1000) * (360 / duration);
    rotation.set((rotation.get() + (reverse ? -step : step)) % 360);
  });

  return (
    <div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 "
      style={{ width: radius * 2, height: radius * 2 }}
    >
      {showGuide && (
        <div className="absolute inset-0 rounded-full inset-shadow-[0_0_35px_20px_rgba(100,100,100,0.2)]" />
      )}

      {/* Rotating group carries all dots on this ring together */}
      <motion.div className="absolute inset-0" style={{ rotate: rotation }}>
        {Array.from({ length: count }).map((_, i) => {
          // -90 so dot 0 starts at the top of the circle (12 o'clock) instead of the right (3 o'clock)
          const angleDeg = angleStep * i - 90;
          const angleRad = (angleDeg * Math.PI) / 180;
          const x = radius * Math.cos(angleRad);
          const y = radius * Math.sin(angleRad);

          return (
            <div
              key={i}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {/* Counter-rotate so each dot stays upright as the ring spins.
                  Position uses plain x/y (no static rotate()), so this fully
                  cancels the ring's spin instead of leaving each dot tilted
                  by its own position angle. */}
              <motion.div
                className="rounded-full bg-transparent flex items-center justify-center"
                style={{
                  width: dotSize,
                  height: dotSize,
                  rotate: counterRotation,
                }}
              >
                {renderDot ? renderDot(i) : null}
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

interface OrbitingCirclesProps {
  /** Height of the visible clipped area — set this to clip to a "half orbit" look */
  clipHeight?: number;
  /** Size of the center element */
  centerSize?: number;
  centerContent?: ReactNode;
  className?: string;
  /** Inner ring: 3 objects moving clockwise by default */
  inner?: Partial<OrbitRingProps>;
  /** Outer ring: 3 objects moving anticlockwise by default */
  outer?: Partial<OrbitRingProps>;
}

export default function OrbitingCircles({
  clipHeight,
  //   centerSize = 56,
  centerSize = 80,
  centerContent = null,
  className = "",
  inner = {},
  outer = {},
}: OrbitingCirclesProps) {
  const innerProps: OrbitRingProps = {
    radius: 70,
    duration: 8,
    dotSize: 26,
    count: 4,
    reverse: false, // clockwise
    ...inner,
  };

  const outerProps: OrbitRingProps = {
    radius: 130,
    duration: 14,
    dotSize: 30,
    count: 5,
    reverse: true, // anticlockwise
    ...outer,
  };

  const stageSize = outerProps.radius * 2;

  // Only spin while the orbit is actually on screen.
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef);

  return (
    <div
      ref={rootRef}
      className={`relative w-full flex items-center justify-center overflow-hidden pt-20 ${className}`}
      style={clipHeight ? { height: clipHeight } : undefined}
    >
      <div className="relative" style={{ width: stageSize, height: stageSize }}>
        {/* Center element */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full p-2
                    inset-shadow-[0_0_15px_7px_rgba(100,100,100,0.2)] flex items-center justify-center z-20"
          style={{ width: centerSize, height: centerSize }}
        >
          {centerContent}
        </div>

        <OrbitRing {...innerProps} paused={!inView} />
        <OrbitRing {...outerProps} paused={!inView} />
      </div>
    </div>
  );
}
