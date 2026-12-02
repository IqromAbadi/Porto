// Indonesian copy. Only translatable fields live here; everything else
// (tech lists, URLs, images, numbers) comes from portfolio.ts.

export const projectsId: Record<
  string,
  { description: string; impact: string; note?: string; galleryAlts?: string[] }
> = {
  pressensi: {
    description:
      "Platform absensi enterprise yang dipakai operator dan teknisi di seluruh Indonesia. Check-in berbasis selfie dengan geofencing, plus modul penjadwalan, inspeksi, inventaris, dan tiket.",
    impact: "500+ Perangkat Aktif Bulanan • 77% Versi Terbaru • Android + iOS",
    note: 'Tersedia sebagai "Pressensi" di Google Play dan "My Pressence" di App Store.',
    galleryAlts: [
      "Beranda Pressensi dengan ringkasan kehadiran dan jadwal mingguan",
      "Daftar tiket Pressensi dengan tiket yang sedang berlangsung",
      "Layar permintaan inventaris Pressensi",
      "Formulir inspeksi perangkat Pressensi",
      "Halaman Pressensi di Google Play",
      "Halaman My Pressence di App Store",
    ],
  },
  incognify: {
    description:
      "Aplikasi Android pihak ketiga untuk menghubungkan, memonitor, dan mengelola tracker Teltonika yang kompatibel lewat Bluetooth Classic, plus live view dan unduhan rekaman untuk dashcam 4G dan MDVR lewat Wi-Fi perangkat. Bukan aplikasi resmi Teltonika. Tersedia di Google Play.",
    impact: "Google Play • Tracker GPS + dashcam dalam satu aplikasi",
    galleryAlts: ["Grafis fitur aplikasi Incognify Utility"],
  },
  itms: {
    description:
      "Integrated Toilet Management System — platform monitoring real-time yang digunakan di Bandara Internasional Soekarno-Hatta. Memantau kondisi fasilitas lewat sensor IoT dengan dasbor Android TV untuk tampilan operasional 24/7 di terminal Domestik dan Internasional.",
    impact: "Digunakan di Bandara Soekarno-Hatta",
    galleryAlts: [
      "Display okupansi toilet real-time ITMS – toilet pria DG.05, Terminal 3 Kedatangan",
      "Display okupansi toilet real-time ITMS – toilet wanita DG.05, Terminal 3 Kedatangan",
      "Layar aktivasi lisensi ITMS",
      "Display ITMS terpasang di samping pintu masuk toilet di Bandara Soekarno-Hatta",
      "Display ITMS di kedua sisi pintu masuk toilet di bandara",
      "Display ITMS terpasang di pintu masuk koridor toilet di bandara",
    ],
  },
  tilikeen: {
    description:
      "Sistem Smart Meeting Room yang terpasang di seluruh ruang meeting Gedung Sarinah, Jakarta. Pemesanan ruang berbasis IoT, ketersediaan real-time, dan monitoring lingkungan pada 21 perangkat. Tersedia di Google Play Store.",
    impact: "21 Perangkat • Google Play Store",
    galleryAlts: [
      "Halaman Tilikeen di Google Play",
      "Layar pilih ruangan Tilikeen",
      "Display ruang Tilikeen – ketersediaan Pracanda dan jadwal hari ini",
      "Display ruang Tilikeen – Aswana dengan QR code pemesanan dan tombol Reserve Now",
      "Tablet Tilikeen terpasang di dinding ruang meeting",
    ],
  },
  mides: {
    description:
      "Platform pembelajaran digital untuk M-IDES Skadik 502, Subang — Jawa Barat. Mendukung absensi, ujian, kuis, tugas, dan penjadwalan kegiatan dengan materi belajar multimedia.",
    impact: "Platform Pendidikan • Tablet Huawei",
    galleryAlts: [
      "Dasbor siswa M-IDES dengan tugas, jadwal absensi, dan materi belajar di tablet",
      "Layar detail tugas M-IDES",
      "Layar kuis M-IDES dengan navigasi soal",
      "Dasbor pustaka video M-IDES",
      "Layar siaran langsung M-IDES dengan live chat",
      "Video editor M-IDES sedang merender proyek",
    ],
  },
};

