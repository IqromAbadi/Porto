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
  //duration: string;
  problem: string;
  challenge: string;
  solution: string;
  architecture: string[];
  result: string | string[];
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
  items: { name: string; level: "expert" | "advanced" | "proficient" }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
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
      "Enterprise attendance platform used by operators and technicians across Indonesia. Selfie-based check-in with geofencing, scheduling, inspection, inventory, and ticketing modules.",
    impact: "500+ Monthly Active Devices • 77% Latest Version • Android + iOS",
    note: 'Available as "Pressensi" on Google Play and "My Pressence" on the App Store.',
    tech: ["Flutter", "REST API", "Geofencing", "Firebase", "Android", "iOS"],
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
    id: "incognify",
    name: "Incognify Utility",
    description:
      "Third-party Android app for connecting, monitoring, and managing compatible Teltonika trackers over Bluetooth Classic, plus live view and recording downloads for 4G dashcams and MDVRs over the device's Wi-Fi. Not an official Teltonika app. Published on Google Play.",
    impact: "Google Play • GPS trackers + dashcams in one app",
    tech: ["Flutter", "GetX", "Kotlin", "Bluetooth Classic", "FFmpeg", "WebView"],
    color: "#1D5BD8",
    image: "/projects/incognify_utility/feature.jpg",
    gradient: "from-primary-500/10 to-teal-500/5",
    galleryImages: ["/projects/incognify_utility/feature.jpg"],
    galleryAlts: ["Incognify Utility app feature graphic"],
  },
  {
    id: "itms",
    name: "ITMS",
    description:
      "Integrated Toilet Management System — a real-time monitoring platform deployed at Soekarno-Hatta International Airport. Tracks facility conditions via IoT sensors with Android TV dashboard for 24/7 operational display across Domestic and International terminals.",
    impact: "Deployed at Soekarno-Hatta Airport",
    tech: ["Flutter", "GetX", "WebSocket", "IoT", "Android TV", "MDM"],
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
      "Smart Meeting Room system for all meeting rooms at Sarinah Building, Jakarta. IoT-based room booking, real-time availability, and environmental monitoring, deployed on 21 displays across 21 meeting rooms at Sarinah Building, Jakarta. Published on Google Play Store.",
    impact: "21 Displays • 21 Meeting Rooms • Google Play Store",
    tech: ["Flutter", "Clean Architecture", "MVVM", "Socket.IO", "REST API"],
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
      "Digital learning platform for M-IDES Skadik 502, Subang — West Java. Supports attendance, exams, quizzes, assignments, and event scheduling with multimedia learning materials.",
    impact: "Educational Platform • Huawei Tablets",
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
];

