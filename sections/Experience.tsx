import { Calendar, ExternalLink, MapPin } from "lucide-react";
import { experiences, experienceLogos } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-purple-600 font-semibold mb-2 uppercase tracking-wide text-sm">
            Pengalaman
          </p>

          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Pengalaman Kerja, Freelance, &amp; Magang
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Riwayat peran profesional serta kolaborasi pada berbagai perusahaan
            dan proyek
          </p>
        </div>

        {/* Structured Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <article
              key={`${exp.company}-${exp.period}-${index}`}
              className="bg-white rounded-2xl border border-gray-200 p-6 md:p-7 shadow-sm hover:shadow-lg hover:border-purple-400 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  {/* Company Logo or Monogram */}
                  <div className="w-12 h-12 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                    {exp.logo ? (
                      <img
                        src={exp.logo}
                        alt={exp.company}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <span className="text-sm font-bold text-purple-700">
                        {exp.initials}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg md:text-xl font-bold text-gray-900">
                        {exp.role}
                      </h3>
                      {exp.type && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                          {exp.type}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-purple-600 hover:text-purple-700 hover:underline"
                        >
                          {exp.company}
                          <ExternalLink size={14} />
                        </a>
                      ) : (
                        <span className="font-medium text-gray-800">
                          {exp.company}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1 text-gray-500">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full whitespace-nowrap">
                  <Calendar size={13} />
                  {exp.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-gray-600 leading-relaxed">
                {exp.highlights.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Partner & Collaboration Logos */}
        <div className="mt-16 pt-12 border-t border-gray-200 text-center">
          <p className="text-sm font-medium text-gray-500 mb-8">
            Perusahaan, Proyek &amp; Mitra Kolaborasi
          </p>

          <div className="flex justify-center items-center gap-12 flex-wrap">
            {experienceLogos.map((item) =>
              item.link ? (
                <a
                  key={item.company}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.company}
                  className="group"
                >
                  <img
                    src={item.logo}
                    alt={item.company}
                    className="w-24 h-24 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                  />
                </a>
              ) : (
                <div
                  key={item.company}
                  title={item.company}
                  className="group cursor-default"
                >
                  <img
                    src={item.logo}
                    alt={item.company}
                    className="w-24 h-24 object-contain grayscale opacity-60 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
