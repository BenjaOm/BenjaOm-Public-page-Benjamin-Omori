import {
  ArrowDown,
  Code2,
  Mail,
  Github,
  Linkedin,
  MessageCircle,
  Terminal,
  Check,
  Layers,
} from "lucide-react";
import { Container, Button } from "@/components/ui/primitives";
import { TechnologyIcon } from "@/components/ui/technology-icon";
import { profile } from "@/data/profile";
import { whatsappUrl } from "@/utils/contact";
export function Hero() {
  return (
    <section id="inicio" className="hero">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="short-line" /> EGRESADO DE INGENIERÍA EN
              INFORMÁTICA
            </div>
            <h1>
              Hola, soy
              <br />
              <span className="name">
                Benjamín Omori<span className="dot">.</span>
              </span>
            </h1>
            <h2>
              Desarrollo soluciones
              <br />
              <span>digitales modernas.</span>
            </h2>
            <p>
              Egresado de Ingeniería en Informática enfocado en{" "}
              <strong>desarrollo web</strong>, aplicaciones, bases de datos,
              ciberseguridad, soporte TI y soluciones tecnológicas.
            </p>
            <div className="hero-actions">
              <Button href="#proyectos">
                <Code2 size={18} />
                Ver proyectos
              </Button>
              <Button
                href={whatsappUrl()}
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} />
                Contactar por WhatsApp
              </Button>
            </div>
            <div className="hero-social">
              <span>Conectemos</span>
              <span className="social-line" />
              {profile.github ? (
                <a
                  href={profile.github}
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={19} />
                </a>
              ) : (
                <span
                  title="Perfil de GitHub pendiente de incorporar"
                  className="social-pending"
                >
                  <Github size={19} />
                </span>
              )}
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={19} />
                </a>
              ) : (
                <span
                  title="Perfil de LinkedIn pendiente de incorporar"
                  className="social-pending"
                >
                  <Linkedin size={19} />
                </span>
              )}
              <a href={`mailto:${profile.email}`} aria-label="Enviar email">
                <Mail size={19} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="floating-tag tag-top">
              <span className="icon-tile">
                <Code2 size={20} />
              </span>
              <div>
                Ideas que se convierten<span>en soluciones digitales</span>
              </div>
            </div>
            <div className="code-window">
              <div className="window-bar">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>developer.ts</span>
                <Code2 size={15} />
              </div>
              <div className="code-content">
                <div>
                  <em>01</em>
                  <span className="code-comment">
                    {"// Más que código, soluciones."}
                  </span>
                </div>
                <div>
                  <em>02</em>
                  <span>
                    <b>const</b> developer = {"{"}
                  </span>
                </div>
                <div>
                  <em>03</em>
                  <span>
                    {" "}
                    name: <q>Benjamín Omori</q>,
                  </span>
                </div>
                <div>
                  <em>04</em>
                  <span>
                    {" "}
                    role: <q>Desarrollador web</q>,
                  </span>
                </div>
                <div>
                  <em>05</em>
                  <span> stack: [</span>
                </div>
                <div>
                  <em>06</em>
                  <span>
                    {" "}
                    <q>React</q>, <q>Next.js</q>, <q>TypeScript</q>
                  </span>
                </div>
                <div>
                  <em>07</em>
                  <span> ],</span>
                </div>
                <div>
                  <em>08</em>
                  <span>
                    {" "}
                    focus: <q>Crear valor con tecnología</q>,
                  </span>
                </div>
                <div>
                  <em>09</em>
                  <span>
                    {" "}
                    available: <b className="code-boolean">true</b>
                  </span>
                </div>
                <div>
                  <em>10</em>
                  <span>{"}"};</span>
                </div>
                <div>
                  <em>11</em>
                  <span> </span>
                </div>
                <div>
                  <em>12</em>
                  <span>
                    <b>export default</b> developer;
                  </span>
                </div>
              </div>
              <div className="terminal-status">
                <Terminal size={14} />
                <span>Listo para construir algo increíble</span>
                <span className="terminal-check">
                  <Check size={14} /> ready
                </span>
              </div>
            </div>
            <div className="floating-tag tag-bottom">
              <span className="icon-tile">
                <Layers size={20} />
              </span>
              <div>
                Diseñado para crecer<span>De la idea a la implementación</span>
              </div>
            </div>
            <div className="visual-techs">
              <TechnologyIcon slug="react" name="React" color="#61DAFB" />
              <TechnologyIcon slug="nextdotjs" name="Next.js" />
              <TechnologyIcon
                slug="typescript"
                name="TypeScript"
                color="#3178C6"
              />
              <TechnologyIcon
                slug="tailwindcss"
                name="Tailwind CSS"
                color="#38BDF8"
              />
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <span className="availability">
            <i />
            Disponible para proyectos
          </span>
          <a href="#sobre-mi">
            Conoce más sobre mí <ArrowDown size={15} />
          </a>
          <span className="hero-coordinate">IDEAS → CÓDIGO → SOLUCIONES</span>
        </div>
      </Container>
    </section>
  );
}
