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
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
            <nav
                aria-label="Main navigation"
                className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
            >
                {/* Logo */}
                <a
                    href="#home"
                    onClick={() => setIsMenuOpen(false)}
                    className="group flex items-center gap-2.5"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary-dark transition-transform duration-200 group-hover:scale-105">
                        <Code2 className="h-5 w-5" />
                    </span>

                    <span className="text-xl font-bold tracking-tight text-foreground">
                        Taimaa<span className="text-primary-dark">.</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <ul className="hidden items-center gap-2 lg:flex">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                aria-current={
                                    activeSection === link.id
                                        ? "location"
                                        : undefined
                                }
                                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                                    activeSection === link.id
                                        ? "bg-primary/20 text-primary-dark"
                                        : "text-muted hover:bg-primary/10 hover:text-primary-dark"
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
                    className="rounded-xl border border-border p-2.5 text-foreground transition-colors duration-200 hover:bg-primary/15 hover:text-primary-dark lg:hidden"
                >
                    {isMenuOpen ? (
                        <X className="h-5 w-5" />
                    ) : (
                        <Menu className="h-5 w-5" />
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <ul
                    id="mobile-menu"
                    className="space-y-1 border-t border-border/70 bg-background/95 px-6 py-4 backdrop-blur-xl lg:hidden"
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
                                className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                                    activeSection === link.id
                                        ? "bg-primary/20 text-primary-dark"
                                        : "text-muted hover:bg-primary/10 hover:text-primary-dark"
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
