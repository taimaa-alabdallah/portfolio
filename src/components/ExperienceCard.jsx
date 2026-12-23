
import {
    BriefcaseBusiness,
    CalendarDays,
    MapPin,
} from "lucide-react";
import { motion } from "motion/react";

function ExperienceCard({ experience }) {
    const {
        title,
        company,
        type,
        duration,
        location,
        description,
        responsibilities,
        technologies,
    } = experience;

    return (
        <motion.article
            whileHover={{ y: -3 }}
            transition={{ duration: 0.25 }}
            className="
                rounded-2xl border border-border
                bg-white p-6 shadow-sm
                transition-colors duration-300
                hover:border-primary/50
                hover:shadow-md
                md:p-8
            "
        >
            {/* Header */}
            <div
                className="
                    flex flex-col gap-4
                    sm:flex-row sm:items-start
                    sm:justify-between
                "
            >
                <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                        {title}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-primary-dark">
                        <BriefcaseBusiness size={18} />

                        <span className="font-medium">
                            {company}
                        </span>
                    </div>
                </div>

                <span
                    className="
                        self-start rounded-full
                        border border-primary/20
                        bg-primary/10 px-3 py-1
                        text-xs font-medium text-primary-dark
                    "
                >
                    {type}
                </span>
            </div>

            {/* Duration and Location */}
            <div
                className="
                    mt-4 flex flex-wrap gap-4
                    text-sm text-muted
                "
            >
                <div className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    <span>{duration}</span>
                </div>

                {location && (
                    <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{location}</span>
                    </div>
                )}
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-relaxed text-muted">
                {description}
            </p>

            {/* Responsibilities */}
            <ul
                className="
                    mt-4 list-disc space-y-2
                    pl-5 text-sm leading-relaxed
                    text-foreground/75
                    marker:text-primary-dark
                "
            >
                {responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>

            {/* Technologies */}
            {technologies.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="
                                rounded-full border border-border
                                bg-background px-3 py-1
                                text-xs font-medium text-muted
                            "
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}
        </motion.article>
    );
}

export default ExperienceCard;
