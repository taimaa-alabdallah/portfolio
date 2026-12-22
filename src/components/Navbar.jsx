import { useEffect, useState } from "react";
import { Code2, Menu, X } from "lucide-react";

const navLinks = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
];

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            let currentSection = "home";

            for (const link of navLinks) {
                const section = document.getElementById(link.id);

                if (section && section.getBoundingClientRect().top <= 100) {
                    currentSection = link.id;
                }
            }

            setActiveSection(currentSection);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-md">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6"
            >
                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 text-2xl font-bold text-white"
                >
                    <Code2 className="h-8 w-8 text-teal-400" />
                    <span>Taimaa</span>
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                aria-current={
                                    activeSection === link.id
                                        ? "location"
                                        : undefined
                                }
                                className={`text-sm font-medium transition-colors duration-200 ${
                                    activeSection === link.id
                                        ? "text-teal-400"
                                        : "text-slate-300 hover:text-teal-400"
                                }`}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-menu"
                    className="rounded-lg p-2 text-white hover:bg-slate-800 lg:hidden"
                >
                    {isMenuOpen ? (
                        <X className="h-6 w-6" />
                    ) : (
                        <Menu className="h-6 w-6" />
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <ul
                    id="mobile-menu"
                    className="space-y-1 border-t border-slate-800 px-6 py-4 lg:hidden"
                >
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                onClick={() => setIsMenuOpen(false)}
                                aria-current={
                                    activeSection === link.id
                                        ? "location"
                                        : undefined
                                }
                                className={`block rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                    activeSection === link.id
                                        ? "bg-slate-800 text-teal-400"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-teal-400"
                                }`}
                            >
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}

export default Navbar;
