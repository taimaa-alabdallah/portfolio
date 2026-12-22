import SectionTitle from "../components/SectionTitle";
import SkillCard from "../components/SkillCard";

import { skillCategories } from "../data/skills";

function Skills() {
    return (
        <section id="skills" className="bg-slate-950 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle subtitle="My Toolkit" title="Technical Skills" />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {skillCategories.map((category) => (
                        <SkillCard
                            key={category.id}
                            icon={category.icon}
                            title={category.title}
                            description={category.description}
                            skills={category.skills}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
