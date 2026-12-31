import HeroImg from "../assets/images/hero-img.jpg";
import { ArrowRight, Download } from "lucide-react";

const technologies = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"];

function Hero() {
    return (
        <section
            id="home"
            className="flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-background py-16 sm:py-20"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
                {/* Hero Content */}
                <div className="space-y-7">
                    {/* Availability */}
                    <div className="inline-flex items-center gap-2.5 rounded-full border border-secondary bg-secondary/50 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span className="text-sm font-medium text-foreground">
                            Available for work
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="space-y-4">
                        <p className="text-lg font-medium text-muted sm:text-xl">
                            Hello, I'm Taimaa
                        </p>

                        <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                            Front-End
                            <span className="mt-1 block font-heading font-medium italic text-primary-dark">
                                Developer.
                            </span>
                        </h1>
                    </div>

                    {/* Description */}
                    <p className="max-w-xl text-base leading-8 text-muted sm:text-lg">
                        I build responsive, modern, and user-friendly web
                        applications using React.js, JavaScript, and Tailwind
                        CSS. I enjoy turning designs into functional web
                        experiences.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-2">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-dark px-6 py-3.5 font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:bg-primary-dark/90"
                        >
                            View Projects
                            <ArrowRight size={19} />
                        </a>

                        <a
                            href={`${import.meta.env.BASE_URL}Taimaa_Alabdallah_Frontend_Developer_CV.pdf`}
                            download="Taimaa_Alabdallah_Frontend_Developer_CV.pdf"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 font-semibold text-foreground transition-all duration-200 hover:-translate-y-1 hover:border-primary-dark hover:text-primary-dark"
                        >
                            Download CV
                            <Download size={19} />
                        </a>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-3 pt-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                            Technologies I work with
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {technologies.map((tech, index) => (
                                <span
                                    key={tech}
                                    className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-transform duration-200 hover:-translate-y-1 ${
                                        index % 2 === 0
                                            ? "border-primary/20 bg-primary/10 text-primary-dark"
                                            : "border-secondary bg-secondary/60 text-foreground"
                                    }`}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:justify-end">
                    {/* Decorative Background */}
                    <div
                        aria-hidden="true"
                        className="absolute right-0 top-8 h-64 w-64 rounded-full bg-primary/20 blur-3xl sm:h-80 sm:w-80"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute bottom-4 left-0 h-40 w-40 rounded-full bg-secondary blur-2xl"
                    />

                    {/* Image Container */}
                    <div className="relative w-full overflow-hidden rounded-4xl border border-white bg-white p-3 shadow-xl shadow-primary/10 transition-transform duration-300 hover:-translate-y-1">
                        <img
                            src={HeroImg}
                            alt="Portfolio hero visual"
                            className="aspect-4/5 w-full rounded-3xl object-cover"
                        />
                    </div>

                    {/* Decorative Element */}
                    <div className="absolute -bottom-5 -left-4 z-0 h-20 w-20 rounded-2xl border border-primary/30 bg-primary/10" />
                </div>
            </div>
        </section>
    );
}

export default Hero;
