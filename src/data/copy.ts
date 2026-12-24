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
    titleTop: "Mobile",
    titleAccent: "Engineer",
    intro:
      "Mobile Engineer building Flutter apps end to end for Android, iOS, Android TV, and tablets — from architecture and UI/UX implementation to REST API and real-time integration, testing, and release to Google Play and the App Store. My apps run in real operations: 24/7 IoT monitoring at Soekarno-Hatta Airport, location-based attendance on 500+ monthly active devices, smart meeting rooms, and digital learning.",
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
      "A closer look at each production app: what it does, what I built, and the numbers behind it.",
    overview: "Overview",
    highlights: "What I Built",
    builtWith: "Built With",
    result: "Results",
    role: "Role:",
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
    eyebrow: "Skills",
    title: "Technology Stack",
    intro:
      "Strong in Clean Architecture, MVVM, GetX, Firebase, WebSocket, and Socket.IO, and I use AI responsibly for code analysis, debugging, refactoring, and technical documentation.",
  },
  stack: { title: "Stack in Production" },
  contact: {
    eyebrow: "Contact",
    intro:
      "Interested in working together on a mobile product? I'd love to hear from you.",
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
