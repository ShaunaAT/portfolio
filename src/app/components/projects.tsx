import ProjectCard from "./projectcard";
import { projects } from "@/app/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="bg-headline py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-background mb-12 text-center">
          Projects
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.title} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
