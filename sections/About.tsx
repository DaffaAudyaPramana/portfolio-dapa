import { Mail, Linkedin, Github, Instagram } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        {/* LEFT SIDE */}
        <div>
          <p className="text-purple-600 font-semibold mb-3 uppercase tracking-wide text-sm">
            Tentang Saya
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-snug text-gray-900">
            Full Stack Developer
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Lulusan Sarjana Terapan Teknik Informatika yang fokus merancang dan
            membangun aplikasi web scalable dari sisi frontend, backend, hingga
            deployment di lingkungan production.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Berpengalaman mengembangkan sistem web end-to-end menggunakan{" "}
            <strong>
              React.js, Next.js, Vue.js, Laravel, Node.js, Express.js, dan
              Golang
            </strong>
            . Terbiasa membangun REST API yang aman, mengelola basis data
            relasional maupun NoSQL (PostgreSQL, MySQL, MongoDB, Redis), serta
            memastikan performa aplikasi tetap stabil melalui otomatisasi CI/CD
            dan manajemen server.
          </p>

          {/* KONTRIBUSI */}
          <h3 className="text-2xl font-bold mt-12 mb-4 text-gray-900">
            Kontribusi Profesional
          </h3>

          <p className="text-gray-700 leading-relaxed">
            Merancang sistem bisnis seperti ERP, portal PPDB, dan marketplace
            dengan implementasi RBAC, autentikasi JWT, serta integrasi API pihak
            ketiga. Berpengalaman juga menangani containerization dan
            infrastruktur menggunakan Docker Compose, Traefik, Nginx, serta
            GitHub Actions pada Linux VPS.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h3 className="text-3xl font-bold mb-6 text-gray-900">
            Spesialisasi &amp; Tech Stack
          </h3>

          {/* GRID */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-purple-500 hover:shadow-md transition group">
              <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition">
                Frontend
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                HTML5, Tailwind CSS, JavaScript, Vue.js, Next.js, React.js
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-purple-500 hover:shadow-md transition group">
              <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition">
                Backend
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Golang, PHP, Laravel, Node.js, Express.js, Prisma ORM, REST API,
                Postman, Swagger
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-purple-500 hover:shadow-md transition group">
              <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition">
                Database
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                MySQL, PostgreSQL, MongoDB, Redis
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-sm hover:border-purple-500 hover:shadow-md transition group">
              <h4 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-700 transition">
                Cloud &amp; Deployment
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                Docker, Docker Compose, Traefik, Nginx, Git/GitHub, GitHub
                Actions (CI/CD), DigitalOcean, Hostinger, Google Cloud Function,
                PM2, Linux (Ubuntu)
              </p>
            </div>
          </div>

          {/* CONNECT */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-3 text-gray-900">
              Mari Terkoneksi
            </h3>

            <p className="text-gray-700 mb-6">
              Terbuka untuk kolaborasi, diskusi teknologi, atau peluang
              profesional baru. Jangan ragu untuk menghubungi saya melalui:
            </p>

            <div className="flex flex-wrap gap-4">
              {[
                {
                  label: "Email",
                  icon: <Mail size={18} />,
                  link: "mailto:Daffaaudyapramana03@gmail.com",
                },
                {
                  label: "LinkedIn",
                  icon: <Linkedin size={18} />,
                  link: "https://linkedin.com/in/daffaaudyapramana",
                },
                {
                  label: "GitHub",
                  icon: <Github size={18} />,
                  link: "https://github.com/daffaaudyapramana",
                },
                {
                  label: "Instagram",
                  icon: <Instagram size={18} />,
                  link: "https://instagram.com/audydaffpramn",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-300 bg-white text-black hover:bg-black hover:text-white transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
