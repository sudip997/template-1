"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  useInView,
} from "motion/react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { Heading } from "../Heading";
import { Description } from "../Description";

// ---------------------------------------------------------------------------
// Data — swap in real testimonials. Keep each row roughly balanced in length
// so the loop doesn't feel lopsided.
// ---------------------------------------------------------------------------

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

const ROW_ONE: Testimonial[] = [
  {
    quote:
      "We shipped our landing page in an afternoon instead of a sprint. The components just held up under real content.",
    name: "Priya Nair",
    role: "Founder",
    company: "Ledgerly",
    initials: "PN",
  },
  {
    quote:
      "Support tickets about 'how do I change the button color' basically disappeared once we switched.",
    name: "Marcus Webb",
    role: "CTO",
    company: "Fieldnote",
    initials: "MW",
  },
  {
    quote:
      "It's the first template kit where the dark mode wasn't an afterthought. Every state just worked.",
    name: "Elena Sato",
    role: "Design Lead",
    company: "Hollow",
    initials: "ES",
  },
  {
    quote:
      "Our conversion rate on the pricing page went up 18% the week we launched the new one.",
    name: "Tomas Reyes",
    role: "Co-founder",
    company: "Quiet Metrics",
    initials: "TR",
  },
  {
    quote:
      "I stopped fighting Tailwind specificity issues entirely. The tokens are just sane defaults.",
    name: "Ada Whitfield",
    role: "Frontend Engineer",
    company: "Runway",
    initials: "AW",
  },
];

const ROW_TWO: Testimonial[] = [
  {
    quote:
      "Handed this to a contractor with zero context and they had a working site by end of day.",
    name: "Kofi Boateng",
    role: "Founder",
    company: "Stackline",
    initials: "KB",
  },
  {
    quote:
      "The motion felt expensive without being distracting. That balance is genuinely hard to get right.",
    name: "Julia Faber",
    role: "Product Designer",
    company: "Northwind",
    initials: "JF",
  },
  {
    quote:
      "We replaced three separate landing pages with one template and nobody noticed the seams.",
    name: "Sam Okoye",
    role: "Growth Lead",
    company: "Loopback",
    initials: "SO",
  },
  {
    quote:
      "Accessibility was actually considered — focus states, contrast, reduced motion. Rare at this price.",
    name: "Ines Moreau",
    role: "CTO",
    company: "Parcel",
    initials: "IM",
  },
  {
    quote:
      "Cut our time-to-first-deploy from two weeks to two days. That's the whole pitch, honestly.",
    name: "Devon Clark",
    role: "Founder",
    company: "Harborlight",
    initials: "DC",
  },
];

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

// Deterministic avatar gradient per person — gives the row visual rhythm
// instead of every avatar being the same flat accent-colored circle.
const AVATAR_GRADIENTS = [
  "from-violet-500 to-fuchsia-400",
  "from-sky-500 to-cyan-400",
  "from-amber-500 to-orange-400",
  "from-emerald-500 to-teal-400",
  "from-rose-500 to-pink-400",
] as const;

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) % 997;
  }
  return hash;
}

// Slight width variation keyed to quote length so the row reads as an
// organic wall of notes rather than a stack of identical rounded rectangles.
function widthClass(quote: string) {
  if (quote.length < 95) return "w-[300px]";
  if (quote.length < 150) return "w-[340px]";
  return "w-[380px]";
}