export const caseStudiesId: Record<
  string,
  {
    projectName?: string;
    role?: string;
    note?: string;
    problem: string;
    challenge: string;
    solution: string;
    architecture: string[];
    result: string | string[];
    metrics: { label: string; caption?: string }[];
  }
> = {
  "pressensi-case": {
    projectName: "Pressensi — Absensi Nasional",
    role: "Mobile Engineer",
    note: 'Tersedia sebagai "Pressensi" di Google Play dan "My Pressence" di App Store.',
    problem:
      "Operator lapangan di berbagai lokasi industri di Indonesia membutuhkan sistem absensi yang andal, memvalidasi kehadiran fisik, mendukung alur operasional yang kompleks, dan bisa berkembang dari skala regional ke nasional — menggantikan proses manual yang terpecah-pecah.",
    challenge:
      "Menghadirkan aplikasi absensi dua platform (Android & iOS) dengan verifikasi selfie dan validasi geofencing, sekaligus mengintegrasikan penjadwalan, inspeksi, inventaris, tiket, dan monitoring produktivitas — dengan sinkronisasi data yang andal dan mampu bekerja offline.",
    solution:
      "Membangun aplikasi secara end-to-end dengan Flutter untuk Android dan iOS. Mengimplementasikan absensi selfie dengan geofencing GPS, penjadwalan keberangkatan, riwayat perjalanan, inspeksi perangkat, manajemen cuti, pelacakan inventaris, tiket, dan modul monitoring produktivitas. Menangani penandatanganan build dan deployment ke Google Play Store dan App Store bersama tim backend.",
    architecture: [
      "Flutter dengan deployment dua platform",
      "Absensi selfie dengan validasi geofencing",
      "REST API untuk integrasi backend enterprise",
      "Firebase untuk sinkronisasi data real-time",
      "Publikasi di Google Play Store & App Store",
    ],
    result: [
      "Digunakan operator dan teknisi di seluruh Indonesia dan dipublikasikan di Google Play Store maupun Apple App Store. Per Desember 2026, Google Play mencatat 500+ perangkat aktif bulanan.",
      "Di iOS, visibilitas dan adopsi App Store terus tumbuh, dengan 2.54K impresi (+157%), 1.2K tampilan halaman produk (+952%), 60 unduhan pertama (+42.9%), 137 unduhan ulang (+427%), dan 907 pembaruan aplikasi (+430%).",
    ],
    metrics: [
      { label: "Perangkat Aktif Bulanan", caption: "Google Play · Des 2026" },
      { label: "Penggunaan", caption: "Operator & teknisi" },
      { label: "Platform", caption: "Android & iOS" },
    ],
  },
  "incognify-case": {
    projectName: "Incognify Utility: Toolkit Tracker & Dashcam",
    problem:
      "Memeriksa tracker GPS Teltonika pada kendaraan beserta dashcam 4G atau MDVR-nya berarti berpindah antara dua alat vendor yang terpisah: satu untuk membaca status tracker lewat Bluetooth, satu lagi untuk menonton dan mengambil video lewat Wi-Fi. Tim kami membutuhkan kedua fungsi itu dalam satu aplikasi Android yang bisa kami rawat dan publikasikan sendiri.",
    challenge:
      "Kedua perangkat harus dikendalikan di level protokol. Tracker mencampur perintah ASCII dan frame biner FMBX ber-CRC-16 dalam satu kanal Bluetooth RFCOMM, dan datanya datang terpotong, tergabung, atau terputus di antara pembacaan. Sisi dashcam memakai pesan XML lewat TCP dan frame H.264 mentah. Setiap perintah yang mengubah perangkat (konfigurasi, reset counter, reboot) juga harus mustahil terkirim tanpa sengaja.",
    solution:
      "Membangun aplikasi end-to-end dengan Flutter dan GetX, dengan jembatan Kotlin untuk Bluetooth Classic. Stream decoder memisahkan baris ASCII dari frame biner, memeriksa CRC-16, dan mem-parsing field TLV, dengan menyimpan field tak dikenal sebagai data mentah alih-alih menebak artinya. State machine handshake menangani timeout dan auto-reconnect. Pembacaan berjalan otomatis; setiap penulisan, reset, dan reboot memerlukan konfirmasi operator dan melewati penjaga server-domain terlebih dahulu. Di sisi dashcam, klien TCP mengendalikan MDVR, video langsung diteruskan ke pemutar lokal, dan rekaman diunduh di isolate latar belakang, dikonversi ke MP4 dengan FFmpeg, lalu disimpan ke galeri.",
    architecture: [
      "Flutter dengan GetX, berlapis app, data, domain, dan core",
      "Platform channel Kotlin untuk Bluetooth Classic RFCOMM (SPP)",
      "Frame FMBX dengan pemeriksaan CRC-16 dan parsing TLV",
      "XML lewat TCP untuk kontrol MDVR dan relay live H.264",
      "Konversi rekaman unduhan ke MP4 dengan FFmpeg",
      "WebView untuk antarmuka web perangkat dalam 6 bahasa",
    ],
    result: [
      "Dipublikasikan di Google Play sebagai Incognify Utility, aplikasi Android pihak ketiga yang bukan aplikasi resmi Teltonika. Pada tracker FMB130 fisik, aplikasi menyelesaikan handshake penuh, membaca konfigurasi server, menampilkan info perangkat, dan mereset counter GPRS, masing-masing terkonfirmasi di perangkat keras.",
      "54 file tes mencakup parser protokol, framing CRC, kasus tepi reset counter (frame terpotong, timeout, koneksi terputus), dan alur dashcam, yang dijalankan terhadap perangkat tiruan lewat socket nyata.",
    ],
    metrics: [
      { label: "Field I/O", caption: "Per perangkat & firmware" },
      { label: "Bahasa", caption: "Sinkron dengan web UI perangkat" },
      { label: "File tes", caption: "Protokol, UI, perangkat tiruan" },
    ],
  },
  "itms-case": {
    projectName: "ITMS — Monitoring IoT Bandara",
    problem:
      "Bandara Internasional Soekarno-Hatta membutuhkan sistem monitoring terpusat dan real-time untuk memantau kondisi toilet di terminal Domestik dan Internasional. Inspeksi manual lambat, tidak konsisten, dan tidak bisa memberi gambaran operasional instan untuk operasional bandara 24/7.",
    challenge:
      "Membangun platform monitoring terintegrasi IoT yang tangguh, berjalan 24/7 di perangkat Android TV, berkomunikasi dengan sensor secara real-time lewat WebSocket, mendukung manajemen perangkat jarak jauh dalam skala besar, dan menegakkan lisensi perangkat lunak untuk mencegah penggunaan tanpa izin.",
    solution:
      "Mengembangkan aplikasi Android TV lengkap dengan Flutter dan GetX. Mengintegrasikan sensor IoT lewat WebSocket untuk sinkronisasi data okupansi real-time. Mengimplementasikan Device Owner Mode untuk kontrol penuh perangkat, Mobile Device Management (MDM) untuk operasi jarak jauh, dan sistem lisensi untuk kontrol akses. Dioptimalkan untuk stabilitas jangka panjang di lingkungan operasional.",
    architecture: [
      "Flutter dengan state management GetX",
      "WebSocket untuk integrasi sensor IoT real-time",
      "Antarmuka dasbor yang dioptimalkan untuk Android TV",
      "Device Owner Mode untuk kontrol ala kiosk",
      "MDM: update, instalasi, reboot, dan mode kiosk jarak jauh",
      "Sistem lisensi aplikasi untuk kontrol akses",
    ],
    result: [
      "Berhasil digunakan di terminal Domestik dan Internasional Bandara Soekarno-Hatta. Sistem ini menyediakan monitoring okupansi toilet real-time, memungkinkan manajemen perangkat jarak jauh, dan menjaga stabilitas operasional 24/7 — menjadi standar baru manajemen fasilitas cerdas di bandara Indonesia.",
      "Berjalan 24/7 pada 4 display operasional di Bandara Soekarno-Hatta — 2 di terminal Domestik dan 2 di terminal Internasional.",
    ],
    metrics: [
      { label: "Lokasi" },
      { label: "Platform" },
      { label: "Protokol" },
    ],
  },
  "tilikeen-case": {
    projectName: "Tilikeen — Smart Meeting Room",
    problem:
      "Gedung Sarinah, ruang komersial premium di Jakarta, menghadapi manajemen ruang meeting yang terpecah — pemesanan ganda, ruangan kurang terpakai, dan tidak ada visibilitas real-time atas kondisi dan ketersediaan di 21 ruang meeting.",
    challenge:
      "Membangun platform smart meeting room terintegrasi IoT yang menangani pemesanan real-time, monitoring lingkungan (suhu, kelembapan, okupansi), dan pembaruan status instan di seluruh 21 ruangan — dengan pengalaman mobile yang rapi dan siap dipublikasikan di Google Play Store.",
    solution:
      "Mengembangkan aplikasi lengkap secara end-to-end dengan Flutter, Clean Architecture, dan MVVM berbasis fitur. Mengintegrasikan Socket.IO untuk sinkronisasi real-time, membangun modul pemesanan dan penjadwalan, serta menghubungkan sensor IoT untuk monitoring lingkungan. Mempublikasikan aplikasi akhir ke Google Play Store.",
    architecture: [
      "Flutter dengan fondasi Clean Architecture",
      "MVVM berbasis fitur untuk organisasi modular",
      "Socket.IO untuk sinkronisasi status ruangan real-time",
      "REST API untuk operasi pemesanan dan penjadwalan",
      "Sensor IoT: suhu, kelembapan, okupansi",
      "Dipublikasikan di Google Play Store",
    ],
    result:
      "Berhasil digunakan di seluruh 21 ruang meeting di Gedung Sarinah, Jakarta, dan dipublikasikan di Google Play Store. Platform ini menghadirkan ketersediaan ruangan real-time, pemesanan instan, monitoring lingkungan, dan pengalaman yang mulus bagi pengelola gedung maupun penyewa.",
    metrics: [
      { label: "Perangkat" },
      { label: "Lokasi" },
      { label: "Toko Aplikasi" },
    ],
  },
  "mides-case": {
    projectName: "M-IDES — Platform Pembelajaran Digital",
    problem:
      "M-IDES Skadik 502 di Subang, Jawa Barat, membutuhkan platform pembelajaran digital modern untuk menggantikan metode pendidikan yang terikat ruang kelas. Siswa dan instruktur belum memiliki sistem terpusat untuk absensi, ujian online, tugas, dan akses materi belajar multimedia.",
    challenge:
      "Membangun platform e-learning lengkap dari nol yang mendukung absensi selfie, ujian online, kuis, tugas, penjadwalan kegiatan, dan konten multimedia (MP3, MP4, PDF) — semuanya dioptimalkan untuk tablet Huawei yang digunakan di lingkungan belajar.",
    solution:
      "Merancang dan mengembangkan platform pembelajaran lengkap dengan Flutter. Mengimplementasikan absensi selfie untuk verifikasi siswa, modul ujian dan kuis dengan penilaian otomatis, alur pengumpulan tugas, penjadwalan kegiatan, dan akses materi belajar multimedia. Mengoptimalkan seluruh aplikasi agar berjalan lancar di perangkat tablet Huawei.",
    architecture: [
      "Flutter dengan modul pembelajaran khusus",
      "Sistem verifikasi absensi selfie",
      "Modul ujian, kuis, dan tugas",
      "Dukungan multimedia: MP3, MP4, PDF",
      "Dioptimalkan untuk perangkat tablet Huawei",
      "REST API untuk integrasi backend",
    ],
    result:
      "Berhasil digunakan di M-IDES Skadik 502, Subang — Jawa Barat. Platform ini memungkinkan pencatatan absensi digital, ujian dan kuis online, manajemen tugas, dan pembelajaran multimedia — mengubah pengalaman pendidikan siswa dan instruktur lewat solusi mobile modern yang dioptimalkan untuk tablet.",
    metrics: [
      { label: "Lokasi" },
      { label: "Platform" },
      { label: "Perangkat" },
    ],
  },
};

