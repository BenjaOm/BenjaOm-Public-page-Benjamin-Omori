'use client';
import {useState} from 'react';
import {skills,skillCategories} from '@/data/skills';
import type {Skill} from '@/types';
import {Card,SectionContainer,SectionHeader} from '@/components/ui/primitives';
import {TechnologyIcon} from '@/components/ui/technology-icon';
export function SkillCard({skill}:{skill:Skill}){return <Card className="skill-card"><TechnologyIcon slug={skill.icon} name={skill.name} color={skill.color}/><h3>{skill.name}</h3><span>{skill.categories.join(' · ')}</span></Card>}
export function Skills(){const[category,setCategory]=useState('Todos');const filtered=skills.filter(s=>category==='Todos'||s.categories.some(c=>c===category));return <SectionContainer id="habilidades" className="section-tinted"><SectionHeader number="02" eyebrow="HERRAMIENTAS CON PROPÓSITO" title="Mi stack tecnológico" description="Las tecnologías con las que transformo ideas en soluciones funcionales."/><div className="filters" aria-label="Filtrar habilidades">{skillCategories.map(c=><button type="button" aria-pressed={c===category} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><div className="skill-grid animated-grid" key={category}>{filtered.map(s=><SkillCard key={s.name} skill={s}/>)}</div>{filtered.length===0&&<p className="empty-state" role="status">Próximamente incorporaré herramientas específicas de ciberseguridad.</p>}<p className="results-count" aria-live="polite">{filtered.length} tecnologías · Aprendizaje continuo</p></SectionContainer>}
