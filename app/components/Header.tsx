"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { resumeUrl } from "../data/links";
import Logo from "./Logo";


const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const reduceMotion = useReducedMotion();

  // While the menu is open: lock page scroll and let Escape close it
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-line bg-background px-6 md:h-16 md:px-16"
      >
        {/* Logo: ELIJAH with an orange paint splash behind the E */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label="Elijah, home"
          className="flex items-center focus-visible:outline-2 focus-visible:outline-accent"
        >
          <Logo className="-ml-2 h-[34px] w-auto md:-ml-2.5 md:h-10" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-6 font-mono text-sm uppercase tracking-widest">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="relative transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-3 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
                    />
                  )}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
              >
                Resume ↗
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="relative -mr-2 h-10 w-10 focus-visible:outline-2 focus-visible:outline-accent md:hidden"
        >
          <span
            className={`absolute left-1/2 top-1/2 -ml-3 block h-px w-6 bg-foreground transition-all duration-300 ${
              open ? "rotate-45" : "-translate-y-[5px]"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 -ml-3 block h-px w-6 bg-foreground transition-all duration-300 ${
              open ? "-rotate-45" : "translate-y-[5px]"
            }`}
          />
        </button>
      </motion.header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 bottom-0 top-14 z-40 bg-background px-6 pt-8 md:hidden"
          >
            <ul>
              {links.map((link) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 py-6 text-5xl font-bold uppercase tracking-tight transition-colors hover:text-accent"
                  >
                    {isActive(link.href) && (
                      <span aria-hidden="true" className="h-3 w-3 rounded-full bg-accent" />
                    )}
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="border-b border-line">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between gap-4 py-6 text-5xl font-bold uppercase tracking-tight transition-colors hover:text-accent"
                >
                  Resume
                  <span className="font-mono text-sm font-normal tracking-widest text-foreground/60">
                    ↗ PDF
                  </span>
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}