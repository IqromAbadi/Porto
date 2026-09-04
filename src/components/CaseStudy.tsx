"use client";

import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { caseStudies } from "@/data/portfolio";
import { Apple, CheckCircle2, Play } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function CaseStudy() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section id="case-studies" className="relative bg-[#F8F8F8] py-32 lg:py-40">
      <div className="mx-auto max-w-screen-2xl px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FF6B00]">
            Deep Dive
          </span>
          <h2 className="mt-4 text-display-lg text-[#111111]">Case Studies</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#666666]">
            An in-depth look at the architecture, challenges, and impact behind
            the most significant enterprise mobile applications I&apos;ve built.
          </p>
        </motion.div>

        {/* Case Studies */}
        <div className="space-y-32">
          {caseStudies.map((study, studyIndex) => (
            <motion.div
              key={study.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
              className="space-y-16"
            >
              {/* Problem & Challenge */}
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
                <motion.div variants={fadeInUp} className="flex flex-col gap-6">
                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#EAEAEA] bg-white px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      The Problem
                    </span>
                  </div>
                  <h3 className="text-display-sm text-[#111111] break-words">
                    {study.projectName}
                  </h3>
                  <div className="flex flex-wrap gap-4 sm:gap-6 text-xs sm:text-sm text-[#666666]">
                    <span className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#111111]">
                        Role:
                      </span>{" "}
                      {study.role}
                    </span>
                    {/* <span className="flex items-center gap-1.5">
                      <span className="font-semibold text-[#111111]">Duration:</span> {study.duration}
                    </span> */}
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#666666] break-words">
                    {study.problem}
                  </p>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col gap-6">
                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#EAEAEA] bg-white px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      The Challenge
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#666666] break-words">
                    {study.challenge}
                  </p>

                  {/* Architecture preview card */}
                  <div className="rounded-2xl border border-[#EAEAEA] bg-white p-4 sm:p-6">
                    <div className="mb-3 sm:mb-4 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[#999999]">
                      Architecture Overview
                    </div>
                    <div className="grid gap-1.5 sm:gap-2">
                      {study.architecture.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 sm:gap-3"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-[#FF6B00]" />
                          <span className="text-xs sm:text-sm text-[#666666] break-words">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Solution & Result */}
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
                <motion.div variants={fadeInUp} className="flex flex-col gap-6">
                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#EAEAEA] bg-white px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      The Solution
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#666666] break-words">
                    {study.solution}
                  </p>

                  {/* Architecture diagram placeholder */}
                  <div
                    className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${study.gradient} p-0.5`}
                  >
                    <div className="rounded-2xl bg-white p-4 sm:p-6">
                      <div className="text-xs font-semibold uppercase tracking-wider text-[#999999] mb-3">
                        Technology Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {study.architecture.map((item, i) => {
                          const tech = item.split(" with ")[0].split(" ")[0];
                          return (
                            <span
                              key={i}
                              className="rounded-full bg-[#F8F8F8] px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-medium text-[#666666]"
                            >
                              {tech}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp} className="flex flex-col gap-6">
                  <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#EAEAEA] bg-white px-4 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B00]" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#666666]">
                      The Result
                    </span>
                  </div>
                  <div className="space-y-4">
                    {(Array.isArray(study.result)
                      ? study.result
                      : [study.result]
                    ).map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-relaxed text-[#666666] break-words sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Production store links */}
                  {study.storeLinks && (
                    <div className="flex flex-col gap-2 xs:flex-row xs:flex-wrap sm:gap-3">
                      {study.storeLinks.playStoreUrl && (
                        <a
                          href={study.storeLinks.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View Pressensi on Google Play (opens in a new tab)"
                          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] transition-all duration-300 hover:border-[#111111]/30 hover:bg-[#F8F8F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 xs:w-auto"
                        >
                          <Play className="h-4 w-4" aria-hidden="true" />
                          View on Google Play
                        </a>
                      )}

                      {study.storeLinks.appStoreUrl && (
                        <a
                          href={study.storeLinks.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View Pressensi on the App Store (opens in a new tab)"
                          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#EAEAEA] bg-white px-4 py-2.5 text-sm font-semibold text-[#111111] transition-all duration-300 hover:border-[#111111]/30 hover:bg-[#F8F8F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00] focus-visible:ring-offset-2 xs:w-auto"
                        >
                          <Apple className="h-4 w-4" aria-hidden="true" />
                          View on App Store
                        </a>
                      )}
                    </div>
                  )}

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-1 gap-2 xs:grid-cols-2 sm:grid-cols-3 sm:gap-3">
                    {study.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="flex min-w-0 flex-col items-center justify-center rounded-xl border border-[#EAEAEA] bg-white p-4 text-center sm:rounded-2xl sm:p-5"
                      >
                        <span className="break-words text-xl font-bold text-[#111111] lg:text-2xl">
                          {metric.value}
                        </span>
                        <span className="mt-1 break-words text-[11px] font-medium leading-tight text-[#666666]">
                          {metric.label}
                        </span>
                        {metric.caption && (
                          <span className="mt-1 break-words text-[10px] leading-tight text-[#777777]">
                            {metric.caption}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Divider */}
              {studyIndex < caseStudies.length - 1 && (
                <div className="section-divider pt-16" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
