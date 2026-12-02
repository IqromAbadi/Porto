"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useContent } from "@/i18n/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Smartphone, Layers, Cloud, Cpu } from "lucide-react";

const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Smartphone,
  Layers,
  Cloud,
  Cpu,
};

const levelColors: Record<string, string> = {
  expert: "bg-accent",
  advanced: "bg-primary",
  proficient: "bg-faint/60",
};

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

export default function TechStack() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { techCategories } = useContent();
  const { t } = useLanguage();

  return (
    <section id="tech-stack" className="relative border-y border-white/70 bg-white/40 py-32 lg:py-40">
      <div className="mx-auto max-w-screen-2xl px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {t.techStack.eyebrow}
          </span>
          <h2 className="mt-4 text-display-lg text-ink">
            {t.techStack.title}
          </h2>
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 2xl:grid-cols-4"
        >
          {techCategories.map((category) => {
            const Icon = iconComponents[category.icon] || Cpu;
            return (
              <motion.div
                key={category.name}
                variants={itemVariants}
                className="group glass rounded-3xl p-8 transition-colors duration-500 hover:border-primary/30"
              >
                {/* Category Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 transition-colors group-hover:bg-primary-50">
                  <Icon className="h-6 w-6 text-ink transition-colors group-hover:text-primary" />
                </div>

                {/* Category Name */}
                <h3 className="mb-6 text-lg font-semibold text-ink">
                  {category.name}
                </h3>

                {/* Tech Items */}
                <div className="space-y-3">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"
                    >
                      <span className="min-w-0 flex-1 break-words text-sm font-medium text-muted transition-colors group-hover:text-ink">
                        {item.name}
                      </span>
                      <div className="flex flex-shrink-0 items-center gap-2">
                        <div
                          className={`h-1.5 w-1.5 rounded-full ${levelColors[item.level]}`}
                        />
                        <span className="text-[10px] font-medium uppercase tracking-wider text-faint">
                          {t.techStack.levels[item.level]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-faint">
            {t.techStack.quote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
