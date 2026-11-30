import { skills } from "@/data/skills";
import { SectionContainer, SectionHeader } from "@/components/ui/primitives";
import { TechnologyIcon } from "@/components/ui/technology-icon";

const cloudSkills = new Set(["Supabase", "Netlify", "Microsoft 365", "OneDrive"]);
const backendSkills = new Set(["Python", "Java", "C#"]);
const databaseSkills = new Set(["SQL", "MySQL", "PostgreSQL"]);
const skillGroups = [
  { name: "Frontend", matches: (name: string, categories: string[]) => categories.includes("Frontend") && !cloudSkills.has(name) },
  { name: "Backend", matches: (name: string) => backendSkills.has(name) },
  { name: "Mobile", matches: () => false },
  { name: "Bases de Datos", matches: (name: string) => databaseSkills.has(name) },
  { name: "Cloud", matches: (name: string) => cloudSkills.has(name) },
  { name: "Herramientas de Desarrollo", matches: () => true },
];
export function Skills() {
  const assigned = new Set<string>();
  const groups = skillGroups.map((group) => ({
    ...group,
    skills: skills.filter((skill) => {
      if (assigned.has(skill.name) || !group.matches(skill.name, skill.categories)) return false;
      assigned.add(skill.name);
      return true;
    }),
  })).filter((group) => group.skills.length > 0);
  return (
    <SectionContainer id="habilidades" className="section-tinted">
      <SectionHeader
        number="02"
        eyebrow="HERRAMIENTAS CON PROPÓSITO"
        title="Mi stack tecnológico"
        description="Las tecnologías con las que transformo ideas en soluciones funcionales."
      />
      <div className="skill-groups animated-grid">
        {groups.map((group) => (
          <div className="skill-group" key={group.name}>
            <h3>{group.name}</h3>
            <div className="skill-badges">
              {group.skills.map((skill) => (
                <span className="skill-badge" key={skill.name}>
                  <TechnologyIcon slug={skill.icon} name={skill.name} color={skill.color} />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
