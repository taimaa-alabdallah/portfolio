import ecommerceImage from "../assets/images/ecommerce.png";
import weatherImage from "../assets/images/weather-app.png";
import nexoraImage from "../assets/images/nexora.png";

export const projects = [
    {
        id: 1,
        title: "E-Commerce Website",
        description:
            "A responsive e-commerce website featuring product listings and a modern shopping interface.",
        image: ecommerceImage,
        technologies: ["React", "JavaScript", "Tailwind CSS"],
        github: "https://github.com/taimaa-alabdallah/e-commerce.git",
        live: "https://taimaa-alabdallah-e-commerce.vercel.app",
        featured: true,
    },
    {
        id: 2,
        title: "Weather App",
        description:
            "A weather application that displays weather conditions and forecasts using API integration.",
        image: weatherImage,
        technologies: ["React", "JavaScript", "Axios", "Open-Meteo API"],
        github: "https://github.com/taimaa-alabdallah/weather-app.git",
        live: "https://weather-app-pi-three-60.vercel.app",
        featured: true,
    },
    {
        id: 3,
        title: "Nexora – SaaS Dashboard",
        description:
            "A modern SaaS dashboard for managing projects, tasks, and teams. Features dynamic analytics, interactive charts, Kanban task management, calendar views, and real-time activity tracking using Zustand and LocalStorage.",
        image: nexoraImage,
        technologies: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Zustand",
            "React Router",
            "Recharts",
            "React Hook Form",
            "Zod",
            "DnD Kit",
            "Vercel",
        ],
        github: "https://github.com/taimaa-alabdallah/nexora-dashboard",
        live: "https://nexora-dashboard-gilt.vercel.app",
        featured: true,
    },
];
