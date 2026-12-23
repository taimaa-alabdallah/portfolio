
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project, index = 0 }) {
    const { title, description, image, technologies, github, live } = project;

    return (
        <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
                duration: 0.65,
                delay: index * 0.15,
                ease: "easeOut",
            }}
            whileHover={{ y: -7 }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm shadow-black/2 transition-shadow duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10"
        >
            {/* Project Image */}
            <div className="relative aspect-video overflow-hidden bg-secondary/30">
                <img
                    src={image}
                    alt={`${title} project preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            {/* Project Content */}
            <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">

                {/* Title and Description */}
                <div className="space-y-3">
                    <h3 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {title}
                    </h3>

                    <p className="text-sm leading-7 text-muted sm:text-base">
                        {description}
                    </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                        <span
                            key={tech}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                                index % 2 === 0
                                    ? "border-primary/20 bg-primary/10 text-primary-dark"
                                    : "border-secondary bg-secondary/50 text-foreground"
                            }`}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Project Links */}
                {(github || live) && (
                    <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-5">

                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${title} source code on GitHub`}
                                className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary-dark"
                            >
                                <FaGithub size={17} />
                                GitHub
                            </a>
                        )}

                        {live && (
                            <a
                                href={live}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${title} live demo`}
                                className="inline-flex items-center gap-2 rounded-xl bg-primary-dark px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark/90"
                            >
                                Live Demo
                                <ExternalLink size={16} />
                            </a>
                        )}
                    </div>
                )}
            </div>
        </motion.article>
    );
}

export default ProjectCard;
