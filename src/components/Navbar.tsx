"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { t } from "@/data/copy";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "projects", label: t.nav.work, short: t.nav.work },
  { id: "case-studies", label: t.nav.caseStudies, short: t.nav.caseStudiesShort },
  { id: "experience", label: t.nav.experience, short: t.nav.experience },
  { id: "education", label: t.nav.education, short: t.nav.educationShort },
  { id: "tech-stack", label: t.nav.stack, short: t.nav.stack },
  { id: "contact", label: t.nav.contact, short: t.nav.contact },
] as const;

const ease = [0.16, 1, 0.3, 1] as const;

export default function Navbar() {
  // The section nearest the middle of the viewport is the current one.
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const current = navItems.find((n) => visible.get(n.id));
        setActive(current ? current.id : null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* Desktop: floating pill at the top */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        className="pointer-events-none fixed inset-x-0 top-4 z-50 hidden justify-center px-4 md:flex"
      >
        <nav
          aria-label="Primary"
          className="glass-strong pointer-events-auto flex items-center gap-1 rounded-full p-1.5 shadow-[0_8px_24px_rgba(11,27,51,0.08)]"
        >
          <a
            href="#top"
            className="inline-flex min-h-10 items-center rounded-full pl-4 pr-3 text-lg font-bold tracking-tight text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Iqrom<span className="text-accent">.</span>
          </a>

          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "inline-flex min-h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                active === item.id
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:bg-primary/5 hover:text-primary",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </motion.header>

      {/* Mobile: tab bar pill floating at the bottom, like a web app */}
      <motion.nav
        aria-label="Primary"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease }}
        style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
        className="glass-strong fixed inset-x-3 z-50 mx-auto flex max-w-md items-stretch justify-between rounded-full p-1.5 shadow-[0_8px_24px_rgba(11,27,51,0.12)] md:hidden"
      >
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "flex min-h-11 min-w-0 flex-1 items-center justify-center rounded-full px-0.5 text-[11px] font-medium leading-none transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted active:bg-primary/5",
              )}
            >
              <span className="truncate">{item.short}</span>
            </a>
          );
        })}
      </motion.nav>
    </>
  );
}
