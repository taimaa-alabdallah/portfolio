import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

function Projects() {
    return (
        <section id="projects" className="bg-slate-950 py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle subtitle="My Work" title="Featured Projects" />

                <div
                    className="
            mt-12 grid grid-cols-1
            gap-6 sm:grid-cols-2
            lg:grid-cols-3
          "
                >
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
