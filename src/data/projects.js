import ecommerceImage from "../assets/images/ecommerce.png";
import weatherImage from "../assets/images/weather-app.png";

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
];
