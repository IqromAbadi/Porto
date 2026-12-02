"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageProvider";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { t } = useLanguage();
  const stats = t.hero.stats;

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/*
        Single centered column. Top padding clears the fixed navbar; bottom
        padding on lg+ leaves room for the scroll cue so it never sits on the
        stats row on short laptop screens.
      */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-24 xs:pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12 lg:pb-28 lg:pt-36">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-col items-center gap-5 sm:gap-6 lg:gap-8"
          >
            <h1 className="text-balance text-display-xl tracking-tight text-ink">
              {t.hero.titleTop}
              <br />
              <span className="text-primary">{t.hero.titleAccent}</span>
            </h1>

            <p className="max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg lg:max-w-2xl">
              {t.hero.intro}
            </p>
          </motion.div>

          {/* Stats: one glass panel, three equal columns at every width */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="glass mt-10 w-full max-w-sm rounded-2xl px-3 py-5 xs:max-w-md sm:mt-12 sm:max-w-xl sm:rounded-3xl sm:px-6 sm:py-7 lg:mt-14 lg:max-w-2xl lg:px-10 lg:py-8"
          >
            <dl className="grid grid-cols-3 divide-x divide-line/70">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex min-w-0 flex-col items-center px-1.5 xs:px-3 sm:px-4"
                >
                  <dt className="order-last mt-1.5 text-[11px] leading-snug text-muted xs:text-xs sm:text-sm">
                    {stat.label}
                  </dt>
                  <dd className="text-xl font-bold tracking-tight text-ink xs:text-2xl lg:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-line/70 pt-3 text-[10px] font-medium text-faint sm:mt-5 sm:pt-4 sm:text-xs">
              {t.hero.statsNote}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue, desktop only */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-widest text-faint">
            {t.hero.scroll}
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-faint to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
