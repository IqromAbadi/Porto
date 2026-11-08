"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

const stats = [
  { value: "12+", label: "Apps built" },
  { value: "249+", label: "Devices deployed" },
  { value: "331", label: "Monthly active devices" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/*
        Single centered column. Top padding clears the fixed navbar; bottom
        padding on lg+ leaves room for the scroll cue so it never sits on the
        stats row on short laptop screens.
      */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-28 lg:pt-36">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="flex flex-col items-center gap-5 sm:gap-6 lg:gap-8"
          >
            <h1 className="text-display-xl tracking-tight text-ink">
              BUILDING SCALABLE
              <br />
              <span className="text-primary">MOBILE PRODUCTS</span>
            </h1>

            <p className="max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg lg:max-w-2xl">
              I&apos;m Iqrom Abadi, a mobile engineer building Flutter apps for
              Android and iOS. My apps run real-time IoT monitoring at
              Soekarno-Hatta Airport and daily attendance for field teams
              across Indonesia.
            </p>
          </motion.div>

          {/* CTAs: stacked full-width on phones, side by side from xs up */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-8 flex w-full max-w-xs flex-col gap-3 xs:w-auto xs:max-w-none xs:flex-row xs:justify-center sm:mt-10 lg:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-colors duration-300 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              View projects
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="glass group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-sm font-semibold text-ink transition-colors duration-300 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              Contact me
              <ArrowDown className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </motion.div>

          {/* Stats: three equal columns at every width, centered under the CTAs */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 grid w-full max-w-xl grid-cols-3 gap-3 border-t border-line pt-6 sm:mt-14 sm:gap-8 sm:pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <dt className="order-last mt-1 text-xs leading-snug text-muted sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="text-xl font-bold tracking-tight text-ink sm:text-2xl lg:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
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
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-faint to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
