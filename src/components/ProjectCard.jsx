import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project }) {
    const { title, description, image, technologies, github, live } = project;

    return (
        <article
            className="
        group flex h-full flex-col overflow-hidden
        rounded-2xl border border-slate-800
        bg-slate-900 transition-all duration-300
        hover:-translate-y-2 hover:border-teal-400/50
        hover:shadow-xl hover:shadow-teal-400/5
      "
        >
            {/* Project Image */}
            <div className="aspect-video overflow-hidden bg-slate-800">
                <img
                    src={image}
                    alt={`${title} project preview`}
                    loading="lazy"
                    className="
            h-full w-full object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
                />
            </div>

            {/* Project Content */}
            <div className="flex flex-1 flex-col gap-4 p-6">
                <h3 className="text-xl font-bold text-white">{title}</h3>

                <p className="text-sm leading-relaxed text-slate-400">
                    {description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="
                rounded-full border border-teal-400/20
                bg-teal-400/10 px-3 py-1
                text-xs font-medium text-teal-400
              "
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Project Links */}
                {(github || live) && (
                    <div className="mt-auto flex flex-wrap gap-4 pt-2">
                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  inline-flex items-center gap-2
                  text-sm font-medium text-slate-300
                  transition-colors hover:text-teal-400
                "
                            >
                                <FaGithub size={18} />
                                GitHub
                            </a>
                        )}

                        {live && (
                            <a
                                href={live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  inline-flex items-center gap-2
                  text-sm font-medium text-slate-300
                  transition-colors hover:text-teal-400
                "
                            >
                                <ExternalLink size={18} />
                                Live Demo
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default ProjectCard;
