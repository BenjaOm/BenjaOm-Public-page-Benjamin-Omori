import {Navbar,Footer,FloatingContact} from '@/components/layout/navigation';
import {Reveal} from '@/components/layout/reveal';
import {Hero} from '@/components/sections/hero';
import {About,ExperienceSection} from '@/components/sections/about-experience';
import {Skills} from '@/components/sections/skills';
import {ProjectsSection} from '@/components/sections/ProjectsSection';
import {Services,Contact} from '@/components/sections/services-contact';
export default function Home(){return <><a href="#main" className="skip-link">Saltar al contenido</a><Navbar/><main id="main"><Hero/><About/><Skills/><ExperienceSection/><ProjectsSection/><Services/><Contact/></main><Footer/><FloatingContact/><Reveal/></>}
