import type { Certification } from "@/types";
export const certifications: Certification[] = [
  {
    title: "Ingeniería en Informática",
    issuer: "Universidad Tecnológica de Chile INACAP · Copiapó",
    date: "2023",
    description:
      "Egresado. Formación en desarrollo de software, bases de datos, ciberseguridad, redes y gestión de proyectos tecnológicos.",
    icon: "graduation",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy · OpenEDG Python Institute",
    date: "19 de mayo de 2023",
    description:
      "Curso completado de fundamentos de Python 3: programación, pensamiento algorítmico, depuración y resolución de problemas.",
    credentialUrl: "/certifications/python-essentials-1.pdf",
    icon: "code",
  },
  {
    title: "Scrum Foundation Professional Certificate (SFPC)",
    issuer: "CertiProf",
    date: "26 de diciembre de 2022",
    description:
      "Certificación en fundamentos de Scrum y trabajo con metodologías ágiles.",
    credentialUrl: "/certifications/scrum-foundation.pdf",
    icon: "scrum",
  },
  {
    title: "Desarrollo Full Stack: React, Node.js y MongoDB",
    issuer: "Udemy",
    description:
      "Curso incluido en el CV. Formación en desarrollo Full Stack con React, Node.js y MongoDB.",
    icon: "code",
  },
  {
    title: "Git y GitHub",
    issuer: "Udemy",
    description: "Certificado de Git y GitHub.",
    icon: "code",
  },
];
