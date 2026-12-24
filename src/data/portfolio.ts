export interface Project {
  id: string;
  name: string;
  description: string;
  impact: string;
  tech: string[];
  color: string;
  image: string;
  gradient: string;
  galleryImages?: string[];
  galleryAlts?: string[];
  note?: string;
}

export interface CaseStudyData {
  id: string;
  projectName: string;
  role: string;
  overview: string;
  highlights: string[];
  tech: string[];
  result?: string[];
  metrics: { label: string; value: string; caption?: string }[];
  note?: string;
  storeLinks?: {
    playStoreUrl?: string;
    appStoreUrl?: string;
    playStoreLabel?: string;
    appStoreLabel?: string;
  };
  gradient: string;
}

export interface TechCategory {
  name: string;
  icon: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  achievements: string[];
}

export interface Education {
  school: string;
  program: string;
  period: string;
  detail?: string;
  certificationsLabel: string;
  certifications: string[];
}

export const projects: Project[] = [
  {
    id: "pressensi",
    name: "Pressensi",
    description:
      "Operator attendance app used at terminal sites, deployed across Java with plans for nationwide expansion.",
    impact: "500+ Monthly Active Devices (Android) • As of December 2026",
    note: "Available as \"Pressensi\" on Google Play and \"My Pressence\" on the App Store.",
    tech: [
      "Flutter",
      "REST API",
      "Geofencing",
      "Firebase",
    ],
    color: "#1D5BD8",
    image: "/projects/pressensi.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: [
      "/projects/pressensi/preview-1.jpg",
      "/projects/pressensi/preview-2.jpg",
      "/projects/pressensi/preview-3.jpg",
      "/projects/pressensi/preview-4.jpg",
      "/projects/pressensi/preview-5.jpg",
      "/projects/pressensi/preview-6.jpg",
    ],
    galleryAlts: [
      "Pressensi home screen with attendance summary and weekly schedule",
      "Pressensi ticket list with open tickets",
      "Pressensi inventory request screen",
      "Pressensi device inspection form",
      "Pressensi listing on Google Play",
      "My Pressence listing on the App Store",
    ],
  },
  {
    id: "itms",
    name: "ITMS",
    description:
      "Android TV monitoring platform for real-time toilet occupancy and facility status across the Domestic and International areas of Soekarno-Hatta Airport. Integrated with IoT sensors that detect each stall's status, giving operations staff a live centralized dashboard.",
    impact: "4 Displays • 2 Domestic, 2 International • 24/7",
    tech: [
      "Flutter",
      "GetX",
      "WebSocket",
      "IoT",
      "MDM",
      "Device Owner Mode",
      "Android TV",
    ],
    color: "#1D5BD8",
    image: "/projects/itms.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: [
      "/projects/itms/preview-1.jpg",
      "/projects/itms/preview-2.jpg",
      "/projects/itms/preview-3.jpg",
      "/projects/itms/preview-4.jpg",
      "/projects/itms/preview-5.jpg",
      "/projects/itms/preview-6.jpg",
    ],
    galleryAlts: [
      "ITMS real-time toilet occupancy display – men's toilet DG.05, Terminal 3 Arrival",
      "ITMS real-time toilet occupancy display – women's toilet DG.05, Terminal 3 Arrival",
      "ITMS license activation screen",
      "ITMS displays installed beside a restroom entrance at Soekarno-Hatta Airport",
      "ITMS displays on both sides of a restroom entrance at the airport",
      "ITMS displays mounted at a restroom corridor entrance at the airport",
    ],
  },
  {
    id: "tilikeen",
    name: "Tilikeen",
    description:
      "IoT-based smart meeting room system used across all meeting rooms at Sarinah Building, Jakarta.",
    impact: "21 Displays • 21 Meeting Rooms • Google Play",
    tech: [
      "Flutter",
      "Clean Architecture",
      "MVVM",
      "Socket.IO",
      "REST API",
    ],
    color: "#1D5BD8",
    image: "/projects/tilikeen.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: [
      "/projects/tilikeen/preview-1.jpg",
      "/projects/tilikeen/preview-2.jpg",
      "/projects/tilikeen/preview-3.jpg",
      "/projects/tilikeen/preview-4.jpg",
      "/projects/tilikeen/preview-5.jpg",
    ],
    galleryAlts: [
      "Tilikeen listing on Google Play",
      "Tilikeen select room screen",
      "Tilikeen room display – Pracanda availability and today's schedule",
      "Tilikeen room display – Aswana with booking QR code and Reserve Now button",
      "Tilikeen tablet mounted on a meeting room wall",
    ],
  },
  {
    id: "mides",
    name: "M-IDES",
    description:
      "Digital learning app used at M-IDES Skadik 502, Subang, West Java, to support education activities.",
    impact: "51 Devices • Huawei Tablets",
    tech: [
      "Flutter",
      "Selfie Attendance",
      "Exam & Quiz",
      "Multimedia (PDF, MP3, MP4)",
      "Optimized for Huawei Tablets",
      "REST API",
    ],
    color: "#1D5BD8",
    image: "/projects/mides.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: [
      "/projects/mides/preview-1.jpg",
      "/projects/mides/preview-2.jpg",
      "/projects/mides/preview-3.jpg",
      "/projects/mides/preview-4.jpg",
      "/projects/mides/preview-5.jpg",
      "/projects/mides/preview-6.jpg",
    ],
    galleryAlts: [
      "M-IDES student dashboard with tasks, attendance schedule, and learning items on a tablet",
      "M-IDES assignment detail screen",
      "M-IDES quiz screen with question navigation",
      "M-IDES video library dashboard",
      "M-IDES live stream screen with live chat",
      "M-IDES video editor rendering a project",
    ],
  },
  {
    id: "incognify",
    name: "Incognify Utility",
    description:
      "Android app for field technicians that unifies the functions of three vehicle IoT device apps — GPS tracker monitoring and configuration plus dashcam access and recordings. Built from authorized reverse-engineering analysis, released on Google Play, and used by the company's operations technicians.",
    impact: "Google Play • 121 I/O Fields",
    tech: [
      "Flutter",
      "GetX",
      "Kotlin",
      "Bluetooth Classic",
      "Bluetooth Low Energy",
      "TCP/HTTP/RTSP",
      "USB Mass Storage",
      "FFmpeg",
      "JADX",
      "apktool",
    ],
    color: "#1D5BD8",
    image: "/projects/incognify_utility/feature.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: ["/projects/incognify_utility/feature.jpg"],
    galleryAlts: ["Incognify Utility app feature graphic"],
  },
];

