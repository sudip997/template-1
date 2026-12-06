"use client";

import { motion } from "motion/react";
import { Container } from "../Container";
import Image from "next/image";

const logos = [
  {
    name: "Tallon",
    src: "/logos/tallon.svg",
  },
  {
    name: "Veltraa",
    src: "/logos/veltra.svg",
  },
  {
    name: "Nexorra",
    src: "/logos/nexorra.svg",
  },
  {
    name: "Lummora",
    src: "/logos/lummora.svg",
  },
  {
    name: "Orrvix",
    src: "/logos/orrvix.svg",
  },
];

export function BrandLogos() {
  return (
    <section className="pb-14 sm:pb-20">
      <Container>
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="text-base text-neutral-500 dark:text-neutral-400 text-center mb-14"
        >
          Trusted by modern teams
        </motion.p>

        {/* Logos */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14 lg:gap-x-16">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: 0.1 + index * 0.1,
              }}
              className="flex h-14 items-center"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={120}
                height={48}
                className="h-14 w-auto opacity-75 transition-opacity hover:opacity-100 dark:invert"
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