function TestimonialCard({ item }: { item: Testimonial }) {
  const gradient =
    AVATAR_GRADIENTS[hashString(item.name) % AVATAR_GRADIENTS.length];

  return (
    <figure
      className={cn(
        // will-change/transform-gpu promotes each card to its own compositing
        // layer, isolated from the row track's ancestor, which is repositioned
        // every animation frame. Without this, a card's own hover repaint can
        // fight with that continuous transform update and flicker.
        "group relative shrink-0 rounded-[22px] transform-gpu will-change-transform",
        "transition-transform duration-300 ease-out hover:-translate-y-1",
        widthClass(item.quote),
      )}
    >
      {/* static neutral border — never changes color, so it never repaints */}
      <div aria-hidden className="absolute inset-0 rounded-[22px] bg-border" />

      {/* hover glow: a separate layer that only fades via opacity (compositor-
          only, no repaint), instead of transitioning the border's own gradient
          color stops, which was the source of the flicker. */}
      {/* <div
        aria-hidden
        className={cn(
          "absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 ease-out",
          "bg-linear-to-br from-primary/50 via-primary/20 to-transparent",
          "group-hover:opacity-100",
        )}
      /> */}

      <div
        className={cn(
          "relative m-px flex h-[calc(100%-2px)] flex-col gap-5 overflow-hidden rounded-[21px] bg-card p-6",
          "text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
          "dark:shadow-[0_1px_2px_rgba(255,255,255,0.04)]",
          "transition-shadow duration-300 ease-out",
          "group-hover:shadow-[0_10px_25px_-12px_rgba(0,0,0,0.28)]",
          "dark:group-hover:shadow-[0_12px_30px_-12px_rgba(255,255,255,0.2)]",
        )}
      >
        {/* soft top-left sheen for depth, quiet at rest */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-foreground/[0.03] via-transparent to-transparent"
        />

        <span
          aria-hidden
          className="pointer-events-none relative select-none font-serif text-5xl italic leading-none text-primary/20"
        >
          &ldquo;
        </span>

        <blockquote className="relative -mt-3 text-[15px] leading-relaxed text-foreground/90">
          {item.quote}
        </blockquote>

        <figcaption className="relative mt-auto flex items-center gap-3 border-t border-border/60 pt-4">
          <span
            aria-hidden
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-semibold text-white shadow-sm",
              "ring-2 ring-card",
              gradient,
            )}
          >
            {item.initials}
          </span>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-medium text-foreground">
              {item.name}
            </div>
            <div className="truncate text-xs text-muted-foreground">
              {item.role} · {item.company}
            </div>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

// ---------------------------------------------------------------------------
// Row — duplicates its items so the strip can loop seamlessly, and tracks
// its own x offset via requestAnimationFrame so the hover-slowdown eases
// smoothly instead of jumping (which a keyframe/transition restart would do).
// ---------------------------------------------------------------------------

function MarqueeRow({
  items,
  direction,
  baseSpeed = 40, // px / second at full speed
  hoverSpeed = 8, // px / second while a card in this row is hovered
}: {
  items: Testimonial[];
  direction: "left" | "right";
  baseSpeed?: number;
  hoverSpeed?: number;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [hovered, setHovered] = useState(false);
  const currentSpeed = useRef(baseSpeed);

  // Only run the loop while the row is on screen, and not at all when the
  // visitor prefers reduced motion.
  const inView = useInView(rowRef);
  const reduceMotion = usePrefersReducedMotion();

  // Two copies of the list back to back; once we've scrolled past the width
  // of one copy, snap back by that same width. Because the two copies are
  // identical, the snap is invisible. With reduced motion there is no loop,
  // so a single copy is enough.
  const doubled = reduceMotion ? items : [...items, ...items];

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion) return;

    const track = trackRef.current;
    if (!track) return;

    const setWidth = track.scrollWidth / 2;
    if (setWidth === 0) return;

    // Ease the current speed toward its target so hovering on/off a card
    // slows or resumes the row smoothly rather than abruptly.
    const target = hovered ? hoverSpeed : baseSpeed;
    currentSpeed.current += (target - currentSpeed.current) * 0.06;

    const dx = (currentSpeed.current * delta) / 1000;
    const sign = direction === "left" ? -1 : 1;

    let next = x.get() + sign * dx;

    if (direction === "left" && next <= -setWidth) next += setWidth;
    if (direction === "right" && next >= 0) next -= setWidth;

    x.set(next);
  });

  return (
    <div
      ref={rowRef}
      // Reduced motion: no auto-scroll, so let the visitor scroll the row
      // themselves (and reach it with the keyboard).
      tabIndex={reduceMotion ? 0 : undefined}
      className={cn(
        "relative mx-0 sm:mx-8 lg:mx-20",
        reduceMotion ? "overflow-x-auto" : "overflow-hidden",
      )}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <motion.div
        ref={trackRef}
        className="flex w-max gap-5 py-4"
        style={{ x: reduceMotion ? 0 : x }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={`${item.name}-${i}`} item={item} />
        ))}
      </motion.div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full scroll-mt-20 overflow-hidden bg-background py-14 sm:py-20"
    >
      <div className="mb-14 text-center">
        <Heading>Founders building with this kit</Heading>
        <Description>
          A few words from the people who shipped with it, unedited.
        </Description>
      </div>

      <div className="flex flex-col gap-6">
        <MarqueeRow items={ROW_ONE} direction="left" />
        <MarqueeRow items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