export const experiencesId: {
  period: string;
  description: string;
  achievements: string[];
}[] = [
  {
    period: "Okt 2024 — Sekarang",
    description:
      "Membangun dan merilis aplikasi mobile enterprise secara end-to-end dengan Flutter.",
    achievements: [
      "Mengembangkan aplikasi produksi klien secara end-to-end (termasuk ITMS, Pressensi, dan Tilikeen) — dari perencanaan dan arsitektur hingga integrasi dan rilis.",
      "Membangun aplikasi monitoring Android TV yang berjalan 24/7 pada 4 display operasional di Bandara Soekarno-Hatta (2 terminal Domestik, 2 Internasional).",
      "Merilis Pressensi ke Google Play dan App Store — 500+ perangkat aktif bulanan per Desember 2026, dengan crash rate 0.00% pada rilis terbaru.",
      "Menerapkan Clean Architecture dan MVVM berbasis fitur agar codebase tetap modular dan mudah dirawat.",
      "Memberi arahan teknis dan code review bagi developer freelance untuk menjaga standar kualitas kode.",
      "Menjalankan pengujian awal sebelum diserahkan ke QA dan menulis dokumentasi teknis serta panduan pengguna untuk operasional dan pemeliharaan.",
    ],
  },
  {
    period: "Des 2023 — 2024",
    description:
      "Membangun aplikasi mobile kustom untuk bisnis jasa lokal.",
    achievements: [
      "Membangun aplikasi mobile klien dari nol dengan Flutter untuk bisnis jasa lokal.",
      "Menerjemahkan kebutuhan klien (User Requirement Specification) menjadi desain UI dan fitur aplikasi.",
      "Mengintegrasikan Firebase, REST API, dan WhatsApp untuk operasional dan komunikasi pelanggan.",
      "Mengelola siklus penuh dari perencanaan dan pengujian hingga serah terima dan dokumentasi.",
    ],
  },
];

export const techCategoriesId: { name: string; items: string[] }[] = [
  {
    name: "Pengembangan Mobile",
    items: ["Flutter (Dart)", "Android", "iOS", "Android TV"],
  },
  {
    name: "Arsitektur",
    items: ["Clean Architecture", "MVVM (Berbasis Fitur)", "GetX"],
  },
  {
    name: "Integrasi",
    items: ["REST API", "WebSocket", "Socket.IO", "Firebase"],
  },
  {
    name: "Deployment & Tools",
    items: [
      "Play Store & App Store",
      "MDM (Manajemen Jarak Jauh)",
      "Figma ke Flutter",
      "Device Owner Mode",
      "Pengembangan Berbantuan AI",
      "Alur Kerja Pengembangan Agentic",
    ],
  },
];

export const stackNamesId: Record<string, string> = {
  "Figma to Flutter": "Figma ke Flutter",
  "AI-Assisted Dev": "Dev Berbantuan AI",
  "Agentic Workflow": "Alur Agentic",
};
