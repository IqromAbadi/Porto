// UI copy (English).
export const t = {
  nav: {
    work: "Work",
    caseStudies: "Case Studies",
    caseStudiesShort: "Cases",
    stack: "Stack",
    experience: "Experience",
    education: "Education",
    educationShort: "Edu",
    contact: "Contact",
  },
  hero: {
    titleTop: "BUILDING SCALABLE",
    titleAccent: "MOBILE PRODUCTS",
    intro:
      "I'm Iqrom Abadi, a mobile engineer building Flutter apps for Android and iOS. My apps run real-time IoT monitoring at Soekarno-Hatta Airport and daily attendance for field teams across Java.",
    stats: [
      { value: "5", label: "Production Apps" },
      { value: "500+", label: "Monthly Active Devices" },
      { value: "24/7", label: "Airport Operations" },
    ],
    statsNote: "Stats as of December 2026",
    scroll: "Scroll",
  },
  projects: {
    eyebrow: "Portfolio",
    title: "Selected Works",
    impact: "Impact",
  },
  caseStudy: {
    eyebrow: "Deep Dive",
    title: "Case Studies",
    intro:
      "An in-depth look at the architecture, challenges, and impact behind the most significant enterprise mobile applications I've built.",
    problem: "The Problem",
    challenge: "The Challenge",
    solution: "The Solution",
    result: "The Result",
    role: "Role:",
    architecture: "Architecture Overview",
    techStack: "Technology Stack",
    viewOnPlay: "View on Google Play",
    viewOnAppStore: "View on App Store",
    newTab: "(opens in a new tab)",
    playAria: (app: string) => `View ${app} on Google Play (opens in a new tab)`,
    appStoreAria: (app: string) =>
      `View ${app} on the App Store (opens in a new tab)`,
  },
  experience: { eyebrow: "Career", title: "Experience" },
  education: { eyebrow: "Background", title: "Education & Certifications" },
  techStack: {
    eyebrow: "Expertise",
    title: "Technology Stack",
    levels: { expert: "expert", advanced: "advanced", proficient: "proficient" },
    quote:
      "Built with Clean Architecture principles for maintainable, scalable enterprise applications",
  },
  stack: { title: "Stack in Production" },
  contact: {
    eyebrow: "Contact",
    intro:
      "Interested in building scalable mobile applications or collaborating on your next product? I'd love to hear from you.",
    sendEmail: "Send Email",
    downloadCv: "Download CV",
    linkedinValue: "Connect with me",
    whatsappValue: "Chat with me",
  },
  footer: { rights: "All rights reserved." },
  gallery: {
    screens: (total: number) =>
      total === 1 ? "Tap to enlarge." : `${total} screens. Tap to enlarge.`,
    previous: "Previous image",
    next: "Next image",
    closePreview: "Close preview",
    closeGallery: "Close gallery",
    noPreviews: "No previews",
    previewOf: (name: string) => `${name} preview`,
    open: (name: string, n: number) => `Open ${name} preview ${n}`,
    goTo: (n: number) => `Go to image ${n}`,
    defaultAlt: (name: string, n: number) => `${name} preview ${n}`,
    counter: (name: string, i: number, total: number) =>
      `${name}, ${i} of ${total}`,
  },
};
