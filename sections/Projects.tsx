import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-purple-600 text-center font-semibold mb-2 uppercase tracking-wide text-sm">
          Portfolio
        </p>

        <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
          Project Experience
        </h2>

        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-14">
          Beberapa proyek web, sistem bisnis, dan infrastruktur yang telah saya
          rancang, kembangkan, dan kelola hingga tahap production.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              featured={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
