"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import type { Project } from "@/types/project";
import { SectionContainer, SectionHeader } from "@/components/ui/primitives";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import "./projects.css";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <SectionContainer
      id="proyectos"
      className="projects-section section-tinted"
    >
      <SectionHeader
        number="04"
        eyebrow="DEL CÓDIGO A LA REALIDAD"
        title="Proyectos seleccionados"
        description="Una selección de proyectos que reflejan mi experiencia en desarrollo Frontend, Full Stack y soluciones web para distintos tipos de usuarios y negocios."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </SectionContainer>
  );
}

// Export alias for backward compatibility
export { ProjectsSection as Projects };
