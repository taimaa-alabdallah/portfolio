import { Mail, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { contactInfo } from "../data/contact";

const footerLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-background text-muted">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
                    {/* Brand */}
                    <div>
                        <a
                            href="#home"
                            className="
                                inline-flex items-center gap-2
                                font-heading text-2xl font-semibold
                                text-foreground transition-colors
                                hover:text-primary-dark
                            "
                        >
                            <span
                                className="
                                flex h-9 w-9 items-center justify-center
                                rounded-xl bg-primary/20 text-primary-dark
                            "
                            >
                                <Code2 size={21} />
                            </span>
                            Taimaa<span className="text-primary-dark">.</span>
                        </a>

                        <p className="mt-4 max-w-sm text-sm leading-relaxed">
                            Front-End Developer passionate about building
                            responsive, modern, and user-friendly web
                            applications.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h3 className="mb-5 font-semibold text-foreground">
                            Quick Links
                        </h3>

                        <nav
                            aria-label="Footer navigation"
                            className="grid grid-cols-2 gap-x-6 gap-y-3"
                        >
                            {footerLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="
                                        w-fit text-sm transition-colors
                                        hover:text-primary-dark
                                    "
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="mb-5 font-semibold text-foreground">
                            Connect With Me
                        </h3>

                        <p className="mb-4 text-sm leading-relaxed">
                            Feel free to connect with me or send me an email.
                        </p>

                        <div className="flex items-center gap-3">
                            <a
                                href={contactInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                                className="
                                    flex h-11 w-11 items-center
                                    justify-center rounded-xl
                                    border border-border bg-white
                                    text-foreground transition-all
                                    hover:-translate-y-1
                                    hover:border-primary
                                    hover:text-primary-dark
                                "
                            >
                                <FaGithub size={20} />
                            </a>

                            <a
                                href={`mailto:${contactInfo.email}`}
                                aria-label="Send me an email"
                                className="
                                    flex h-11 w-11 items-center
                                    justify-center rounded-xl
                                    border border-border bg-white
                                    text-foreground transition-all
                                    hover:-translate-y-1
                                    hover:border-primary
                                    hover:text-primary-dark
                                "
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div
                    className="mt-12 border-t border-border pt-6"
                >
                    <p className="text-center text-sm">
                        © {currentYear} Taimaa. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
