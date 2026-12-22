import { Code2, Palette, Wrench, BookOpen } from "lucide-react";

export const skillCategories = [
    {
        id: "frontend",
        title: "Front-End",
        description: "Core web development technologies",
        icon: Code2,
        skills: ["HTML5", "CSS3", "JavaScript", "React.js"],
    },
    {
        id: "styling",
        title: "Styling & UI",
        description: "Responsive and modern interfaces",
        icon: Palette,
        skills: [
            "Tailwind CSS",
            "Responsive Design",
            "CSS Flexbox",
            "CSS Grid",
        ],
    },
    {
        id: "tools",
        title: "Development Tools",
        description: "Tools for development and collaboration",
        icon: Wrench,
        skills: ["Git", "GitHub", "Vite", "VS Code", "Postman"],
    },
    {
        id: "additional",
        title: "Additional Technologies",
        description: "Technologies I am exploring",
        icon: BookOpen,
        skills: ["Next.js", "TypeScript", "Python", "PostgreSQL"],
    },
];
