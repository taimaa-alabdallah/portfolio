import { Mail, ArrowUp } from "lucide-react";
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
        <footer
            className="
        border-t border-slate-800
        bg-slate-900 text-slate-400
      "
        >
            <div
                className="
          mx-auto max-w-7xl
          px-4 py-12 sm:px-6 lg:px-8
        "
            >
                {/* Main Footer Content */}
                <div
                    className="
            grid grid-cols-1 gap-10
            md:grid-cols-3
          "
                >
                    {/* Brand */}
                    <div>
                        <a
                            href="#home"
                            className="
                text-2xl font-bold text-white
                transition-colors hover:text-teal-400
              "
                        >
                            My<span className="text-teal-400">Portfolio</span>
                        </a>

                        <p
                            className="
                mt-3 max-w-sm text-sm
                leading-relaxed
              "
                        >
                            Front-End Developer passionate about building
                            responsive, modern, and user-friendly web
                            applications.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div>
                        <h3
                            className="
                mb-4 text-lg font-semibold
                text-white
              "
                        >
                            Quick Links
                        </h3>

                        <nav
                            aria-label="Footer navigation"
                            className="flex flex-col gap-2"
                        >
                            {footerLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    className="
                    w-fit text-sm
                    transition-colors
                    hover:text-teal-400
                  "
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3
                            className="
                mb-4 text-lg font-semibold
                text-white
              "
                        >
                            Connect With Me
                        </h3>

                        <div className="flex items-center gap-3">
                            <a
                                href={contactInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub profile"
                                className="
                  flex h-10 w-10 items-center
                  justify-center rounded-lg
                  border border-slate-700
                  bg-slate-800 text-slate-300
                  transition-colors
                  hover:border-teal-400
                  hover:text-teal-400
                "
                            >
                                <FaGithub size={20} />
                            </a>

                            <a
                                href={`mailto:${contactInfo.email}`}
                                aria-label="Send me an email"
                                className="
                  flex h-10 w-10 items-center
                  justify-center rounded-lg
                  border border-slate-700
                  bg-slate-800 text-slate-300
                  transition-colors
                  hover:border-teal-400
                  hover:text-teal-400
                "
                            >
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div
                    className="
            mt-10 flex flex-col items-center
            justify-between gap-4
            border-t border-slate-800 pt-6
            sm:flex-row
          "
                >
                    <p className="text-center text-sm">
                        © {currentYear} My Portfolio. All rights reserved.
                    </p>

                    <a
                        href="#home"
                        className="
              inline-flex items-center gap-2
              text-sm transition-colors
              hover:text-teal-400
            "
                    >
                        Back to top
                        <ArrowUp size={16} />
                    </a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
