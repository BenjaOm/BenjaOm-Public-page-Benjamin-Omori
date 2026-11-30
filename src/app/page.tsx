"use client";
import {useEffect,useState} from 'react';
import {Navbar,Footer,FloatingContact} from '@/components/layout/navigation';
import {Reveal} from '@/components/layout/reveal';
import {Hero} from '@/components/sections/hero';
import {About,ExperienceSection} from '@/components/sections/about-experience';
import {Skills} from '@/components/sections/skills';
import {ProjectsSection} from '@/components/sections/ProjectsSection';
import {Services,Contact} from '@/components/sections/services-contact';
import {navigation} from '@/data/profile';

const sections={inicio:<Hero/>,"sobre-mi":<About/>,experiencia:<ExperienceSection/>,proyectos:<ProjectsSection/>,habilidades:<Skills/>,servicios:<Services/>,contacto:<Contact/>};

export default function Home(){
  const [activeTab,setActiveTab]=useState("inicio");
  useEffect(()=>{
    const syncHash=()=>{
      const id=window.location.hash.slice(1);
      if(navigation.some((item)=>item.id===id)) setActiveTab(id);
    };
    syncHash();
    window.addEventListener("hashchange",syncHash);
    return()=>window.removeEventListener("hashchange",syncHash);
  },[]);
  return <><a href="#main" className="skip-link">Saltar al contenido</a><Navbar activeTab={activeTab} onTabChange={setActiveTab}/><main id="main">{navigation.map((item)=><div className="tab-panel" role="tabpanel" aria-labelledby={`tab-${item.id}`} hidden={activeTab!==item.id} key={item.id}>{sections[item.id as keyof typeof sections]}</div>)}</main><Footer/><FloatingContact/><Reveal/></>;
}
