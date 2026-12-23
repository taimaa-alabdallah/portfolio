import { motion } from "motion/react";

const cardThemes = {
    frontend: {
        icon: "bg-[#E8E2F3] text-[#8F7BB5]",
        chip: "bg-[#F3EFF9] border-[#E8E2F3]",
    },
    styling: {
        icon: "bg-[#DCECE7] text-[#628F7E]",
        chip: "bg-[#EFF6F2] border-[#DCECE7]",
    },
    tools: {
        icon: "bg-[#F5E5E0] text-[#B47E70]",
        chip: "bg-[#FAF1EE] border-[#F5E5E0]",
    },
    additional: {
        icon: "bg-[#F5EEDB] text-[#A18B54]",
        chip: "bg-[#FAF6E9] border-[#F0E8D1]",
    },
};

function SkillCard({ id, icon: Icon, title, description, skills, index = 0 }) {
    const theme = cardThemes[id] || cardThemes.frontend;

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: "easeOut",
            }}
            whileHover={{ y: -6 }}
            className="group rounded-3xl border border-border bg-white p-6 shadow-sm shadow-black/2 transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 sm:p-8"
        >
            {/* Category Header */}
            <div className="mb-7 flex items-start gap-4">
                {/* Category Icon */}
                <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${theme.icon}`}
                >
                    <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Title and Description */}
                <div className="pt-1">
                    <h3 className="text-xl font-bold text-foreground">
                        {title}
                    </h3>

                    <p className="mt-1 text-sm leading-relaxed text-muted">
                        {description}
                    </p>
                </div>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                    <span
                        key={skill}
                        className={`rounded-xl border px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/40 ${theme.chip}`}
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Bottom Decoration */}
            <div className="mt-7 h-1 w-12 rounded-full bg-primary/30 transition-all duration-300 group-hover:w-20 group-hover:bg-primary-dark/60" />
        </motion.article>
    );
}

export default SkillCard;
