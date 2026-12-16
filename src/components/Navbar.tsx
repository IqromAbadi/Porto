"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";
import LanguageToggle from "./LanguageToggle";

const navHrefs = [
  { href: "#projects", key: "work" },
  { href: "#case-studies", key: "caseStudies" },
  { href: "#experience", key: "experience" },
  { href: "#tech-stack", key: "stack" },
  { href: "#contact", key: "contact" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();
  const navLinks = navHrefs.map((l) => ({ href: l.href, label: t.nav[l.key] }));

  return (
    <>
      {/* Floating pill: sits 12-16px off the top edge, centered, glass surface. */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4 sm:px-4"
      >
        <nav
          aria-label="Primary"
          className="glass-strong pointer-events-auto flex w-full max-w-md items-center justify-between gap-2 rounded-full p-1.5 shadow-[0_8px_24px_rgba(11,27,51,0.08)] md:w-auto md:max-w-none md:justify-start md:gap-1"
        >
          {/* Logo */}
          <a
            href="#top"
            className="inline-flex min-h-10 items-center rounded-full pl-4 pr-3 text-lg font-bold tracking-tight text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Iqrom<span className="text-accent">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {link.label}
              </a>
            ))}
          </div>

          <span
            className="mx-1 hidden h-5 w-px bg-line md:block"
            aria-hidden="true"
          />

          <div className="flex items-center gap-1">
            <LanguageToggle />

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:hidden"
              aria-label={t.nav.menu}
              aria-expanded={mobileOpen}
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  animate={
                    mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }
                  }
                  className="block h-[1.5px] w-5 bg-ink"
                />
                <motion.span
                  animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="block h-[1.5px] w-5 bg-ink"
                />
                <motion.span
                  animate={
                    mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                  }
                  className="block h-[1.5px] w-5 bg-ink"
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-canvas/90 backdrop-blur-xl md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, duration: 0.4 }}
                  className="text-2xl font-semibold text-ink transition-colors hover:text-primary"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
