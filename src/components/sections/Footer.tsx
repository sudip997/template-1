"use client";

import Link from "next/link";
import { motion } from "motion/react"; // use "framer-motion" if that's what you have installed
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandX,
} from "@tabler/icons-react";
import { Container } from "../Container";
import { Logo } from "../Logo";

const BRAND = "Startup";

const linkGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
      { label: "Integrations", href: "#features" },
      { label: "Insights", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#testimonials" },
      { label: "Customers", href: "#testimonials" },
      { label: "Get started", href: "#contact" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Overview", href: "/" },
      { label: "Help center", href: "#faq" },
      { label: "Plans", href: "#pricing" },
      { label: "Status", href: "#status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "Terms", href: "#contact" },
      { label: "Support", href: "#contact" },
    ],
  },
];

const socials = [
  { label: "X", href: "https://x.com", icon: IconBrandX },
  { label: "GitHub", href: "https://github.com", icon: IconBrandGithub },
  { label: "LinkedIn", href: "https://linkedin.com", icon: IconBrandLinkedin },
];

export const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-gray-200/60 bg-background dark:border-gray-800/60">
      {/* Soft blue glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primeblue/10 blur-3xl dark:bg-primeblue/20"
      />

      <Container>
        {/* Top: brand + links */}
        <div className="relative grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <Logo />
              <span>{BRAND}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-foreground/60">
              Build, launch and grow your product faster with a platform
              designed for modern teams.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-foreground/60 transition-all duration-200 hover:-translate-y-0.5 hover:border-primeblue/40 hover:bg-primeblue/10 hover:text-primeblue"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {linkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        prefetch={false}
                        className="group inline-flex items-center text-sm text-foreground/60 transition-colors hover:text-foreground"
                      >
                        <span className="relative">
                          {link.label}
                          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primeblue transition-all duration-300 group-hover:w-full" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative flex flex-col items-center justify-between gap-3 border-t border-border/50 py-6 text-sm text-foreground/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND}. All rights reserved.
          </p>
          <div id="status" className="flex items-center gap-2 scroll-mt-20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full motion-reduce:animate-none bg-emerald-500/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            All systems operational
          </div>
        </div>
      </Container>

      {/* Giant interactive wordmark */}
      <div
        aria-hidden
        className="relative -mb-[2.5vw] flex select-none justify-center overflow-hidden"
      >
        <div className="flex cursor-default text-[22vw] font-bold leading-[0.85] tracking-tighter sm:text-[19vw]">
          {BRAND.split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05, ease: "easeOut" }}
              whileHover={{ y: -16, scale: 1.05 }}
              className="inline-block bg-linear-to-b from-foreground/25 to-foreground/0 bg-clip-text text-transparent transition-[background-image] hover:from-primeblue hover:to-primeblue/10"
            >
              {char}
            </motion.span>
          ))}
        </div>
      </div>
    </footer>
  );
};
