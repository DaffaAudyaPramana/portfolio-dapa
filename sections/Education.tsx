import { Award, Calendar, ExternalLink, GraduationCap, MapPin } from "lucide-react";
import { education, formalEducation } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-800 text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-purple-400 font-semibold mb-2 uppercase tracking-wide text-sm">
            Pendidikan &amp; Sertifikasi
          </p>

          <h2 className="text-4xl font-bold text-white mb-4">
            Riwayat Pendidikan &amp; Sertifikasi
          </h2>

          <p className="text-gray-300 max-w-2xl mx-auto">
            Latar belakang akademik serta sertifikasi profesional dan bootcamp
            yang telah diselesaikan
          </p>
        </div>

        {/* Formal Education Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-slate-900/60 border border-white/10 rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <a
                href={formalEducation.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-36 h-20 rounded-xl bg-white p-3 flex items-center justify-center shrink-0 hover:scale-105 transition duration-300"
              >
                <img
                  src={formalEducation.logo}
                  alt={formalEducation.institution}
                  className="max-h-full max-w-full object-contain"
                />
              </a>

              <div className="flex-1 text-left">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-400/30">
                    <GraduationCap size={14} />
                    {formalEducation.gpa}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30">
                    <Award size={14} />
                    {formalEducation.honors}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white">
                  <a
                    href={formalEducation.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-purple-300 transition"
                  >
                    {formalEducation.institution}
                    <ExternalLink size={16} className="shrink-0" />
                  </a>
                </h3>

                <p className="text-gray-200 font-medium mt-1">
                  {formalEducation.degree}
                </p>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-3 text-sm text-gray-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    {formalEducation.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} />
                    {formalEducation.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Seminar / Professional Development */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-300">
              <span>
                <strong className="text-purple-300">Seminar:</strong>{" "}
                {formalEducation.seminar.title} ({formalEducation.seminar.organizer})
              </span>
              <span className="text-xs text-gray-400">
                {formalEducation.seminar.date}
              </span>
            </div>
          </div>
        </div>

        {/* Certifications Grid */}
        <div>
          <h3 className="text-xl font-semibold text-center text-gray-200 mb-8">
            Sertifikasi &amp; Pelatihan ({education.length})
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {education.map((item) => (
              <a
                key={`${item.issuer}-${item.title}`}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-slate-900/50 border border-white/10 rounded-xl overflow-hidden hover:border-purple-400/70 hover:-translate-y-1 transition-all duration-300 flex flex-col text-left"
              >
                <div className="h-44 bg-slate-900/80 p-3 flex items-center justify-center border-b border-white/10 overflow-hidden">
                  <img
                    src={item.logo}
                    alt={`${item.title} - ${item.issuer}`}
                    className="max-h-full max-w-full object-contain rounded grayscale group-hover:grayscale-0 group-hover:scale-105 transition duration-300"
                  />
                </div>

                <div className="p-4 flex items-start justify-between gap-3 flex-1">
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">{item.issuer}</p>
                  </div>
                  <ExternalLink
                    size={15}
                    className="text-gray-400 group-hover:text-purple-300 shrink-0 mt-0.5 transition-colors"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
