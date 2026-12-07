import type { Project } from "@/data/projects";

type Props = Project & {
  featured?: boolean;
};

export default function ProjectCard({
  title,
  company,
  role,
  period,
  image,
  description,
  techStack,
  featured = false,
}: Props) {
  return (
    <article
      className={`group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-purple-400 transition-all duration-300 hover:-translate-y-1 flex flex-col ${
        featured ? "md:col-span-2 lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden bg-slate-50 border-b border-gray-100 ${
          featured
            ? "lg:border-b-0 lg:border-r lg:p-5 lg:flex lg:items-center lg:justify-center"
            : ""
        }`}
      >
        <img
          src={image}
          alt={title}
          className={`w-full transition-transform duration-500 group-hover:scale-105 ${
            featured
              ? "aspect-[2/1] object-cover object-top lg:aspect-auto lg:h-auto lg:object-contain lg:rounded-lg lg:shadow-sm"
              : "aspect-[2/1] object-cover object-top"
          }`}
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
            {role}
          </span>
          <span className="text-xs font-medium text-gray-500">{period}</span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
          {title}
        </h3>

        {company && (
          <p className="text-sm font-medium text-purple-600/90 mb-3">
            {company}
          </p>
        )}

        <p
          className={`text-gray-600 text-sm leading-relaxed mb-5 flex-1 ${
            company ? "" : "mt-2"
          }`}
        >
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-100">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-gray-100 text-gray-700 border border-gray-200/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
