function SkillCard({ icon: Icon, title, description, skills }) {
    return (
        <article className="group rounded-2xl border border-slate-700 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-400/60 hover:shadow-lg hover:shadow-teal-500/5 sm:p-8">
            {/* Category Header */}
            <div className="mb-6 flex items-start gap-4">
                {/* Category Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10 text-teal-400 transition-colors duration-300 group-hover:bg-teal-500/20">
                    <Icon size={26} aria-hidden="true" />
                </div>

                {/* Title and Description */}
                <div>
                    <h3 className="text-xl font-semibold text-white">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                        {description}
                    </p>
                </div>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm font-medium text-slate-300"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </article>
    );
}

export default SkillCard;
