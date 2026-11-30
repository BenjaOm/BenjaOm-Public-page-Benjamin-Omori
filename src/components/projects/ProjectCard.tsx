"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { ExternalLink, Eye, Github } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const displayTechnologies = [
    ...new Set(project.primaryTechnologies ?? project.technologies),
  ];

  return (
    <article
      className="project-card"
      style={
        {
          "--project-accent": project.accentColor ?? "#3B82F6",
        } as CSSProperties
      }
    >
      <button
        type="button"
        className="project-card-image-wrap"
        onClick={() => onSelect(project)}
        aria-label={`Ver detalles de ${project.title}`}
      >
        <Image
          src={project.image}
          alt={`Vista previa de ${project.title}`}
          width={720}
          height={405}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          loading="lazy"
          style={{ objectPosition: project.imagePosition ?? "center" }}
        />
        {project.featured && (
          <span className="project-featured-badge">Destacado</span>
        )}
      </button>

      <div className="project-card-body">
        <div className="project-badges-row">
          <span
            className={`badge-dev-type ${
              project.developmentType === "Full Stack"
                ? "full-stack"
                : "frontend"
            }`}
          >
            {project.developmentType}
          </span>
          <span className="badge-status">
            <span
              className={`badge-status-dot ${
                project.status === "En desarrollo" ? "in-dev" : ""
              }`}
              aria-hidden="true"
            />
            {project.status.toUpperCase()}
          </span>
        </div>

        <h3 className="project-card-title">
          <button type="button" onClick={() => onSelect(project)}>
            {project.title}
          </button>
        </h3>

        <div className="project-card-category">
          {project.category}
          {project.subcategory ? ` · ${project.subcategory}` : ""}
        </div>

        <p className="project-card-desc">{project.description}</p>

        <div
          className="project-card-techs"
          aria-label="Tecnologías principales"
        >
          {displayTechnologies.map((tech) => (
            <span key={tech} className="project-tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-actions">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="project-btn-details"
          >
            Ver detalles <Eye size={15} aria-hidden="true" />
          </button>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-btn-details"
                aria-label={`Ver código de ${project.title} en GitHub (abre en nueva pestaña)`}
              >
                <Github size={15} aria-hidden="true" /> GitHub
              </a>
            )}
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn-demo"
              aria-label={`Ver proyecto ${project.title} en vivo (abre en nueva pestaña)`}
            >
              Visitar proyecto <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
