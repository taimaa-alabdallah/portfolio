import { GraduationCap, BriefcaseBusiness, Code2 } from "lucide-react";

import SectionTitle from "../components/SectionTitle";
import InfoCard from "../components/InfoCard";

function About() {
    return (
        <section id="about" className="bg-slate-900/40 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6">
                <SectionTitle subtitle="Get to know me" title="About Me" />

                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    {/* About Content */}
                    <div className="space-y-5">
                        <h3 className="text-2xl font-semibold text-white">
                            My Background
                        </h3>

                        <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                            I'm a Front-End Developer with a background in
                            Communications Engineering from the University of
                            Aleppo.
                        </p>

                        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
                            I have hands-on experience building responsive web
                            applications using HTML, CSS, JavaScript, React, and
                            Tailwind CSS.
                        </p>

                        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
                            During my software development internship, I worked
                            on real-world React projects and strengthened my
                            skills in building reusable components and
                            responsive interfaces.
                        </p>

                        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
                            I'm passionate about learning new technologies,
                            solving problems, and creating user-friendly digital
                            experiences.
                        </p>
                    </div>

                    {/* Information Cards */}
                    <div className="grid grid-cols-1 gap-4">
                        <InfoCard
                            icon={GraduationCap}
                            title="Education"
                            description="Bachelor's degree in Communications Engineering — University of Aleppo."
                        />

                        <InfoCard
                            icon={BriefcaseBusiness}
                            title="Experience"
                            description="3-month software development internship working on React projects."
                        />

                        <InfoCard
                            icon={Code2}
                            title="Specialization"
                            description="Front-End Development with React, JavaScript, and Tailwind CSS."
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
