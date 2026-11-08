"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { metrics } from "@/data/portfolio";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Metrics() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="relative bg-ink py-32 lg:py-40 overflow-hidden">
      {/* Background color fields */}
      <div className="pointer-events-none absolute inset-0">
        {/* Blue and teal fields give the glass panel something to blur */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_40%,rgba(29,91,216,0.35),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(14,159,154,0.22),transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-300">
            Impact by the Numbers
          </span>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="glass-dark grid grid-cols-2 gap-8 rounded-3xl px-6 py-10 sm:px-10 lg:grid-cols-4 lg:gap-12 lg:py-14"
        >
          {metrics.map((metric) => (
            <motion.div
              key={metric.label}
              variants={itemVariants}
              className="group flex flex-col items-center text-center"
            >
              <span
                className={`break-words text-white transition-colors group-hover:text-primary-300 ${
                  metric.value.length > 6
                    ? "text-xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-3xl"
                    : "text-display-xl"
                }`}
              >
                {metric.value}
              </span>
              <span className="mt-3 text-sm font-medium text-white/60 transition-colors group-hover:text-white/80">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isVisible ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-20 h-px w-24 bg-gradient-to-r from-transparent via-primary-400/50 to-transparent"
        />
      </div>
    </section>
  );
}