export const caseStudies: CaseStudyData[] = [
  {
    id: "pressensi-case",
    projectName: "Pressensi (Android) · My Pressence (iOS)",
    role: "Mobile Engineer",
    overview:
      "Operator attendance app used at terminal sites, deployed across Java with plans for nationwide expansion.",
    highlights: [
      "Built the attendance app end to end with Flutter for Android and iOS.",
      "Implemented selfie attendance with geofencing location validation.",
      "Built operational features: departure schedules, trip history, equipment inspection, leave requests, inventory, ticketing, and productivity monitoring.",
      "Owned build, signing, and deployment to Google Play and the App Store.",
      "Contributed to a system being prepared for nationwide scale.",
      "Collaborated with the backend team on reliability and operational data sync.",
    ],
    tech: [
      "Flutter",
      "REST API",
      "Geofencing",
      "Firebase",
    ],
    metrics: [
      { label: "Monthly Active Devices", value: "500+", caption: "Android" },
      { label: "Crash Rate", value: "0.00%", caption: "Latest release" },
      { label: "Installs on Latest Version", value: "77%" },
    ],
    note: "Available as \"Pressensi\" on Google Play and \"My Pressence\" on the App Store. Metrics as of December 2026.",
    storeLinks: {
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.ads.pressensi",
      appStoreUrl: "https://apps.apple.com/id/app/my-pressence/id6753669016",
      playStoreLabel: "Google Play (Pressensi)",
      appStoreLabel: "App Store (My Pressence)",
    },
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "itms-case",
    projectName: "ITMS — Integrated Toilet Management System",
    role: "Mobile Engineer",
    overview:
      "Android TV monitoring platform for real-time toilet occupancy and facility status across the Domestic and International areas of Soekarno-Hatta Airport. Integrated with IoT sensors that detect each stall's status, giving operations staff a live centralized dashboard.",
    highlights: [
      "Designed and built the monitoring app with Flutter and GetX.",
      "Integrated IoT sensors over WebSocket for real-time data sync.",
      "Built a live dashboard showing the status of every toilet stall.",
      "Built a dedicated Android TV app running stably 24/7 on 4 operational displays.",
      "Implemented Device Owner Mode for full control of Android TV devices.",
      "Integrated MDM for remote management: app install, update and removal, device reboot, app launch, and kiosk mode.",
      "Built an app licensing system so devices run only during an active license period.",
      "Optimized performance for long-term stability in an airport environment.",
    ],
    tech: [
      "Flutter",
      "GetX",
      "WebSocket",
      "IoT",
      "MDM",
      "Device Owner Mode",
      "Android TV",
    ],
    result: [
      "Successfully deployed across Domestic and International terminals at Soekarno-Hatta Airport. The system provides real-time toilet occupancy monitoring, enables remote device management, and maintains 24/7 operational stability — setting a new standard for smart facility management in Indonesian airports.",
      "Running 24/7 on 4 operational displays at Soekarno-Hatta Airport — 2 in the Domestic terminal and 2 in the International terminal.",
    ],
    metrics: [
      { label: "Deployment", value: "Soekarno-Hatta" },
      { label: "Platform", value: "Android TV" },
      { label: "Protocol", value: "WebSocket IoT" },
    ],
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "tilikeen-case",
    projectName: "Tilikeen — Smart Meeting Room System",
    role: "Mobile Engineer",
    overview:
      "IoT-based smart meeting room system used across all meeting rooms at Sarinah Building, Jakarta.",
    highlights: [
      "Built the app end to end with Flutter using Clean Architecture.",
      "Applied feature-based MVVM for modularity and maintainability.",
      "Implemented room booking, usage schedules, and real-time availability status.",
      "Integrated Socket.IO for real-time sync between frontend and backend.",
      "Built room condition monitoring (temperature, humidity, occupancy count).",
      "Deployed on 21 displays across 21 meeting rooms (one display per room); published on Google Play.",
    ],
    tech: [
      "Flutter",
      "Clean Architecture",
      "MVVM",
      "Socket.IO",
      "REST API",
    ],
    result: [
      "Successfully deployed across all 21 meeting rooms at Sarinah Building, Jakarta, with publication on Google Play Store. The platform delivers real-time room availability, instant booking, environmental monitoring, and a seamless user experience for building management and tenants alike.",
    ],
    metrics: [
      { label: "Displays / Rooms", value: "21", caption: "1 display per meeting room" },
      { label: "Location", value: "Sarinah" },
      { label: "Store", value: "Play Store" },
    ],
    storeLinks: {
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.ayodya.tilikeen",
    },
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "mides-case",
    projectName: "M-IDES",
    role: "Mobile Engineer",
    overview:
      "Digital learning app used at M-IDES Skadik 502, Subang, West Java, to support education activities.",
    highlights: [
      "Designed and built the digital learning platform from scratch with Flutter.",
      "Implemented selfie attendance, exams, quizzes, assignments, and event scheduling.",
      "Supports learning materials in MP3, MP4, and PDF.",
      "Optimized for Huawei tablets and deployed on 51 devices.",
      "Integrated frontend and backend via REST API for stable digital learning.",
    ],
    tech: [
      "Flutter",
      "Selfie Attendance",
      "Exam & Quiz",
      "Multimedia (PDF, MP3, MP4)",
      "Optimized for Huawei Tablets",
      "REST API",
    ],
    result: [
      "Successfully deployed at M-IDES Skadik 502, Subang — West Java. The platform enables digital attendance tracking, online examinations and quizzes, assignment management, and multimedia learning — transforming the educational experience for students and instructors with a modern, tablet-optimized mobile solution.",
    ],
    metrics: [
      { label: "Location", value: "Subang, Jabar" },
      { label: "Platform", value: "Huawei Tablet" },
      { label: "Devices", value: "51" },
    ],
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "incognify-case",
    projectName: "Incognify Utility",
    role: "Mobile Engineer",
    overview:
      "Android app for field technicians that unifies the functions of three vehicle IoT device apps — GPS tracker monitoring and configuration plus dashcam access and recordings. Built from authorized reverse-engineering analysis, released on Google Play, and used by the company's operations technicians.",
    highlights: [
      "Built solo with Flutter and GetX, from analysis, architecture, and UI design to release.",
      "Analyzed three Android APKs with JADX and apktool, assisted by AI, to map protocols, user flows, and data models for reimplementation.",
      "Integrated Bluetooth Classic, TCP/HTTP/RTSP, and USB Mass Storage, including native Kotlin platform channels.",
      "Built ASCII and binary protocol parsers with CRC validation to display firmware, IMEI, GNSS position, GSM status, and 121 I/O fields.",
      "Built dashcam live view, recording download and conversion with FFmpeg, and direct playback from TF cards.",
      "Implemented confirmation before sensitive actions, APN password masking in logs, and HTML report export.",
      "Developed a Bluetooth Low Energy electronic seal module, tested on real hardware and not yet released.",
    ],
    tech: [
      "Flutter",
      "GetX",
      "Kotlin",
      "Bluetooth Classic",
      "Bluetooth Low Energy",
      "TCP/HTTP/RTSP",
      "USB Mass Storage",
      "FFmpeg",
      "JADX",
      "apktool",
    ],
    metrics: [
      { label: "I/O Fields", value: "121" },
    ],
    storeLinks: {
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.ayodya.teltonika",
    },
    gradient: "from-primary-500 to-teal-500",
  },
];

