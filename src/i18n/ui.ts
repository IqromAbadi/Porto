export type Lang = "en" | "id";

const en = {
  nav: {
    work: "Work",
    caseStudies: "Case Studies",
    stack: "Stack",
    experience: "Experience",
    contact: "Contact",
    menu: "Toggle menu",
    language: "Language",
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
    headline: ["Let's Build", "Great Mobile", "Products", "Together"],
    intro:
      "Interested in building scalable mobile applications or collaborating on your next product? I'd love to hear from you.",
    sendEmail: "Send Email",
    downloadCv: "Download CV",
    linkedinValue: "Connect with me",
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

export type Dict = typeof en;

const id: Dict = {
  nav: {
    work: "Karya",
    caseStudies: "Studi Kasus",
    stack: "Stack",
    experience: "Pengalaman",
    contact: "Kontak",
    menu: "Buka/tutup menu",
    language: "Bahasa",
  },
  hero: {
    titleTop: "PRODUK MOBILE",
    titleAccent: "YANG SKALABEL",
    intro:
      "Saya Iqrom Abadi, mobile engineer yang membangun aplikasi Flutter untuk Android dan iOS. Aplikasi saya menjalankan monitoring IoT real-time di Bandara Soekarno-Hatta dan absensi harian tim lapangan di seluruh Pulau Jawa.",
    stats: [
      { value: "5", label: "Aplikasi Produksi" },
      { value: "500+", label: "Perangkat Aktif Bulanan" },
      { value: "24/7", label: "Operasional Bandara" },
    ],
    statsNote: "Statistik per Desember 2026",
    scroll: "Gulir",
  },
  projects: {
    eyebrow: "Portofolio",
    title: "Karya Pilihan",
    impact: "Dampak",
  },
  caseStudy: {
    eyebrow: "Studi Mendalam",
    title: "Studi Kasus",
    intro:
      "Tinjauan mendalam tentang arsitektur, tantangan, dan dampak dari aplikasi mobile enterprise terpenting yang pernah saya bangun.",
    problem: "Masalah",
    challenge: "Tantangan",
    solution: "Solusi",
    result: "Hasil",
    role: "Peran:",
    architecture: "Ikhtisar Arsitektur",
    techStack: "Stack Teknologi",
    viewOnPlay: "Lihat di Google Play",
    viewOnAppStore: "Lihat di App Store",
    newTab: "(dibuka di tab baru)",
    playAria: (app: string) => `Lihat ${app} di Google Play (dibuka di tab baru)`,
    appStoreAria: (app: string) =>
      `Lihat ${app} di App Store (dibuka di tab baru)`,
  },
  experience: { eyebrow: "Karier", title: "Pengalaman" },
  techStack: {
    eyebrow: "Keahlian",
    title: "Stack Teknologi",
    levels: { expert: "ahli", advanced: "mahir", proficient: "cakap" },
    quote:
      "Dibangun dengan prinsip Clean Architecture untuk aplikasi enterprise yang mudah dirawat dan skalabel",
  },
  stack: { title: "Stack di Produksi" },
  contact: {
    eyebrow: "Kontak",
    headline: ["Mari Bangun", "Produk Mobile", "Hebat", "Bersama"],
    intro:
      "Tertarik membangun aplikasi mobile yang skalabel atau berkolaborasi di produk berikutnya? Saya senang mendengar dari Anda.",
    sendEmail: "Kirim Email",
    downloadCv: "Unduh CV",
    linkedinValue: "Terhubung dengan saya",
  },
  footer: { rights: "Hak cipta dilindungi." },
  gallery: {
    screens: (total: number) =>
      total === 1
        ? "Ketuk untuk memperbesar."
        : `${total} layar. Ketuk untuk memperbesar.`,
    previous: "Gambar sebelumnya",
    next: "Gambar berikutnya",
    closePreview: "Tutup pratinjau",
    closeGallery: "Tutup galeri",
    noPreviews: "Tidak ada pratinjau",
    previewOf: (name: string) => `Pratinjau ${name}`,
    open: (name: string, n: number) => `Buka pratinjau ${name} ${n}`,
    goTo: (n: number) => `Ke gambar ${n}`,
    defaultAlt: (name: string, n: number) => `Pratinjau ${name} ${n}`,
    counter: (name: string, i: number, total: number) =>
      `${name}, ${i} dari ${total}`,
  },
};

export const dictionaries: Record<Lang, Dict> = { en, id };
