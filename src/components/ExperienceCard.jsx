import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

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
        <article
            className="
        rounded-2xl border border-slate-800
        bg-slate-900 p-6
        transition-all duration-300
        hover:border-teal-400/50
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
                    <h3 className="text-xl font-bold text-white">{title}</h3>

                    <div
                        className="
              mt-2 flex items-center gap-2
              text-teal-400
            "
                    >
                        <BriefcaseBusiness size={18} />

                        <span className="font-medium">{company}</span>
                    </div>
                </div>

                <span
                    className="
            self-start rounded-full
            border border-teal-400/20
            bg-teal-400/10 px-3 py-1
            text-xs font-medium text-teal-400
          "
                >
                    {type}
                </span>
            </div>

            {/* Duration and Location */}
            <div
                className="
          mt-4 flex flex-wrap gap-4
          text-sm text-slate-400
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
            <p
                className="
          mt-5 text-sm leading-relaxed
          text-slate-300
        "
            >
                {description}
            </p>

            {/* Responsibilities */}
            <ul
                className="
          mt-4 list-disc space-y-2
          pl-5 text-sm leading-relaxed
          text-slate-400
          marker:text-teal-400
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
                rounded-full border
                border-slate-700 bg-slate-800
                px-3 py-1 text-xs
                font-medium text-slate-300
              "
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}
        </article>
    );
}

export default ExperienceCard;
