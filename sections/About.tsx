import {
  Mail,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">

        {/* LEFT SIDE */}
        <div>
          <p className="text-purple-600 font-semibold mb-3 uppercase tracking-wide text-black">
            Tentang Saya
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-snug text-black">
            Full Stack Developer
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Lulusan Teknik Informatika dengan pengalaman sebagai{" "}
            <strong>Full Stack Developer</strong> yang juga berpengalaman dalam
            menangani deployment serta pengelolaan infrastruktur{" "}
            <strong>staging &amp; production</strong>. Terbiasa merancang,
            membangun, dan mengelola aplikasi web secara menyeluruh mulai dari
            antarmuka, backend, hingga pengelolaan server dalam lingkungan
            berbasis arsitektur microservices.
          </p>

<p className="text-gray-700 leading-relaxed">
  Berpengalaman dalam pengembangan aplikasi berbasis arsitektur microservices, 
  deployment aplikasi, serta pengelolaan performa sistem melalui monitoring dan troubleshooting yang terstruktur. 
  Terbiasa membuat solusi yang stabil, efisien, dan 
  siap digunakan di lingkungan production.
</p>

          {/* KONTRIBUSI */}
          <h3 className="text-2xl font-bold mt-12 mb-4 text-black">
            Kontribusi Profesional
          </h3>

          <p className="text-gray-700 leading-relaxed">
              Berpengalaman dalam deployment, maintenance, dan pengelolaan aplikasi
              berbasis microservices pada VPS, termasuk konfigurasi Traefik dan manajemen
              database. Merancang dan mengembangkan sistem web 
              menggunakan Laravel, HTML, JavaScript, Vue.js, dan Next.js.
          </p>
        </div>


{/* RIGHT SIDE */}
<div>
  <h3 className="text-3xl font-bold mb-6 text-black">
    Spesialisasi & Tech Stack
  </h3>

  {/* GRID */}
  <div className="grid sm:grid-cols-2 gap-5">

    {/* CARD */}
    <div className="p-5 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500 transition group">
      <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-purple-400 transition">
        Frontend
      </h4>
      <p className="text-sm text-gray-400">
        HTML5, Tailwind CSS, JavaScript, Vue.js, Next.js, React.js
      </p>
    </div>

    <div className="p-5 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500 transition group">
      <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-purple-400 transition">
        Backend
      </h4>
      <p className="text-sm text-gray-400">
        Golang, PHP, Laravel, Node.js, Express.js, Prisma ORM, REST API,
        Postman, Swagger
      </p>
    </div>

    <div className="p-5 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500 transition group">
      <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-purple-400 transition">
        Database
      </h4>
      <p className="text-sm text-gray-400">
        MySQL, PostgreSQL, MongoDB, Redis
      </p>
    </div>

    <div className="p-5 rounded-xl bg-white/5 backdrop-blur border border-white/10 hover:border-purple-500 transition group">
      <h4 className="font-semibold text-gray-800 mb-2 group-hover:text-purple-400 transition">
        Cloud &amp; Deployment
      </h4>
      <p className="text-sm text-gray-400">
        Docker, Docker Compose, Traefik, Nginx, Git/GitHub, GitHub Actions
        (CI/CD), DigitalOcean, Google Cloud Function, PM2, Linux (Ubuntu)
      </p>
    </div>
          {/* CONNECT */}
<h3 className="text-3xl font-bold mt-12 mb-4 text-black">
  Mari Terkoneksi
</h3>

<p className="text-gray-700 mb-6">
  Terbuka untuk kolaborasi, diskusi teknologi, atau peluang profesional baru.
  Jangan ragu untuk menghubungi saya melalui:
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
      className="w-11 h-11 flex items-center justify-center rounded-full 
                 border border-gray-300 bg-white text-black 
                 hover:bg-black hover:text-white 
                 transition-all duration-300"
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
