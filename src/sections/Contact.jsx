import { Mail, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "motion/react";

import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import { contactInfo } from "../data/contact";

function Contact() {
    return (
        <section id="contact" className="scroll-mt-24 bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionTitle subtitle="Get in Touch" title="Contact Me" />

                <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="
                            flex flex-col gap-6 rounded-2xl
                            border border-border bg-background
                            p-6 md:p-8
                        "
                    >
                        <div>
                            <h3 className="font-heading text-2xl font-semibold text-foreground">
                                Let's Work Together
                            </h3>

                            <p className="mt-3 leading-relaxed text-muted">
                                I'm open to front-end development opportunities,
                                freelance projects, and collaborations. Feel
                                free to reach out.
                            </p>
                        </div>

                        {/* Email */}
                        <a
                            href={`mailto:${contactInfo.email}`}
                            className="
                                flex items-center gap-4 rounded-xl
                                border border-border bg-white p-4
                                transition-all duration-300
                                hover:border-primary/50 hover:shadow-sm
                            "
                        >
                            <div
                                className="
                                flex h-12 w-12 shrink-0 items-center
                                justify-center rounded-xl bg-primary/15
                                text-primary-dark
                            "
                            >
                                <Mail size={22} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-sm text-muted">Email</p>
                                <p className="break-all font-medium text-foreground">
                                    {contactInfo.email}
                                </p>
                            </div>
                        </a>

                        {/* GitHub */}
                        <a
                            href={contactInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                flex items-center gap-4 rounded-xl
                                border border-border bg-white p-4
                                transition-all duration-300
                                hover:border-primary/50 hover:shadow-sm
                            "
                        >
                            <div
                                className="
                                flex h-12 w-12 shrink-0 items-center
                                justify-center rounded-xl bg-secondary
                                text-foreground
                            "
                            >
                                <FaGithub size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-muted">GitHub</p>
                                <p className="font-medium text-foreground">
                                    View my GitHub
                                </p>
                            </div>
                        </a>

                        <div
                            className="
                            mt-auto rounded-xl border border-primary/15
                            bg-primary/10 p-5
                        "
                        >
                            <p className="font-medium text-primary-dark">
                                Have a project in mind?
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-muted">
                                I'd love to hear about it and explore how we can
                                work together.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="
                            rounded-2xl border border-border
                            bg-background p-6 md:p-8
                        "
                    >
                        <h3
                            className="
                            mb-6 flex items-center gap-2
                            font-heading text-xl font-semibold
                            text-foreground
                        "
                        >
                            <Send size={20} className="text-primary-dark" />
                            Send a Message
                        </h3>

                        <ContactForm />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
