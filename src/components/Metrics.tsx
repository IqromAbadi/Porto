"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useContent } from "@/i18n/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";
import {
  Apple,
  Bluetooth,
  Bot,
  Boxes,
  Code,
  Cpu,
  Figma,
  Film,
  Flame,
  Layers,
  Lock,
  MapPin,
  Play,
  Plug,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Tv,
  Webhook,
  Workflow,
  Zap,
} from "lucide-react";

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  Apple,
  Bluetooth,
  Bot,
  Boxes,
  Code,
  Cpu,
  Figma,
  Film,
  Flame,
  Layers,
  Lock,
  MapPin,
  Play,
  Plug,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Tv,
  Webhook,
  Workflow,
  Zap,
};

function StackTile({ name, icon }: { name: string; icon: string }) {
  const Icon = icons[icon];
  return (
    <div className="group flex w-24 shrink-0 flex-col items-center px-1 text-center sm:w-28">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-colors group-hover:border-primary-300/50 group-hover:text-primary-300 sm:h-14 sm:w-14">
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </span>
      <span className="mt-3 text-xs font-medium leading-snug text-white/60 transition-colors group-hover:text-white/80 sm:text-sm">
        {name}
      </span>
    </div>
  );
}

export default function Metrics() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { stackHighlights } = useContent();
  const { t } = useLanguage();
  const half = Math.ceil(stackHighlights.length / 2);
  const rows = [
    { items: stackHighlights.slice(0, half), direction: "right" as const },
    { items: stackHighlights.slice(half), direction: "left" as const },
  ];

  return (
    <section className="relative overflow-hidden bg-ink py-14 sm:py-16 lg:py-20">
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
          className="mb-6 text-center sm:mb-8"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-300">
            {t.stack.title}
          </span>
        </motion.div>

        {/* Two marquee rows: top drifts right, bottom drifts left. */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-dark flex flex-col gap-6 overflow-hidden rounded-2xl py-6 sm:rounded-3xl sm:py-8"
        >
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="marquee-row">
              <div
                className={`marquee-track ${
                  row.direction === "right"
                    ? "animate-marquee-right"
                    : "animate-marquee-left"
                }`}
              >
                {row.items.map((item) => (
                  <StackTile key={item.name} {...item} />
                ))}
                <div className="contents" aria-hidden="true">
                  {row.items.map((item) => (
                    <StackTile key={`dup-${item.name}`} {...item} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
