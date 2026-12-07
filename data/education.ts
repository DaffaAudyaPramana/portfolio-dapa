export interface FormalEducation {
  institution: string;
  degree: string;
  location: string;
  period: string;
  gpa: string;
  honors: string;
  logo: string;
  link: string;
  seminar: {
    title: string;
    organizer: string;
    date: string;
  };
}

export interface Certification {
  title: string;
  issuer: string;
  logo: string;
  link: string;
}

export const formalEducation: FormalEducation = {
  institution: "Universitas Logistik dan Bisnis Internasional (ULBI)",
  degree: "Sarjana Terapan Teknik Informatika (Bachelor of Applied Computer Science)",
  location: "Bandung, Jawa Barat",
  period: "Oct 2021 – Aug 2025",
  gpa: "IPK 3.51 / 4.00",
  honors: "Cum Laude",
  logo: "/education/ulbi.png",
  link: "https://ulbi.ac.id",
  seminar: {
    title: "Kuliah Umum LLMs dan Algoritma Mutakhir",
    organizer: "ULBI",
    date: "Jun 2025",
  },
};

export const education: Certification[] = [
  {
    title: "First-Level Computer Network Technician",
    issuer: "BNSP",
    logo: "/education/Sertifikat_BNSP.jpg",
    link: "/education/Sertifikat_BNSP.jpg",
  },
  {
    title: "Certificate for Business Pre-Intermediate Level",
    issuer: "LIA",
    logo: "/education/CertificateLIAforbusinessPre-Intermediate.jpg",
    link: "/education/CertificateLIAforbusinessPre-Intermediate.jpg",
  },
  {
    title: "TOEIC 510",
    issuer: "Pusat Bahasa ULBI",
    logo: "/education/TOEIC Daffa Audya.jpg",
    link: "/education/TOEIC Daffa Audya.jpg",
  },
  {
    title: "Mastering Azure DevOps: Beginner to Advanced",
    issuer: "Udemy",
    logo: "/education/masteringazuredevops.jpg",
    link: "https://www.linkedin.com/in/daffaaudyapramana/overlay/Certifications/2004254292/treasury/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
  {
    title: "JavaScript Full Stack and Angular",
    issuer: "Udemy",
    logo: "/education/javascriptfullstackandangular.jpg",
    link: "https://www.linkedin.com/in/daffaaudyapramana/overlay/Certifications/2004201856/treasury/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
  {
    title: "SAP Course",
    issuer: "Edugate",
    logo: "/education/SAP02_DaffaAudya.jpg",
    link: "/education/SAP02_DaffaAudya.jpg",
  },
  {
    title: "Database Design",
    issuer: "Oracle Academy",
    logo: "/education/oracle-db-design.png",
    link: "https://www.linkedin.com/in/daffaaudyapramana/details/certifications/1723474297191/single-media-viewer/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
  {
    title: "Golang Course",
    issuer: "Mind Luster",
    logo: "/education/golang-luster.png",
    link: "https://www.mindluster.com/student/certificate/1363332232",
  },
  {
    title: "Learn Golang Course",
    issuer: "Codecademy",
    logo: "/education/codeacademygo.png",
    link: "https://www.linkedin.com/in/daffaaudyapramana/details/certifications/1723474426826/single-media-viewer/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
  {
    title: "GO Programming Language",
    issuer: "Great Learning",
    logo: "/education/greatlearninggo.png",
    link: "https://www.linkedin.com/in/daffaaudyapramana/details/certifications/1723474759605/single-media-viewer/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
  {
    title: "Introduction to JavaScript",
    issuer: "Great Learning",
    logo: "/education/greatlearningjavascript.png",
    link: "https://www.linkedin.com/in/daffaaudyapramana/details/certifications/1723474534966/single-media-viewer/?profileId=ACoAADhcYOYBjOaEjN9UaomO6crwvHw544WMzYc",
  },
];
