import { ArrowRight, Download } from "lucide-react";

function Hero() {
    return (
        <section
            id="home"
            className="flex min-h-[calc(100vh-80px)] items-center bg-slate-950 py-16"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2">
                {/* Hero Content */}
                <div className="space-y-6">
                    {/* Availability */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2">
                        <span className="h-2 w-2 rounded-full bg-teal-400" />
                        <span className="text-sm font-medium text-teal-400">
                            Available for work
                        </span>
                    </div>

                    {/* Heading */}
                    <div className="space-y-3">
                        <p className="text-xl text-slate-300">Hi, I'm Taimaa</p>

                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Front-End{" "}
                            <span className="text-teal-400">Developer</span>
                        </h1>
                    </div>

                    {/* Description */}
                    <p className="max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                        I build responsive, modern, and user-friendly web
                        applications using React.js, JavaScript, and Tailwind
                        CSS. I enjoy turning designs into functional web
                        experiences.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-teal-600"
                        >
                            View Projects
                            <ArrowRight size={20} />
                        </a>

                        <a
                            href={`${import.meta.env.BASE_URL}cv.pdf`}
                            download="Taimaa-CV.pdf"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white transition-colors hover:border-teal-400 hover:text-teal-400"
                        >
                            Download CV
                            <Download size={20} />
                        </a>
                    </div>

                    {/* Main Technologies */}
                    <div className="flex flex-wrap gap-2 pt-2">
                        {["HTML", "CSS", "JavaScript", "React", "Tailwind"].map(
                            (tech) => (
                                <span
                                    key={tech}
                                    className="rounded-md bg-slate-800 px-3 py-1 text-sm text-slate-300"
                                >
                                    {tech}
                                </span>
                            ),
                        )}
                    </div>
                </div>

                {/* Code Card */}
                <div className="flex justify-center lg:justify-end">
                    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl shadow-teal-500/10">
                        {/* Window Header */}
                        <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800 px-5 py-4">
                            <span className="h-3 w-3 rounded-full bg-red-400" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400" />
                            <span className="h-3 w-3 rounded-full bg-green-400" />

                            <span className="ml-3 text-sm text-slate-400">
                                developer.js
                            </span>
                        </div>

                        {/* Code Content */}
                        <div className="overflow-x-auto p-5 sm:p-7">
                            <pre className="font-mono text-sm leading-8 sm:text-base">
                                <code>
                                    <span className="text-purple-400">
                                        const
                                    </span>
                                    {" developer = "}
                                    <span className="text-white">{"{"}</span>
                                    {"\n"}
                                    {"  "}
                                    <span className="text-teal-300">name</span>
                                    {": "}
                                    <span className="text-amber-300">
                                        "Taimaa"
                                    </span>
                                    {",\n"}
                                    {"  "}
                                    <span className="text-teal-300">role</span>
                                    {": "}
                                    <span className="text-amber-300">
                                        "Front-End Developer"
                                    </span>
                                    {",\n"}
                                    {"  "}
                                    <span className="text-teal-300">
                                        skills
                                    </span>
                                    {": [\n"}
                                    {"    "}
                                    <span className="text-amber-300">
                                        "JavaScript"
                                    </span>
                                    {",\n"}
                                    {"    "}
                                    <span className="text-amber-300">
                                        "React"
                                    </span>
                                    {",\n"}
                                    {"    "}
                                    <span className="text-amber-300">
                                        "Tailwind CSS"
                                    </span>
                                    {"\n  ],\n"}
                                    {"  "}
                                    <span className="text-teal-300">
                                        learning
                                    </span>
                                    {": "}
                                    <span className="text-amber-300">
                                        "Machine Learning"
                                    </span>
                                    {"\n"}
                                    <span className="text-white">{"};"}</span>
                                </code>
                            </pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
