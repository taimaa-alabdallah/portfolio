import { Mail, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import { contactInfo } from "../data/contact";

function Contact() {
    return (
        <section
            id="contact"
            className="scroll-mt-24 bg-slate-950 py-20 md:py-24"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle subtitle="Get in Touch" title="Contact Me" />

                <div
                    className="
            mt-12 grid grid-cols-1 gap-8
            lg:grid-cols-2
          "
                >
                    {/* Contact Information */}
                    <div
                        className="
              flex flex-col gap-6 rounded-2xl
              border border-slate-800 bg-slate-900
              p-6 md:p-8
            "
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-white">
                                Let's Work Together
                            </h3>

                            <p className="mt-3 leading-relaxed text-slate-400">
                                I'm open to front-end development opportunities,
                                freelance projects, and collaborations. Feel
                                free to reach out.
                            </p>
                        </div>

                        <a
                            href={`mailto:${contactInfo.email}`}
                            className="
                flex items-center gap-4 rounded-xl
                bg-slate-800 p-4 transition-colors
                hover:bg-slate-700
              "
                        >
                            <Mail
                                className="shrink-0 text-teal-400"
                                size={22}
                            />

                            <div className="min-w-0">
                                <p className="text-sm text-slate-400">Email</p>
                                <p className="break-all font-medium text-white">
                                    {contactInfo.email}
                                </p>
                            </div>
                        </a>

                        <a
                            href={contactInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                flex items-center gap-4 rounded-xl
                bg-slate-800 p-4 transition-colors
                hover:bg-slate-700
              "
                        >
                            <FaGithub
                                className="shrink-0 text-teal-400"
                                size={22}
                            />

                            <div>
                                <p className="text-sm text-slate-400">GitHub</p>
                                <p className="font-medium text-white">
                                    View my GitHub
                                </p>
                            </div>
                        </a>
                    </div>

                    {/* Contact Form */}
                    <div
                        className="
              rounded-2xl border border-slate-800
              bg-slate-900 p-6 md:p-8
            "
                    >
                        <h3
                            className="
                mb-6 flex items-center gap-2
                text-xl font-bold text-white
              "
                        >
                            <Send size={20} className="text-teal-400" />
                            Send a Message
                        </h3>

                        <ContactForm email={contactInfo.email} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
