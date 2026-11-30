export type SkillCategory =
  | "Frontend"
  | "Lenguajes"
  | "Bases de datos"
  | "Herramientas"
  | "Ciberseguridad"
  | "Gestión";
export interface Skill {
  name: string;
  categories: SkillCategory[];
  icon?: string;
  color?: string;
}
export * from "./project";
export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: string[];
}
export interface Certification {
  title: string;
  issuer?: string;
  date?: string;
  description: string;
  credentialUrl?: string;
  icon: "graduation" | "code" | "cloud" | "scrum";
  pending?: boolean;
}
export interface Service {
  title: string;
  description: string;
  icon:
    | "web"
    | "code"
    | "portfolio"
    | "business"
    | "database"
    | "support"
    | "custom";
  features: string[];
  whatsappMessage: string;
}
