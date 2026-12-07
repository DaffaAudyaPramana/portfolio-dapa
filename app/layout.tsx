import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Daffa Audya Pramana — Full Stack Developer",
  description:
    "Portofolio Daffa Audya Pramana, Full Stack Developer lulusan Sarjana Terapan Teknik Informatika (ULBI) berpengalaman membangun aplikasi web scalable dengan React.js, Next.js, Vue.js, Laravel, Node.js, Express.js, Golang, serta deployment berbasis Docker & CI/CD.",
  keywords: [
    "Daffa Audya Pramana",
    "Full Stack Developer",
    "Web Developer",
    "DevOps Engineer",
    "React.js",
    "Next.js",
    "Vue.js",
    "Laravel",
    "Golang",
    "Portfolio",
  ],
  openGraph: {
    title: "Daffa Audya Pramana — Full Stack Developer",
    description:
      "Full Stack Developer berpengalaman merancang dan membangun aplikasi web scalable dari frontend, backend, hingga deployment production.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-white text-gray-900 min-h-screen">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
