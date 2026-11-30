import type { Service } from "@/types";
const entries: Omit<Service, "whatsappMessage">[] = [
  {
    title: "Landing Pages",
    description:
      "Tu propuesta, presentada con claridad. Una página enfocada en convertir visitas en conversaciones.",
    icon: "web",
    features: ["Diseño responsive", "Llamados a la acción", "SEO inicial"],
  },
  {
    title: "Páginas web profesionales",
    description:
      "Una presencia digital que refleje la identidad y los objetivos de tu proyecto.",
    icon: "code",
    features: [
      "Diseño a medida",
      "Navegación intuitiva",
      "Optimización de rendimiento",
    ],
  },
  {
    title: "Portafolios profesionales",
    description:
      "Dale a tu trabajo un espacio propio, diseñado para generar nuevas oportunidades.",
    icon: "portfolio",
    features: [
      "Perfil y proyectos",
      "Contenido organizado",
      "Contacto directo",
    ],
  },
  {
    title: "Sitios para negocios",
    description: "Acerca tus servicios a las personas que los necesitan.",
    icon: "business",
    features: [
      "Presentación del negocio",
      "Catálogo de servicios",
      "Integración de contacto",
    ],
  },
  {
    title: "Interfaces React / Next.js",
    description:
      "Interfaces modernas, reutilizables y preparadas para crecer contigo.",
    icon: "code",
    features: [
      "Componentes reutilizables",
      "Experiencia accesible",
      "TypeScript",
    ],
  },
  {
    title: "Integración con bases de datos",
    description:
      "Conecta tu aplicación con la información que necesita para funcionar.",
    icon: "database",
    features: [
      "Modelado de datos",
      "Consultas SQL",
      "Integración de aplicaciones",
    ],
  },
  {
    title: "Soporte TI",
    description:
      "Acompañamiento para resolver problemas y mantener tus herramientas funcionando.",
    icon: "support",
    features: [
      "Diagnóstico técnico",
      "Configuración de equipos",
      "Orientación tecnológica",
    ],
  },
  {
    title: "Soluciones digitales personalizadas",
    description: "Transformemos una necesidad concreta en una solución útil.",
    icon: "custom",
    features: [
      "Análisis de necesidades",
      "Propuesta a medida",
      "Enfoque práctico",
    ],
  },
];
export const services: Service[] = entries.map((service) => ({
  ...service,
  whatsappMessage: `Hola Benjamín, vi tu portafolio y me interesa consultar por el servicio de ${service.title}.`,
}));
