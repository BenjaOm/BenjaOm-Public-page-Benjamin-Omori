import {
  Globe,
  Code2,
  BriefcaseBusiness,
  Store,
  Database,
  MonitorCog,
  Blocks,
  Check,
  MessageCircle,
  Mail,
  Plus,
} from "lucide-react";
import { services } from "@/data/services";
import { profile } from "@/data/profile";
import type { Service } from "@/types";
import { whatsappUrl } from "@/utils/contact";
import {
  Card,
  SectionContainer,
  SectionHeader,
  Button,
} from "@/components/ui/primitives";
const icons = {
  web: Globe,
  code: Code2,
  portfolio: BriefcaseBusiness,
  business: Store,
  database: Database,
  support: MonitorCog,
  custom: Blocks,
};
export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.icon];
  return (
    <Card className="service-card">
      <span className="service-icon">
        <Icon size={24} />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <ul>
        {service.features.map((f) => (
          <li key={f}>
            <Check size={15} />
            {f}
          </li>
        ))}
      </ul>
      <a
        className="service-link"
        href={whatsappUrl(service.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Consultar servicio <MessageCircle size={16} />
      </a>
    </Card>
  );
}
export function Services() {
  return (
    <SectionContainer id="servicios">
      <SectionHeader
        number="05"
        eyebrow="CONSTRUYAMOS ALGO JUNTOS"
        title="Soluciones para tu próximo paso"
        description="Tecnología a tu medida, desde una primera web hasta una solución para tu negocio."
      />
      <div className="service-grid">
        {services.map((s) => (
          <ServiceCard service={s} key={s.title} />
        ))}
        <Card className="service-card custom-service">
          <span className="service-icon">
            <Plus size={24} />
          </span>
          <h3>¿Necesitas algo diferente?</h3>
          <p>Cuéntame tu idea y podemos evaluar una solución personalizada.</p>
          <Button
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conversemos
          </Button>
        </Card>
      </div>
    </SectionContainer>
  );
}
export function Contact() {
  return (
    <SectionContainer id="contacto" className="contact-section">
      <div className="contact-heading">
        <SectionHeader
          number="06"
          eyebrow="EL SIGUIENTE PASO EMPIEZA AQUÍ"
          title="¿Tienes un proyecto en mente?"
          description="Si necesitas una página web, aplicación, solución tecnológica o quieres conversar sobre una idea, puedes contactarme directamente."
        />
      </div>
      <div className="contact-grid">
        <a
          className="card contact-card"
          href={whatsappUrl(
            "Hola Benjamín, vi tu portafolio y me gustaría conversar contigo.",
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="service-icon">
            <MessageCircle size={26} />
          </span>
          <div>
            <span>CONVERSEMOS POR</span>
            <h3>WhatsApp</h3>
            <p>{profile.phone}</p>
          </div>
          <Plus size={20} />
        </a>
        <a className="card contact-card" href={`mailto:${profile.email}`}>
          <span className="service-icon">
            <Mail size={26} />
          </span>
          <div>
            <span>ESCRÍBEME A</span>
            <h3>Email</h3>
            <p>{profile.email}</p>
          </div>
          <Plus size={20} />
        </a>
      </div>
      <div className="contact-cta">
        <div>
          <span className="availability">
            <i />
            Disponible para proyectos
          </span>
          <h3>Hablemos sobre tu proyecto.</h3>
        </div>
        <Button href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} />
          Contactar ahora
        </Button>
      </div>
    </SectionContainer>
  );
}
