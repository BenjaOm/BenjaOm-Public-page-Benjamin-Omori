"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import { X, ExternalLink, Github, Check, Circle } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousActiveElement = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button initially for accessibility
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      // Simple focus trap
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements =
          modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          );
        if (!focusableElements.length) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousActiveElement?.focus();
    };
  }, [onClose]);

  // Extract hostname for browser mockup bar
  let displayHostname = project.title;
  try {
    displayHostname = new URL(project.demoUrl).hostname;
  } catch {
    displayHostname = project.title;
  }

  const FeatureIcon = project.status === "En desarrollo" ? Circle : Check;
  const paragraphs = project.longDescription.split("\n\n").filter(Boolean);

  return (
    <div
      className="project-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        className="project-modal-dialog"
        style={
          {
            "--project-accent": project.accentColor ?? "#3B82F6",
          } as CSSProperties
        }
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          className="project-modal-close"
          aria-label="Cerrar modal"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="project-modal-layout">
          {/* Columna Izquierda: Screenshot grande */}
          <div className="project-modal-left">
            <div className="project-modal-image-card">
              <div className="project-browser-header">
                <div className="browser-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="browser-url">{displayHostname}</div>
              </div>
              <Image
                src={project.image}
                alt={`Vista previa de ${project.title}`}
                width={1280}
                height={720}
                style={{ objectPosition: project.imagePosition ?? "center" }}
                priority
              />
            </div>
          </div>

          {/* Columna Derecha: Contenido */}
          <div className="project-modal-right">
            {/* Badges */}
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

            {/* Título y Clasificación */}
            <div>
              <h2 id="modal-project-title" className="project-modal-title">
                {project.title}
              </h2>
              <div className="project-modal-classification">
                {project.category}
                {project.subcategory ? ` · ${project.subcategory}` : ""}
              </div>
            </div>

            {/* Descripción completa */}
            <div className="project-modal-description">
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Tecnologías */}
            {project.technologies.length > 0 && (
              <div>
                <h3 className="project-modal-section-title">Tecnologías</h3>
                <div className="project-modal-techs">
                  {[
                    ...new Set(
                      project.primaryTechnologies ?? project.technologies,
                    ),
                  ].map((tech) => (
                    <span key={tech} className="project-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stack técnico / Arquitectura (si aplica, e.g. RedTattoo) */}
            {project.developmentType === "Full Stack" &&
              project.architecture && (
                <div>
                  <h3 className="project-modal-section-title">Stack técnico</h3>
                  <dl className="project-architecture-grid">
                    {project.architecture.frontend && (
                      <div className="project-arch-item">
                        <dt>Frontend</dt>
                        <dd>{project.architecture.frontend}</dd>
                      </div>
                    )}
                    {project.architecture.backend && (
                      <div className="project-arch-item">
                        <dt>Backend</dt>
                        <dd>{project.architecture.backend}</dd>
                      </div>
                    )}
                    {project.architecture.database && (
                      <div className="project-arch-item">
                        <dt>Base de datos</dt>
                        <dd>{project.architecture.database}</dd>
                      </div>
                    )}
                    {project.architecture.auth && (
                      <div className="project-arch-item">
                        <dt>Autenticación</dt>
                        <dd>{project.architecture.auth}</dd>
                      </div>
                    )}
                    {project.architecture.security && (
                      <div className="project-arch-item">
                        <dt>Seguridad</dt>
                        <dd>{project.architecture.security}</dd>
                      </div>
                    )}
                    {project.architecture.deployment && (
                      <div className="project-arch-item">
                        <dt>Deployment</dt>
                        <dd>{project.architecture.deployment}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

            {/* Características */}
            {project.features && project.features.length > 0 && (
              <div>
                <h3 className="project-modal-section-title">Características</h3>
                {project.featuresNote && (
                  <p className="project-features-note">
                    {project.featuresNote}
                  </p>
                )}
                <ul className="project-features-list">
                  {project.features.map((feature) => (
                    <li key={feature}>
                      <FeatureIcon
                        size={14}
                        className="project-feature-check"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Botones de acción */}
            <div className="project-modal-actions">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-modal-btn-primary"
                aria-label={`Visitar proyecto ${project.title} (abre en nueva pestaña)`}
              >
                {project.developmentType === "Full Stack"
                  ? "Visitar aplicación"
                  : "Visitar proyecto"}{" "}
                <ExternalLink size={16} aria-hidden="true" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-modal-btn-secondary"
                  aria-label={`Ver código de ${project.title} en GitHub (abre en nueva pestaña)`}
                >
                  <Github size={16} aria-hidden="true" /> Ver código
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
