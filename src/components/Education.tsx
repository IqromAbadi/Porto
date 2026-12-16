"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { education } from "@/data/portfolio";
import { t } from "@/data/copy";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Education() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="education" className="relative pb-32 lg:pb-40">
      <div className="mx-auto max-w-screen-2xl px-6 lg:px-12">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 lg:mb-16"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {t.education.eyebrow}
          </span>
          <h2 className="mt-4 text-display-lg text-ink">{t.education.title}</h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2"
        >
          {education.map((item) => (
            <motion.div
              key={item.school}
              variants={itemVariants}
              className="group glass rounded-3xl p-6 transition-colors duration-500 hover:border-primary/30 sm:p-8"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 transition-colors group-hover:bg-primary-50">
                <GraduationCap className="h-6 w-6 text-ink transition-colors group-hover:text-primary" />
              </div>

              <span className="inline-block rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                {item.period}
              </span>

              <h3 className="mt-5 text-lg font-semibold text-ink">
                {item.school}
              </h3>
              <p className="mt-2 text-base font-medium text-muted">
                {item.program}
              </p>
              {item.detail && (
                <p className="mt-1 text-sm text-faint">{item.detail}</p>
              )}

              <div className="mt-6 border-t border-line pt-5">
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-faint">
                  {item.certificationsLabel}
                </div>
                <ul className="space-y-3">
                  {item.certifications.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-start gap-3 text-sm text-muted"
                    >
                      <span className="mt-1.5 block h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
