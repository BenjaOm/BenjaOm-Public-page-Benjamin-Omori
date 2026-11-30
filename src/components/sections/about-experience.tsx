import {
  Code2,
  Database,
  ShieldCheck,
  Network,
  GraduationCap,
  Cloud,
  Workflow,
  ExternalLink,
  Layers,
} from "lucide-react";
import { professionalAreas, biography } from "@/data/profile";
import { experience } from "@/data/experience";
import { certifications } from "@/data/certifications";
import type { Experience, Certification } from "@/types";
import {
  Card,
  SectionContainer,
  SectionHeader,
  TechnologyBadge,
} from "@/components/ui/primitives";
import "./experience.css";
const areaIcons = [Code2, Layers, Database, ShieldCheck, Network, Workflow];
export function About() {
  return (
    <SectionContainer id="sobre-mi">
      <div className="about-grid">
        <div>
          <SectionHeader
            number="01"
            eyebrow="UN POCO SOBRE MÍ"
            title="Tecnología con un propósito."
          />
          <p className="about-lead">{biography.lead}</p>
          {biography.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            {biography.location}
            <br />
            {biography.languages}
          </p>
          <div className="badges">
            {biography.strengths.map((name) => (
              <TechnologyBadge key={name} name={name} />
            ))}
          </div>
          <a href="#contacto" className="text-link">
            Hablemos de tu próxima idea <MessageIcon />
          </a>
        </div>
        <div className="areas-grid">
          {professionalAreas.map((area, i) => {
            const Icon = areaIcons[i];
            return (
              <Card key={area} className="area-card">
                <Icon size={23} />
                <h3>{area}</h3>
                <span>Soluciones con enfoque práctico</span>
              </Card>
            );
          })}
        </div>
      </div>
    </SectionContainer>
  );
}
function MessageIcon() {
  return <Code2 size={16} />;
}
export function ExperienceItem({ item }: { item: Experience }) {
  return (
    <article className="experience-item">
      <span className="timeline-dot" />
      <span className="eyebrow">{item.period}</span>
      <h3>{item.role}</h3>
      <h4>{item.company}</h4>
      <p>{item.description}</p>
      <div className="badges">
        {item.technologies.map((t) => (
          <TechnologyBadge name={t} key={t} />
        ))}
      </div>
    </article>
  );
}
export function ExperienceTimeline() {
  return (
    <div className="timeline">
      {experience.length ? (
        experience.map((item, i) => (
          <ExperienceItem item={item} key={`${item.company}-${i}`} />
        ))
      ) : (
        <article className="experience-item">
          <span className="timeline-dot" />
          <span className="eyebrow">TRAYECTORIA PROFESIONAL</span>
          <h3>Experiencia por incorporar</h3>
          <p>
            Próximamente, el detalle de mi experiencia, responsabilidades y
            tecnologías utilizadas.
          </p>
        </article>
      )}
    </div>
  );
}
export function CertificationCard({ item }: { item: Certification }) {
  const Icon = {
    graduation: GraduationCap,
    code: Code2,
    cloud: Cloud,
    scrum: Workflow,
  }[item.icon];
  return (
    <Card className="certification-card">
      <Icon size={23} />
      <div>
        <h3>{item.title}</h3>
        {item.issuer && (
          <span>
            {item.issuer} {item.date && `· ${item.date}`}
          </span>
        )}
        <p>{item.description}</p>
        {item.pending && <span className="pending-label">Por incorporar</span>}
        {item.credentialUrl && (
          <a
            className="text-link"
            href={item.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver credencial <ExternalLink size={14} />
          </a>
        )}
      </div>
    </Card>
  );
}
export function ExperienceSection() {
  return (
    <SectionContainer id="experiencia">
      <SectionHeader
        number="03"
        eyebrow="TRAYECTORIA Y APRENDIZAJE"
        title="Experiencia que sigue creciendo"
      />
      <div className="experience-layout">
        <div>
          <h3 className="subheading">Experiencia profesional</h3>
          <ExperienceTimeline />
        </div>
        <div>
          <h3 className="subheading">Certificaciones y formación</h3>
          <div className="certifications">
            {certifications.map((item) => (
              <CertificationCard item={item} key={item.title} />
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
