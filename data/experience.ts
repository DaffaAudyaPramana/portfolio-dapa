export interface ExperienceItem {
  company: string;
  initials: string;
  role: string;
  type?: string;
  location: string;
  period: string;
  logo?: string;
  link?: string;
  highlights: string[];
}

export interface ExperienceLogo {
  company: string;
  logo: string;
  link?: string;
}

export const experiences: ExperienceItem[] = [
  {
    company: "PT. Nakala Digital",
    initials: "ND",
    role: "Full Stack Developer & DevOps Engineer",
    type: "Freelance",
    location: "Bandung",
    period: "Jun 2026 – Sep 2026",
    highlights: [
      "Mengembangkan dan memelihara aplikasi web menggunakan React.js, Node.js, dan Prisma.",
      "Membangun REST API, sistem autentikasi, serta integrasi basis data.",
      "Mengimplementasikan pipeline CI/CD dengan GitHub Actions dan mengelola deployment aplikasi pada server Linux.",
      "Berkolaborasi dalam lingkungan Agile Scrum dengan pengembangan dan deployment berbasis sprint.",
    ],
  },
  {
    company: "PT. Hexagon Karyatama Indonesia",
    initials: "HK",
    role: "DevOps Engineer",
    location: "Cimahi",
    period: "Oct 2025 – Jan 2026",
    logo: "/experience/hexagon.png",
    link: "https://www.hexagon.co.id/",
    highlights: [
      "Mengonfigurasi dan mendeploy aplikasi berbasis microservices pada cloud server menggunakan Docker Compose, Traefik, dan Redis.",
      "Mengoptimalkan layanan backend, basis data, dan API di lingkungan production.",
      "Menangani berbagai troubleshooting server termasuk kegagalan container, masalah routing, serta backup & recovery basis data.",
      "Berkolaborasi dengan tim backend untuk pembaruan harian dan menjaga stabilitas layanan pada infrastruktur cloud.",
    ],
  },
  {
    company: "PT. Informatika Digital Bisnis",
    initials: "IDB",
    role: "Full Stack Developer",
    location: "Bandung",
    period: "Feb 2025 – Sep 2025",
    highlights: [
      "Merancang dan mengembangkan antarmuka web tes IQ menggunakan HTML5 dan JavaScript (ES6).",
      "Membangun layanan backend menggunakan Golang yang terintegrasi dengan MongoDB.",
      "Mengintegrasikan backend dengan Google Cloud Function untuk membangun Event-Driven API.",
      "Mengimplementasikan microservice Golang yang terhubung dengan WhatsApp API menggunakan Cron-job untuk otomatisasi informasi tes.",
    ],
  },
  {
    company: "PT. Hexagon Karyatama Indonesia",
    initials: "HK",
    role: "Front-end Developer",
    type: "Internship",
    location: "Cimahi",
    period: "Oct 2024 – Dec 2024",
    logo: "/experience/hexagon.png",
    link: "https://www.hexagon.co.id/",
    highlights: [
      "Melakukan UI slicing halaman tes RMIB Jatidiri menggunakan Vue.js.",
      "Membangun logika assessment untuk memastikan akurasi penilaian dan fungsionalitas tes.",
      "Mengembangkan logika dan antarmuka CMS untuk pengelolaan konten Jatidiri.",
      "Berkolaborasi dengan tim backend Laravel dalam penyelarasan integrasi backend dan REST API.",
    ],
  },
];

export const experienceLogos: ExperienceLogo[] = [
  {
    company: "HyperIndoStore",
    logo: "/experience/logohyperindostore.PNG",
  },
  {
    company: "PT. Hexagon Karyatama Indonesia",
    logo: "/experience/hexagon.png",
    link: "https://www.hexagon.co.id/",
  },
  {
    company: "Berkemah",
    logo: "/experience/berkemah_logo.jpg",
    link: "https://www.berkemah.com/",
  },
  {
    company: "PT Penerbit Buku Pedia",
    logo: "/experience/bukupedia.png",
    link: "https://www.bukupedia.co.id/",
  },
];