export const techCategories: TechCategory[] = [
  {
    name: "Mobile Development",
    icon: "Smartphone",
    items: [
      "Flutter",
      "Dart",
      "Kotlin",
      "Android",
      "iOS",
      "Android TV",
    ],
  },
  {
    name: "Architecture & State Management",
    icon: "Layers",
    items: [
      "Clean Architecture",
      "MVVM",
      "Feature-based Architecture",
      "GetX",
    ],
  },
  {
    name: "API & Real-Time",
    icon: "Webhook",
    items: [
      "REST API",
      "WebSocket",
      "Socket.IO",
      "JSON",
      "IoT Integration",
    ],
  },
  {
    name: "Cloud & Services",
    icon: "Cloud",
    items: [
      "Firebase",
      "Firebase Authentication",
      "Third-party Integrations",
    ],
  },
  {
    name: "Device Management",
    icon: "ShieldCheck",
    items: [
      "MDM",
      "Device Owner Mode",
      "Kiosk Mode",
      "Remote Update/Install/Reboot",
    ],
  },
  {
    name: "Hardware & Media",
    icon: "Bluetooth",
    items: [
      "Bluetooth Classic",
      "Bluetooth Low Energy",
      "TCP Socket",
      "USB Mass Storage",
      "FFmpeg",
      "RTSP",
      "WebView",
    ],
  },
  {
    name: "UI/UX",
    icon: "Figma",
    items: [
      "Figma",
      "UI Slicing",
      "Responsive Design",
      "Design System Implementation",
    ],
  },
  {
    name: "Testing & Quality",
    icon: "FlaskConical",
    items: [
      "Unit Testing",
      "Widget Testing",
      "Functional Testing",
      "Code Review",
      "Refactoring",
      "Performance Optimization",
    ],
  },
  {
    name: "Analysis",
    icon: "Search",
    items: [
      "Reverse Engineering",
      "JADX",
      "apktool",
    ],
  },
  {
    name: "Deployment",
    icon: "Rocket",
    items: [
      "Build",
      "Signing",
      "Versioning",
      "Google Play & App Store Release",
    ],
  },
  {
    name: "AI-Assisted Development",
    icon: "Sparkles",
    items: [
      "ChatGPT",
      "GitHub Copilot",
      "DeepSeek",
      "AI agents for code analysis, debugging, refactoring, test scenarios, and technical documentation",
    ],
  },
  {
    name: "Additional",
    icon: "Cpu",
    items: [
      "Swift (basic)",
      "Git",
      "Technical Documentation",
      "Problem Solving",
      "Systems & Networking Fundamentals",
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "Mobile Engineer",
    company: "PT Ayodya Dialog Semesta",
    period: "Oct 2024 – Present",
    achievements: [
      "Build production apps for clients end to end (including ITMS, Pressensi, and Tilikeen), from planning and architecture to coding, integration, and launch.",
      "Built an Android TV monitoring app running 24/7 on 4 operational displays at Soekarno-Hatta Airport (2 Domestic, 2 International terminals).",
      "Released Pressensi on Google Play and the App Store; as of December 2026 it serves 500+ monthly active devices with a 0.00% crash rate on the latest release.",
      "Apply feature-based Clean Architecture and MVVM to keep code modular and maintainable.",
      "Provide technical direction and code review for freelance developers to maintain code quality standards.",
      "Run initial testing before handoff to QA, and write technical documentation and user guides for operations and maintenance.",
    ],
  },
  {
    role: "Mobile Application Developer",
    company: "Freelance",
    period: "Dec 2023 – 2024",
    achievements: [
      "Built mobile apps from scratch with Flutter for clients, including laundry management, clinic services, and home cleaning.",
      "Translated client User Requirement Specifications into UI designs and app features.",
      "Integrated Firebase, REST APIs, and WhatsApp for operations and customer communication.",
      "Managed the full cycle from planning and testing to handover with documentation.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Universitas Amikom Purwokerto",
    program: "Bachelor of Informatics",
    period: "2021 – 2025",
    detail: "GPA 3.88",
    certificationsLabel: "Certifications",
    certifications: [
      "Red Hat System Administration I (RH124)",
      "Microsoft DOT (Desktop Office Training)",
      "English Certification",
      "MBKM Course Batch 6: Mobile Application Development",
    ],
  },
  {
    school: "SMK Kesatrian Purwokerto",
    program: "Computer and Network Engineering",
    period: "2018 – 2021",
    certificationsLabel: "Certificate",
    certifications: ["Certificate of Competency (PT Telkom Indonesia)"],
  },
];

export const stackHighlights: { name: string; icon: string }[] = [
  { name: "Flutter", icon: "Smartphone" },
  { name: "Dart", icon: "Target" },
  { name: "Android", icon: "Bot" },
  { name: "iOS", icon: "Apple" },
  { name: "Android TV", icon: "Tv" },
  { name: "Kotlin", icon: "Code" },
  { name: "Clean Architecture", icon: "Layers" },
  { name: "MVVM", icon: "Boxes" },
  { name: "GetX", icon: "Zap" },
  { name: "REST API", icon: "Webhook" },
  { name: "WebSocket", icon: "Radio" },
  { name: "Socket.IO", icon: "Plug" },
  { name: "Firebase", icon: "Flame" },
  { name: "Bluetooth Classic", icon: "Bluetooth" },
  { name: "IoT Integration", icon: "Cpu" },
  { name: "FFmpeg", icon: "Film" },
  { name: "RTSP", icon: "Video" },
  { name: "Google Play", icon: "Play" },
  { name: "App Store", icon: "Store" },
  { name: "MDM", icon: "ShieldCheck" },
  { name: "Device Owner Mode", icon: "Lock" },
  { name: "Kiosk Mode", icon: "Monitor" },
  { name: "Figma", icon: "Figma" },
  { name: "AI-Assisted Development", icon: "Sparkles" },
];

export const contactInfo = {
  email: "iqromabadi15@gmail.com",
  linkedin: "https://www.linkedin.com/in/iqromabadi",
  whatsapp: "+6282136987734",
};
