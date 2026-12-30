import { motion } from "motion/react";

import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

function Projects() {
    return (
        <section
            id="projects"
            className="overflow-hidden bg-white py-20 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <SectionTitle subtitle="My Work" title="Featured Projects" />

                {/* Section Description */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-12 mt-5 max-w-2xl text-center text-base leading-7 text-muted sm:text-lg"
                >
                    A selection of projects where I turn ideas into responsive
                    and interactive web experiences.
                </motion.p>

                {/* Projects Grid */}
                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
