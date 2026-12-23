import { motion } from "motion/react";
import SectionTitle from "../components/SectionTitle";
import ExperienceCard from "../components/ExperienceCard";
import { experiences } from "../data/experience";

function Experience() {
    return (
        <section
            id="experience"
            className="scroll-mt-24 bg-background py-20 md:py-24"
        >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <SectionTitle subtitle="My Journey" title="Experience" />

                <div className="relative mt-12 ml-2 border-l-2 border-border pl-6 md:pl-10">
                    {experiences.map((experience, index) => (
                        <motion.div
                            key={experience.id}
                            className={
                                index === experiences.length - 1
                                    ? "relative"
                                    : "relative pb-8"
                            }
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.12,
                            }}
                        >
                            {/* Timeline Dot */}
                            <span
                                aria-hidden="true"
                                className="
                                    absolute -left-8 top-8
                                    h-4 w-4 rounded-full
                                    border-4 border-background
                                    bg-primary
                                    ring-2 ring-primary/30
                                    md:-left-12
                                "
                            />

                            <ExperienceCard experience={experience} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
