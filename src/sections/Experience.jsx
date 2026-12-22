import SectionTitle from "../components/SectionTitle";
import ExperienceCard from "../components/ExperienceCard";
import { experiences } from "../data/experience";

function Experience() {
    return (
        <section
            id="experience"
            className="scroll-mt-24 bg-slate-950 py-20 md:py-24"
        >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <SectionTitle subtitle="My Journey" title="Experience" />

                <div
                    className="
            relative mt-12 ml-2
            border-l-2 border-slate-800
            pl-6 md:pl-10
          "
                >
                    {experiences.map((experience, index) => (
                        <div
                            key={experience.id}
                            className={
                                index === experiences.length - 1
                                    ? "relative"
                                    : "relative pb-8"
                            }
                        >
                            {/* Timeline Dot */}
                            <span
                                aria-hidden="true"
                                className="
                  absolute -left-[33px] top-8
                  h-4 w-4 rounded-full
                  border-4 border-slate-950
                  bg-teal-400
                  ring-2 ring-teal-400
                  md:-left-[49px]
                "
                            />

                            <ExperienceCard experience={experience} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;
