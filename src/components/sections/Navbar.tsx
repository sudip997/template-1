"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
// import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import {
  IconArrowRight,
  IconMenu,
  IconMoon,
  IconSun,
  IconX,
} from "@tabler/icons-react";
import { Button, buttonVariants } from "../ui/button";
import { Container } from "../Container";
import { useState } from "react";
import { Logo } from "../Logo";
import { cn } from "@/lib/utils";

const navItems = [
  {
    title: "Features",
    href: "#features",
  },
  {
    title: "Testimonials",
    href: "#testimonials",
  },
  {
    title: "Pricing",
    href: "#pricing",
  },
  {
    title: "FAQ",
    href: "#faq",
  },
  {
    title: "Contact",
    href: "#contact",
  },
];

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setTheme } = useTheme();

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-gray-200/60
        bg-background/80
        backdrop-blur-sm
        dark:border-gray-800/60
      "
    >
      <Container>
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="
              group
              flex items-center gap-2
              text-lg font-semibold tracking-tight
            "
          >
            {/* <span
              className="
                flex h-7 w-7 items-center justify-center
                rounded-lg
                bg-primeblue
                text-sm font-bold text-white
                shadow-sm shadow-blue-500/20
              "
            >
              S
            </span> */}
            <Logo />
            <span>Startup</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                prefetch={false}
                className="
                  rounded-lg
                  px-3 py-2
                  text-sm font-medium
                  text-foreground/65
                  transition-colors
                  hover:bg-foreground/5
                  hover:text-foreground
                "
              >
                {item.title}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle theme"
              onClick={() =>
                setTheme(
                  document.documentElement.classList.contains("dark")
                    ? "light"
                    : "dark",
                )
              }
              className="
                relative
                h-9 w-9
                rounded-full
                text-foreground/60
                hover:bg-foreground/5
                hover:text-foreground
				cursor-pointer
              "
            >
              <IconSun
                className="
                  absolute
                  h-4.5 w-4.5
                  rotate-0 scale-100
                  transition-all duration-300
                  dark:-rotate-90 dark:scale-0
                "
              />

              <IconMoon
                className="
                  absolute
                  h-4.5 w-4.5
                  rotate-90 scale-0
                  transition-all duration-300
                  dark:rotate-0 dark:scale-100
                "
              />

              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* CTA */}
            <Link
              href="#pricing"
              prefetch={false}
              className={cn(
                buttonVariants({ size: "lg" }),
                "group hidden cursor-pointer rounded-lg border-none bg-primeblue px-4 text-sm font-medium text-white shadow-sm shadow-blue-500/20 transition-all hover:bg-primeblue/90 hover:shadow-lg hover:shadow-blue-500/25 sm:flex",
              )}
            >
              Get started
              <IconArrowRight
                className="
                  ml-1.5
                  h-4 w-4
                  transition-transform
                  duration-200
                  group-hover:translate-x-0.5
                "
              />
            </Link>

            {/* Mobile Actions */}
            {/* Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="cursor-pointer rounded-full md:hidden z-50"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <IconX className="h-5 w-5" />
              ) : (
                <IconMenu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </nav>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="border-t border-border/50 pt-3 md:hidden absolute bg-background z-50 inset-x-0 px-5 shadow-lg shadow-primary/10">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-foreground/70 transition-colors hover:bg-muted hover:text-foreground"
                >
                  {item.title}
                </Link>
              ))}

              {/* Mobile CTA */}
              <Link
                href="#pricing"
                prefetch={false}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mx-auto mb-3 mt-2 w-full rounded-lg bg-primeblue text-white hover:bg-primeblue/90",
                )}
              >
                Get started
                <IconArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
};
