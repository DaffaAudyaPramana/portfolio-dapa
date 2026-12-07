import { Calendar, ExternalLink } from "lucide-react";

const publications = [
  {
    type: "E-Journal",
    date: "Jan 2023",
    title:
      "Implementasi Framework Laravel Pada Perancangan Aplikasi Sistem Pendaftaran Programming Course Roblox",
    publisher: "Ejurnal ULBI — Jurnal Teknik Informatika Vol. 15, No. 1",
    image: "/publications/jurnal.png",
    alt: "Jurnal Implementasi Framework Laravel",
    description:
      "Kursus pemrograman Roblox adalah sarana pendidikan yang telah berjalan selama sekitar 1 tahun, di mana kursus ini awalnya dimulai dalam skala kecil dan diselenggarakan secara daring pada setiap sesi sebagai sarana pembelajaran. Sejauh ini, pendaftaran peserta kursus masih dilakukan secara manual, yaitu peserta harus mengisi formulir pendaftaran dan mengirimkannya kepada admin. Oleh karena itu, sistem pendaftaran berbasis web dirancang menggunakan arsitektur MVC Laravel dan MySQL untuk menyederhanakan proses pendaftaran serta pengelolaan data peserta kursus secara lebih efisien.",
    link: "https://ejurnal.ulbi.ac.id/index.php/informatika/article/view/2777",
  },
  {
    type: "E-Book",
    date: "Sep 2022",
    title: "Tutorial Membuat Game Puzzle Roblox",
    publisher: "Penerbit Buku Pedia",
    image: "/publications/book.png",
    alt: "Buku Tutorial Membuat Game Puzzle Roblox",
    description:
      "Di era teknologi yang berkembang pesat saat ini, game Roblox sangat erat kaitannya dalam kehidupan sehari-hari. Banyak pengguna yang menikmati game namun belum memahami bagaimana cara membuatnya, khususnya game puzzle. Buku ini dibuat sebagai panduan pembelajaran praktis yang membahas konsep dasar, Lua scripting, hingga mekanika game puzzle di Roblox dengan pendekatan yang mudah dipahami.",
    link: "https://play.google.com/store/books/details/Jasmine_Mutiara_Bintang_Tutorial_Membuat_Game_Puzz?id=ZgyUEAAAQBAJ",
  },
];

export default function Publications() {
  return (
    <section id="publications" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <p className="text-purple-600 text-center font-semibold mb-2 uppercase tracking-wide text-sm">
          Publikasi
        </p>

        <h2 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Publikasi Jurnal &amp; Buku
        </h2>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-14">
          Berikut publikasi jurnal ilmiah dan buku panduan teknis yang telah
          diterbitkan
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {publications.map((pub) => (
            <article
              key={pub.title}
              className="group bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-xl hover:border-purple-400 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <div className="overflow-hidden bg-slate-50 border-b border-gray-100">
                <img
                  src={pub.image}
                  alt={pub.alt}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                    {pub.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                    <Calendar size={13} />
                    {pub.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-1.5 text-gray-900 group-hover:text-purple-600 transition-colors">
                  {pub.title}
                </h3>

                <p className="text-sm font-medium text-purple-600/90 mb-4">
                  {pub.publisher}
                </p>

                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
                  {pub.description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-purple-700 transition"
                  >
                    Baca Selengkapnya
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