export const caseStudies: CaseStudyData[] = [
  {
    id: "pressensi-case",
    projectName: "Pressensi — Nationwide Attendance",
    role: "Mobile Engineer",
    problem:
      "Field operators across Indonesia's industrial sites needed a reliable attendance system that validates physical presence, supports complex operational workflows, and scales from regional to national deployment — replacing fragmented manual processes.",
    challenge:
      "Deliver a dual-platform (Android & iOS) attendance application with selfie verification and geofencing validation, while integrating scheduling, inspection, inventory, ticketing, and productivity monitoring — all with reliable offline-capable data synchronization.",
    solution:
      "Built the application end-to-end using Flutter for both Android and iOS. Implemented selfie-based attendance with GPS geofencing, departure scheduling, travel history, equipment inspection, leave management, inventory tracking, ticketing, and productivity monitoring modules. Managed build signing and deployment to both Google Play Store and App Store in close collaboration with backend teams.",
    architecture: [
      "Flutter with dual-platform deployment",
      "Selfie attendance with geofencing validation",
      "REST API for enterprise backend integration",
      "Firebase for real-time data synchronization",
      "Google Play Store & App Store publishing",
    ],
    result:
      "Used by operators and technicians across Indonesia and published on both stores: Pressensi (Android) · My Pressence (iOS). As of December 2026 on Android, the app reaches 500+ monthly active devices, has a 0.00% crash rate on the latest release, and 77% of installs are on the latest version.",
    metrics: [
      {
        label: "Monthly Active Devices",
        value: "500+",
        caption: "Android · Dec 2026",
      },
      {
        label: "Crash Rate",
        value: "0.00%",
        caption: "Latest release",
      },
      {
        label: "Latest Version",
        value: "77%",
        caption: "Of installs",
      },
    ],
    note: 'Available as "Pressensi" on Google Play and "My Pressence" on the App Store.',
    storeLinks: {
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.ads.pressensi",
      appStoreUrl:
        "https://apps.apple.com/id/app/my-pressence/id6753669016",
      playStoreLabel: "Google Play (Pressensi)",
      appStoreLabel: "App Store (My Pressence)",
    },
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "incognify-case",
    projectName: "Incognify Utility: Tracker & Dashcam Toolkit",
    role: "Mobile Engineer",
    problem:
      "Checking a vehicle's Teltonika GPS tracker and its 4G dashcam or MDVR meant switching between two separate vendor tools: one to read tracker status over Bluetooth, another to watch and pull video over Wi-Fi. Our team needed both jobs in a single Android app it could maintain and publish.",
    challenge:
      "Both devices had to be driven at the protocol level. The tracker mixes ASCII commands and binary FMBX frames with CRC-16 on one Bluetooth RFCOMM channel, and its data arrives split, merged, or cut across reads. The dashcam side uses XML messages over TCP and raw H.264 frames. Any command that changes a device (configuration, counter reset, reboot) also had to be impossible to send by accident.",
    solution:
      "Built the app end to end in Flutter with GetX, with a Kotlin bridge for Bluetooth Classic. A stream decoder separates ASCII lines from binary frames, checks CRC-16, and parses TLV fields, keeping unknown fields as raw data instead of guessing their meaning. A handshake state machine handles timeouts and auto-reconnect. Reads run automatically; every write, reset, and reboot needs operator confirmation and passes a server-domain guard first. On the dashcam side, a TCP client drives the MDVR, live video is relayed to a local player, and recordings download in a background isolate, convert to MP4 with FFmpeg, and save to the gallery.",
    architecture: [
      "Flutter with GetX, layered into app, data, domain, and core",
      "Kotlin platform channels for Bluetooth Classic RFCOMM (SPP)",
      "CRC-16 checked FMBX frames and TLV parsing",
      "XML over TCP for MDVR control and H.264 live relay",
      "FFmpeg conversion of downloaded recordings to MP4",
      "WebView for the device's own web UI in 6 languages",
    ],
    result: [
      "Published on Google Play as Incognify Utility, a third-party Android app that is not an official Teltonika app. On a physical FMB130 tracker, the app completes the full handshake, reads the server configuration, shows device info, and resets GPRS counters, each confirmed on hardware.",
      "54 test files cover the protocol parsers, CRC framing, reset-counter edge cases (split frames, timeouts, disconnects), and the dashcam flows, which run against a fake device over real sockets.",
    ],
    metrics: [
      { label: "I/O fields", value: "121", caption: "Per device & firmware" },
      { label: "Languages", value: "6", caption: "Synced with device web UI" },
      { label: "Test files", value: "54", caption: "Protocol, UI, fake device" },
    ],
    storeLinks: {
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.ayodya.teltonika",
    },
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "itms-case",
    projectName: "ITMS — Airport IoT Monitoring",
    role: "Mobile Engineer",
    problem:
      "Soekarno-Hatta International Airport needed a centralized, real-time monitoring system to track toilet facility conditions across Domestic and International terminals. Manual inspection was slow, inconsistent, and couldn't provide instant operational awareness for 24/7 airport operations.",
    challenge:
      "Build a resilient IoT-integrated monitoring platform that runs 24/7 on Android TV devices, communicates with sensor hardware in real-time via WebSocket, supports remote device management at scale, and enforces software licensing to prevent unauthorized usage.",
    solution:
      "Developed the complete Android TV application using Flutter and GetX. Integrated IoT sensors via WebSocket for real-time occupancy data synchronization. Implemented Device Owner Mode for full device control, Mobile Device Management (MDM) for remote operations, and a licensing system for access control. Optimized for long-term stability in operational environments.",
    architecture: [
      "Flutter with GetX state management",
      "WebSocket for real-time IoT sensor integration",
      "Android TV optimized dashboard interface",
      "Device Owner Mode for kiosk-style control",
      "MDM: remote update, install, reboot, kiosk mode",
      "Application licensing system for access control",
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
    projectName: "Tilikeen — Smart Meeting Room",
    role: "Mobile Engineer",
    problem:
      "Sarinah Building, a premium commercial space in Jakarta, struggled with fragmented meeting room management — double bookings, underutilized rooms, and no real-time visibility into room conditions and availability across 21 meeting spaces.",
    challenge:
      "Build a comprehensive IoT-integrated smart meeting room platform that handles real-time booking, environmental monitoring (temperature, humidity, occupancy), and instant status updates across all 21 rooms — with a polished mobile experience ready for Google Play Store publication.",
    solution:
      "Developed the complete application end-to-end using Flutter with Clean Architecture and Feature-Based MVVM. Integrated Socket.IO for real-time synchronization, built booking and scheduling modules, and connected IoT sensors for environmental monitoring. Published the final application to Google Play Store.",
    architecture: [
      "Flutter with Clean Architecture foundation",
      "Feature-Based MVVM for modular organization",
      "Socket.IO for real-time room status sync",
      "REST API for booking and scheduling operations",
      "IoT sensors: temperature, humidity, occupancy",
      "Published on Google Play Store",
    ],
    result:
      "Successfully deployed across all 21 meeting rooms at Sarinah Building, Jakarta, with publication on Google Play Store. The platform delivers real-time room availability, instant booking, environmental monitoring, and a seamless user experience for building management and tenants alike.",
    metrics: [
      { label: "Displays / Rooms", value: "21", caption: "1 display per meeting room" },
      { label: "Location", value: "Sarinah" },
      { label: "Store", value: "Play Store" },
    ],
    storeLinks: {
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.ayodya.tilikeen",
    },
    gradient: "from-primary-500 to-teal-500",
  },
  {
    id: "mides-case",
    projectName: "M-IDES — Digital Learning Platform",
    role: "Mobile Engineer",
    problem:
      "M-IDES Skadik 502 in Subang, West Java, needed a modern digital learning platform to replace traditional classroom-bound education methods. Students and instructors lacked a centralized system for attendance tracking, online examinations, assignments, and access to multimedia learning materials.",
    challenge:
      "Build a comprehensive e-learning platform from scratch that supports selfie-based attendance, online exams, quizzes, assignments, event scheduling, and multimedia content (MP3, MP4, PDF) — all optimized for Huawei tablet devices used in the learning environment.",
    solution:
      "Designed and developed the complete learning platform using Flutter. Implemented selfie attendance for student verification, examination and quiz modules with automated scoring, assignment submission workflows, event scheduling, and multimedia learning material access. Optimized the entire application for smooth performance on Huawei tablet hardware.",
    architecture: [
      "Flutter with custom learning modules",
      "Selfie attendance verification system",
      "Exam, quiz, and assignment modules",
      "Multimedia support: MP3, MP4, PDF",
      "Optimized for Huawei tablet devices",
      "REST API for backend integration",
    ],
    result:
      "Successfully deployed at M-IDES Skadik 502, Subang — West Java. The platform enables digital attendance tracking, online examinations and quizzes, assignment management, and multimedia learning — transforming the educational experience for students and instructors with a modern, tablet-optimized mobile solution.",
    metrics: [
      { label: "Location", value: "Subang, Jabar" },
      { label: "Platform", value: "Huawei Tablet" },
      { label: "Devices", value: "51" },
    ],
    gradient: "from-primary-600 to-primary-400",
  },
];

export const techCategories: TechCategory[] = [
  {
    name: "Mobile Development",
    icon: "Smartphone",
    items: [
      { name: "Flutter (Dart)", level: "expert" },
      { name: "Android", level: "advanced" },
      { name: "iOS", level: "advanced" },
      { name: "Android TV", level: "advanced" },
    ],
  },
  {
    name: "Architecture",
    icon: "Cpu",
    items: [
      { name: "Clean Architecture", level: "expert" },
      { name: "MVVM (Feature-Based)", level: "expert" },
      { name: "GetX", level: "expert" },
    ],
  },
  {
    name: "Integration",
    icon: "Layers",
    items: [
      { name: "REST API", level: "expert" },
      { name: "WebSocket", level: "advanced" },
      { name: "Socket.IO", level: "advanced" },
      { name: "Firebase", level: "advanced" },
    ],
  },
  {
    name: "Deployment & Tools",
    icon: "Cloud",
    items: [
      { name: "Play Store & App Store", level: "advanced" },
      { name: "MDM (Remote Mgmt)", level: "advanced" },
      { name: "Figma to Flutter", level: "advanced" },
      { name: "Device Owner Mode", level: "advanced" },
      { name: "AI-Assisted Development", level: "advanced" },
      { name: "Agentic Development Workflow", level: "advanced" },
    ],
  },
];

export const experiences: Experience[] = [
  {
    role: "Mobile Engineer",
    company: "PT Ayodya Dialog Semesta",
    period: "Oct 2024 — Present",
    description:
      "Building and shipping enterprise mobile applications end to end using Flutter.",
    achievements: [
      "Developed client production apps end-to-end (including ITMS, Pressensi, and Tilikeen) — from planning and architecture to integration and release.",
      "Built an Android TV monitoring app running 24/7 on 4 operational displays at Soekarno-Hatta Airport (2 Domestic, 2 International terminals).",
      "Shipped Pressensi to Google Play and the App Store — 500+ monthly active devices as of December 2026, with a 0.00% crash rate on the latest release.",
      "Applied Clean Architecture and feature-based MVVM to keep codebases modular and maintainable.",
      "Provided technical direction and code reviews for freelance developers to maintain code quality standards.",
      "Ran initial testing before QA handoff and wrote technical documentation and user guides for operations and maintenance.",
    ],
  },
  {
    role: "Mobile Application Developer",
    company: "Freelance",
    period: "Dec 2023 — 2024",
    description:
      "Built custom mobile applications for local service businesses.",
    achievements: [
      "Built client mobile apps from scratch with Flutter for local service businesses.",
      "Translated client requirements (User Requirement Specifications) into UI designs and app features.",
      "Integrated Firebase, REST APIs, and WhatsApp for operations and customer communication.",
      "Managed the full cycle from planning and testing to handover and documentation.",
    ],
  },
];

export const education: Education[] = [
  {
    school: "Universitas Amikom Purwokerto",
    program: "Bachelor of Informatics",
    period: "2021 — 2025",
    detail: "GPA 3.88",
    certificationsLabel: "Certifications",
    certifications: [
      "Red Hat System Administration I (RH124)",
      "Microsoft DOT (Desktop Office Training)",
      "English Certification",
      "MBKM Batch 6: Mobile Application Development",
    ],
  },
  {
    school: "SMK Kesatrian Purwokerto",
    program: "Computer and Network Engineering",
    period: "2018 — 2021",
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
  { name: "Geofencing", icon: "MapPin" },
  { name: "IoT", icon: "Cpu" },
  { name: "FFmpeg", icon: "Film" },
  { name: "Google Play", icon: "Play" },
  { name: "App Store", icon: "Store" },
  { name: "MDM", icon: "ShieldCheck" },
  { name: "Device Owner Mode", icon: "Lock" },
  { name: "Figma to Flutter", icon: "Figma" },
  { name: "AI-Assisted Dev", icon: "Sparkles" },
  { name: "Agentic Workflow", icon: "Workflow" },
];

export const contactInfo = {
  email: "iqromabadi15@gmail.com",
  linkedin: "https://www.linkedin.com/in/iqromabadi",
  //github: 'https://github.com/iqromabadi',
  whatsapp: "+6282136987734",
};
