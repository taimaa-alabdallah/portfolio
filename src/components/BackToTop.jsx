import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 500);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (!isVisible) return null;

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="
        fixed bottom-6 right-6 z-40
        flex h-12 w-12 items-center justify-center
        rounded-full bg-teal-400 text-slate-950
        shadow-lg shadow-teal-400/20
        transition-all duration-300
        hover:-translate-y-1 hover:bg-teal-300
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-teal-400
      "
        >
            <ArrowUp size={22} />
        </button>
    );
}

export default BackToTop;
