"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useLanguage } from "@/i18n/LanguageProvider";
import { contactInfo } from "@/data/portfolio";
import {
  Mail,
  Linkedin,
  Github,
  MessageCircle,
  ArrowUpRight,
  Send,
  Download,
} from "lucide-react";

const getContactMethods = (linkedinValue: string) => [
  {
    icon: Mail,
    label: "Email",
    value: contactInfo.email,
    href: `mailto:${contactInfo.email}`,
    color: "group-hover:text-primary group-hover:border-primary",
    bg: "group-hover:bg-primary-50/80",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: linkedinValue,
    href: contactInfo.linkedin,
    color: "group-hover:text-[#0A66C2] group-hover:border-[#0A66C2]",
    bg: "group-hover:bg-blue-50",
  },
  // {
  //   icon: Github,
  //   label: "GitHub",
  //   value: "View my code",
  //   href: contactInfo.github,
  //   color: "group-hover:text-ink group-hover:border-ink",
  //   bg: "group-hover:bg-mist",
  // },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: contactInfo.whatsapp,
    href: `https://wa.me/${contactInfo.whatsapp.replace(/\+/g, "")}`,
    color: "group-hover:text-[#25D366] group-hover:border-[#25D366]",
    bg: "group-hover:bg-green-50",
  },
];

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { t } = useLanguage();
  const contactMethods = getContactMethods(t.contact.linkedinValue);

  return (
    <section id="contact" className="relative py-32 lg:py-40">
      <div className="mx-auto max-w-screen-2xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left - Headline */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {t.contact.eyebrow}
            </span>
            <h2 className="mt-6 text-display-lg text-ink leading-[1.05]">
              {t.contact.headline[0]}
              <br />
              {t.contact.headline[1]}
              <br />
              <span className="text-primary">{t.contact.headline[2]}</span>
              <br />
              {t.contact.headline[3]}
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted">
              {t.contact.intro}
            </p>

            {/* Quick CTA */}
            <div className="mt-8 flex flex-wrap gap-3 self-start">
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 group"
              >
                <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                {t.contact.sendEmail}
              </a>
              <a
                href="/cv-iqrom-abadi.pdf"
                download
                className="glass group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-sm font-semibold text-ink transition-colors duration-300 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {t.contact.downloadCv}
                <Download className="h-4 w-4 text-muted transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </motion.div>

          {/* Right - Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
          >
            {contactMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.3 + i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group flex items-center gap-5 glass rounded-2xl p-6 transition-colors duration-500 ${method.color} ${method.bg}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 transition-colors group-hover:bg-white">
                    <Icon className="h-5 w-5 text-ink transition-colors group-hover:inherit" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold uppercase tracking-wider text-faint group-hover:text-inherit">
                      {method.label}
                    </div>
                    <div className="mt-0.5 break-all text-sm font-medium text-ink">
                      {method.value}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-faint/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-inherit" />
                </motion.a>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
