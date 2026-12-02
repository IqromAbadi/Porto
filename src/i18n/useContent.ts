"use client";

import { useMemo } from "react";
import {
  projects,
  caseStudies,
  experiences,
  techCategories,
  stackHighlights,
  type Project,
  type CaseStudyData,
  type Experience,
  type TechCategory,
} from "@/data/portfolio";
import {
  projectsId,
  caseStudiesId,
  experiencesId,
  techCategoriesId,
  stackNamesId,
} from "@/data/portfolio.id";
import { useLanguage } from "./LanguageProvider";

export interface Content {
  projects: Project[];
  caseStudies: CaseStudyData[];
  experiences: Experience[];
  techCategories: TechCategory[];
  stackHighlights: { name: string; icon: string }[];
}

const english: Content = {
  projects,
  caseStudies,
  experiences,
  techCategories,
  stackHighlights,
};

const indonesian: Content = {
  projects: projects.map((p) => ({ ...p, ...projectsId[p.id] })),
  caseStudies: caseStudies.map((c) => {
    const tr = caseStudiesId[c.id];
    return {
      ...c,
      ...tr,
      note: tr.note ?? c.note,
      projectName: tr.projectName ?? c.projectName,
      role: tr.role ?? c.role,
      metrics: c.metrics.map((m, i) => ({ ...m, ...tr.metrics[i] })),
    };
  }),
  experiences: experiences.map((e, i) => ({ ...e, ...experiencesId[i] })),
  techCategories: techCategories.map((c, i) => ({
    ...c,
    name: techCategoriesId[i].name,
    items: c.items.map((it, j) => ({ ...it, name: techCategoriesId[i].items[j] })),
  })),
  stackHighlights: stackHighlights.map((s) => ({
    ...s,
    name: stackNamesId[s.name] ?? s.name,
  })),
};

export function useContent(): Content {
  const { lang } = useLanguage();
  return useMemo(() => (lang === "id" ? indonesian : english), [lang]);
}
