"use client";

import { motion } from "framer-motion";
import { t } from "@/data/copy";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line/70">
      <div className="mx-auto max-w-screen-2xl px-6 pb-28 pt-12 md:pb-12 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <motion.a
            href="#top"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-ink transition-colors hover:text-primary"
          >
            Iqrom<span className="text-accent">.</span>
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-faint"
          >
            &copy; {currentYear} Iqrom Abadi. {t.footer.rights}
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
