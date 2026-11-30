"use client";
import { useEffect, useState } from "react";
import { Menu, X, MessageCircle, Code2 } from "lucide-react";
import { navigation, profile } from "@/data/profile";
import { whatsappUrl } from "@/utils/contact";
import { Container } from "@/components/ui/primitives";
export function Navbar({ activeTab, onTabChange }: { activeTab: string; onTabChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <Container className="nav-inner">
        <a className="brand" href="#inicio" aria-label="Benjamín Omori, inicio">
          <span className="brand-mark">
            B<span>O</span>
            <i />
          </span>
          <span>
            Benjamín Omori
            <span className="brand-subtitle">DESARROLLADOR WEB</span>
          </span>
        </a>
        <button
          className="menu-toggle icon-button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Navegación principal"
          role="tablist"
          className={open ? "open" : ""}
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              id={`tab-${item.id}`}
              href={`#${item.id}`}
              role="tab"
              aria-selected={activeTab === item.id}
              aria-current={activeTab === item.id ? "page" : undefined}
              className={activeTab === item.id ? "active" : ""}
              onClick={() => {
                onTabChange(item.id);
                setOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") setOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className="nav-contact"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Conversemos <MessageCircle size={15} />
        </a>
      </Container>
    </header>
  );
}
export function FloatingContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <a
      className="floating-contact"
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={24} />
      <span>Contactar por WhatsApp</span>
    </a>
  ) : null;
}
export function Footer() {
  return (
    <footer>
      <Container>
        <div className="footer-top">
          <a href="#inicio" className="brand">
            <Code2 />
            <span>
              {profile.name}
              <span className="brand-subtitle">
                Egresado de Ingeniería en Informática
              </span>
            </span>
          </a>
          <nav aria-label="Navegación del pie">
            {navigation
              .filter((x) => !["sobre-mi", "experiencia"].includes(x.id))
              .map((x) => (
                <a href={`#${x.id}`} key={x.id}>
                  {x.label}
                </a>
              ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Benjamín Omori. Todos los derechos
            reservados.
          </span>
          <span>Hecho con intención. Construido con código.</span>
          <a href={`mailto:${profile.email}`}>Email</a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          )}
        </div>
      </Container>
    </footer>
  );
}
