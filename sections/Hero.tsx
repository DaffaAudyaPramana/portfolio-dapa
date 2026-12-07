"use client";

import { Download } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-32 relative overflow-hidden"
    >
      {/* subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-black" />

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT */}
        <Reveal>
          <div className="space-y-6">
            <p className="text-sm text-gray-400 tracking-wide">
              Halo, nama saya
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="text-white">Daffa Audya</span>{" "}
              <span className="text-purple-500">Pramana</span>
            </h1>

            <p className="text-gray-400 max-w-md leading-relaxed">
              Full Stack Developer dengan fokus pada pengembangan web yang
              stabil, efisien, dan mudah dikembangkan.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-6 py-3 rounded-full bg-purple-600 text-white font-medium hover:bg-purple-700 transition duration-300 shadow-lg hover:shadow-purple-500/30"
              >
                Hubungi Saya
              </a>

              <a
                href="/Daffa-Audya-Pramana-CV.pdf"
                download="Daffa Audya Pramana - CV.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-purple-500/60 text-white font-medium hover:bg-purple-600/20 hover:border-purple-400 transition duration-300"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>

        {/* RIGHT */}
        <Reveal>
          <div className="flex justify-center">
            <div className="relative group">
              {/* glow effect */}
              <div className="absolute inset-0 rounded-full bg-purple-600 blur-3xl opacity-20 group-hover:opacity-40 transition duration-500" />

              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-purple-600 relative z-10 transform group-hover:scale-105 transition duration-500">
                <img
                  src="/profile.png"
                  alt="Daffa Audya Pramana"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
