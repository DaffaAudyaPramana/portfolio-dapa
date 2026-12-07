export interface Project {
  title: string;
  company?: string;
  role: string;
  period: string;
  image: string;
  description: string;
  techStack: string[];
}

export const projects: Project[] = [
  {
    title: "JobFinance – Freight Forwarding & Financial ERP Web App",
    role: "Full Stack Developer",
    period: "Aug 2026 – Oct 2026",
    image: "/projects/JobFinance.png",
    description:
      "Mengimplementasikan modul Job Order, Quotation, dan 6 dashboard berbasis peran (RBAC) untuk melindungi tarif vendor internal, dilengkapi alur konfirmasi Delivery Order (DO) dan unggah dokumen dengan sinkronisasi status dua arah yang teruji PHPUnit. Mengotomatisasi alat penggabungan multi-dokumen PDF menggunakan FPDI serta validasi penerbitan tunggal untuk Deklarasi Pabean (DNP), merancang model harga trucking multi-vendor, dan merestrukturisasi direktori pelanggan ekspor (consignee) & impor (shipper). Menangani deployment production, backup MySQL, resolusi konflik pada 80+ migrasi skema inkremental, serta idempotent seeding untuk master data (COA, pelabuhan, jenis biaya, unit kontainer) dan akun berbasis peran.",
    techStack: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "Vite",
      "PHPUnit",
      "FPDI",
      "RBAC",
    ],
  },
  {
    title: "PPDB/SPMB Online – Al-Azhar Syifa Budi Parahyangan",
    company: "PT. Nakala Digital",
    role: "Full Stack Developer & DevOps Engineer Freelance",
    period: "Jun 2026 – Sep 2026",
    image: "/projects/PPDB Online.png",
    description:
      "Mengembangkan sistem penerimaan peserta didik baru (PPDB/SPMB) berbasis web dengan skalabilitas tinggi menggunakan React.js, Node.js, Prisma, dan PostgreSQL dalam alur kerja Agile sprint. Bertanggung jawab atas integrasi RESTful API, autentikasi, verifikasi dokumen, perancangan skema database, dan Prisma migrations. Mengimplementasikan CI/CD dengan GitHub Actions, deployment backend berbasis container menggunakan Docker Compose, serta pengelolaan Linux VPS, Nginx, PM2, dan MySQL termasuk migrasi dari DigitalOcean ke KVM VPS.",
    techStack: [
      "React.js",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Docker Compose",
      "GitHub Actions",
      "Nginx",
      "PM2",
    ],
  },
  {
    title: "HyperIndoStore",
    company: "HyperIndoStore",
    role: "Full Stack Developer & DevOps Engineer",
    period: "Apr 2026 – Jun 2026",
    image: "/projects/hyperindostore.png",
    description:
      "Merancang dan mengembangkan platform game service marketplace berbasis web menggunakan Next.js, Express.js, Prisma ORM, dan PostgreSQL yang mencakup sistem order, dashboard admin, serta manajemen database. Dideploy dan dikelola pada DigitalOcean VPS menggunakan Docker Compose, Nginx, dan alur berbasis Git. Memperkuat keamanan aplikasi melalui implementasi autentikasi JWT, konfigurasi CORS, rate limiting, dan middleware akses API.",
    techStack: [
      "Next.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "Docker Compose",
      "Nginx",
      "DigitalOcean",
    ],
  },
  {
    title: "Berkemah",
    company: "Berkemah",
    role: "Front-end Developer",
    period: "Sep 2025 – Oct 2025",
    image: "/projects/Berkemah.png",
    description:
      "Berperan sebagai Front-end Developer dalam pengembangan fitur kursus dan assessment test berbasis web menggunakan Laravel 12. Bertanggung jawab mengimplementasikan berbagai komponen antarmuka pengguna yang terintegrasi dengan backend API, serta memvalidasi fungsionalitas melalui proses quality control dan review mentor.",
    techStack: ["Laravel 12", "PHP", "JavaScript", "REST API"],
  },
  {
    title: "DoMyIkaDo",
    company: "PT. Informatika Digital Bisnis",
    role: "Full Stack Developer",
    period: "Feb 2025 – Sep 2025",
    image: "/projects/do.my.id.png",
    description:
      "Mengembangkan platform tes IQ berbasis web untuk mendukung proses assessment digital mahasiswa menggunakan HTML5 dan JavaScript (ES6) pada sisi antarmuka, serta Golang dan MongoDB pada layanan backend. Mengintegrasikan backend dengan Google Cloud Function untuk membangun Event-Driven API agar pemrosesan data berjalan otomatis dan terstruktur. Mengimplementasikan microservice Golang yang terhubung dengan WhatsApp API serta dijadwalkan menggunakan Cron-job untuk otomatisasi pengiriman informasi dan hasil tes.",
    techStack: [
      "Golang",
      "MongoDB",
      "HTML5",
      "JavaScript (ES6)",
      "Google Cloud Function",
      "WhatsApp API",
      "Cron-job",
    ],
  },
  {
    title: "Jatidiri App",
    company: "PT. Hexagon Karyatama Indonesia",
    role: "Front-end Developer Intern",
    period: "Oct 2024 – Dec 2024",
    image: "/projects/Jatidiri.png",
    description:
      "Terlibat dalam pengembangan antarmuka pengguna sistem RMIB test menggunakan Vue.js selama magang di PT. Hexagon Karyatama Indonesia, Cimahi. Mengimplementasikan logika assessment untuk memastikan akurasi penilaian dan fungsi tes, membangun logika serta antarmuka CMS untuk pengelolaan konten sistem, dan berkolaborasi dengan tim backend Laravel dalam integrasi REST API.",
    techStack: ["Vue.js", "JavaScript", "Laravel", "REST API", "CMS"],
  },
  {
    title: "Wegotour",
    company: "ULBI",
    role: "Full Stack Developer",
    period: "Jan 2024 – Mar 2024",
    image: "/projects/Wegotour.png",
    description:
      "Platform web informasi pariwisata responsif yang dikembangkan menggunakan HTML5 dan JavaScript (ES6) pada sisi antarmuka untuk menyajikan berbagai informasi destinasi wisata secara digital. Layanan backend dibangun menggunakan Golang yang terintegrasi dengan MongoDB, serta mengimplementasikan serverless Event-Driven API menggunakan Google Cloud Function.",
    techStack: [
      "Golang",
      "MongoDB",
      "HTML5",
      "JavaScript (ES6)",
      "Google Cloud Function",
    ],
  },
];
