"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="relative border-t border-line/70">
      <div className="mx-auto max-w-screen-2xl px-6 py-12 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Logo */}
          <motion.a
            href="#top"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight text-ink transition-colors hover:text-primary"
          >
            Iqrom<span className="text-accent">.</span>
          </motion.a>

          {/* Links */}
          {/* <div className="flex items-center gap-8">
            {['Work', 'Case Studies', 'Stack', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {link}
              </a>
            ))}
          </div> */}

          {/* Copyright */}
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
