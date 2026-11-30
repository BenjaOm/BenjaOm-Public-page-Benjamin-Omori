import type { Experience } from "@/types";
export const experience: Experience[] = [
  {
    company: "RedTattoo · Proyecto independiente",
    role: "Desarrollador Full Stack",
    period: "En desarrollo",
    description:
      "Desarrollo Full Stack independiente, con responsabilidades en frontend y backend, definición de la arquitectura de software, diseño de la base de datos PostgreSQL, implementación de autenticación y gestión de usuarios, seguridad mediante Row Level Security (RLS) y despliegue de la aplicación.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS",
    ],
  },
  {
    company: "Apiux SpA",
    role: "Desarrollador web Front-end",
    period: "Ene 2024 — Abr 2024",
    description:
      "Desarrollo del frontend de un sistema web para la gestión de dinero: interfaces responsive, componentes reutilizables, formularios y validaciones, con una estructura preparada para integrarse con servicios y APIs del backend. Trabajo colaborativo bajo metodología Scrum.",
    technologies: ["React.js", "JavaScript", "CSS", "Materialize CSS", "Scrum"],
  },
  {
    company: "Proyectos personales / independientes",
    role: "Desarrollo web independiente",
    period: "Proyectos independientes",
    description:
      "Participación en proyectos de páginas web estáticas, aplicando estructura semántica, diseño responsive, organización de contenidos y buenas prácticas de desarrollo.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    company: "Proyecto académico",
    role: "Aplicación Web Colaborativa",
    period: "Experiencia académica",
    description:
      "Proyecto de título de Ingeniería en Informática: sistema colaborativo y funcional de monitoreo delictual y análisis geoespacial, contextualizado en el Plan Cuadrante de la Segunda Comisaría de Carabineros de Copiapó. Integra una aplicación móvil con React Native y Expo para reportes ciudadanos con fotografías, descripciones y geolocalización; una plataforma web centralizada para gestionar y visualizar incidentes mediante GIS; y servicios cloud con Microsoft Azure y Azure Cosmos DB compatible con MongoDB. Incluye identificación de zonas de riesgo y un chatbot de asistencia ciudadana. La solución cumplió su propósito técnico y académico, sin despliegue oficial en Carabineros de Chile.",
    technologies: [
      "React",
      "React Native",
      "Expo",
      "JavaScript",
      "MongoDB",
      "Microsoft Azure",
      "Azure Cosmos DB",
      "GIS",
      "CSS",
      "Bootstrap",
    ],
  },
];
