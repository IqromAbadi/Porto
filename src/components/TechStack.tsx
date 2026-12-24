"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { t } from "@/data/copy";
import { techCategories } from "@/data/portfolio";
import {
  Bluetooth,
  Cloud,
  Cpu,
  Figma,
  FlaskConical,
  Layers,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Webhook,
} from "lucide-react";

const iconComponents: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  Bluetooth,
  Cloud,
  Cpu,
  Figma,
  FlaskConical,
  Layers,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Webhook,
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
                <ul className="space-y-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="break-words text-sm font-medium text-muted transition-colors group-hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
