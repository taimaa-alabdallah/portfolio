
import { motion } from "motion/react";

import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";

import { skillCategories } from "../data/skills";

function Skills() {
    return (
        <section
            id="skills"
            className="overflow-hidden bg-background py-20 sm:py-24"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">

                <SectionTitle
                    subtitle="My Toolkit"
                    title="Technical Skills"
                />

                {/* Section Description */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-12 mt-5 max-w-2xl text-center text-base leading-7 text-muted sm:text-lg"
                >
                    The technologies and tools I use to build responsive,
                    modern, and user-friendly web applications.
                </motion.p>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {skillCategories.map((category, index) => (
                        <SkillCard
                            key={category.id}
                            id={category.id}
                            icon={category.icon}
                            title={category.title}
                            description={category.description}
                            skills={category.skills}
                            index={index}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Skills;
