import { motion } from "motion/react";
import { GraduationCap, BriefcaseBusiness, Code2 } from "lucide-react";

import AboutImg from "../assets/images/about-img.jpg";
import SectionTitle from "../components/SectionTitle";

const infoCards = [
    {
        icon: GraduationCap,
        title: "Education",
        description: "Communications Engineering",
    },
    {
        icon: BriefcaseBusiness,
        title: "Experience",
        description: "Software Development Internship",
    },
    {
        icon: Code2,
        title: "Specialization",
        description: "React & Front-End Development",
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.6,
            ease: "easeOut",
        },
    },
};

function About() {
    return (
        <section id="about" className="overflow-hidden bg-white py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <SectionTitle subtitle="Get to know me" title="About Me" />

                <div className="mt-12 grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
                    {/* About Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative mx-auto w-full max-w-md"
                    >
                        {/* Decorative Background */}
                        <div
                            aria-hidden="true"
                            className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-primary/15 blur-2xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full bg-secondary blur-2xl"
                        />

                        {/* Image */}
                        <div className="relative rounded-4xl border border-border bg-background p-3 shadow-xl shadow-primary/5">
                            <img
                                src={AboutImg}
                                alt="About me"
                                loading="lazy"
                                className="aspect-4/5 w-full rounded-3xl object-cover"
                            />
                        </div>

                        {/* Decorative Shape */}
                        <div
                            aria-hidden="true"
                            className="absolute -bottom-5 -left-5 z-0 h-20 w-20 rounded-2xl border border-primary/30 bg-primary/10"
                        />
                    </motion.div>

                    {/* About Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants}>
                            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary-dark">
                                My Background
                            </p>

                            <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                                Building ideas into{" "}
                                <span className="font-heading font-medium italic text-primary-dark">
                                    digital experiences.
                                </span>
                            </h3>
                        </motion.div>

                        <motion.p
                            variants={itemVariants}
                            className="text-base leading-8 text-muted sm:text-lg"
                        >
                            I'm a Front-End Developer with a background in
                            Communications Engineering from the University of
                            Aleppo.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-base leading-8 text-muted sm:text-lg"
                        >
                            I have hands-on experience building responsive web
                            applications using HTML, CSS, JavaScript, React, and
                            Tailwind CSS.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-base leading-8 text-muted sm:text-lg"
                        >
                            During my software development internship, I worked
                            on real-world React projects and strengthened my
                            skills in building reusable components and
                            responsive interfaces.
                        </motion.p>

                        <motion.p
                            variants={itemVariants}
                            className="text-base leading-8 text-muted sm:text-lg"
                        >
                            I'm passionate about learning new technologies,
                            solving problems, and creating user-friendly digital
                            experiences.
                        </motion.p>

                        {/* Information Cards */}
                        <motion.div
                            variants={containerVariants}
                            className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3"
                        >
                            {infoCards.map((card) => {
                                const Icon = card.icon;

                                return (
                                    <motion.div
                                        key={card.title}
                                        variants={itemVariants}
                                        whileHover={{ y: -5 }}
                                        className="rounded-2xl border border-border bg-background p-4 transition-colors duration-200 hover:border-primary/40"
                                    >
                                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary-dark">
                                            <Icon size={20} />
                                        </div>

                                        <h4 className="mb-1 text-sm font-bold text-foreground">
                                            {card.title}
                                        </h4>

                                        <p className="text-xs leading-5 text-muted">
                                            {card.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default About;
