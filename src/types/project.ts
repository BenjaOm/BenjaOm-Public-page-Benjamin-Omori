export interface ProjectArchitecture {
  frontend?: string;
  backend?: string;
  database?: string;
  auth?: string;
  security?: string;
  deployment?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  imagePosition?: string;
  accentColor?: string;
  featuresNote?: string;
  technologies: string[];
  primaryTechnologies?: string[];
  category: string;
  subcategory?: string;
  developmentType: "Frontend" | "Full Stack";
  status: "Publicado" | "En desarrollo";
  demoUrl: string;
  githubUrl?: string;
  featured?: boolean;
  features?: string[];
  architecture?: ProjectArchitecture;
}
