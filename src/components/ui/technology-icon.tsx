import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPrimereact,
  siPython,
  siMysql,
  siPostgresql,
  siSupabase,
  siGit,
  siGithub,
  siDocker,
  siNetlify,
} from "simple-icons";
import { Code2, Database, Braces, Workflow, Terminal } from "lucide-react";
const icons = [
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siPrimereact,
  siPython,
  siMysql,
  siPostgresql,
  siSupabase,
  siGit,
  siGithub,
  siDocker,
  siNetlify,
];
export function TechnologyIcon({
  slug,
  name,
  color,
}: {
  slug?: string;
  name: string;
  color?: string;
}) {
  const icon = icons.find((i) => i.slug === slug);
  if (icon)
    return (
      <svg
        className="tech-icon"
        role="img"
        aria-label={name}
        viewBox="0 0 24 24"
        fill={color || "currentColor"}
      >
        <path d={icon.path} />
      </svg>
    );
  const Icon =
    name === "SQL"
      ? Database
      : name === "C#"
        ? Braces
        : name.includes("Scrum") || name === "PMBOK"
          ? Workflow
          : name.includes("Studio") || name === "VS Code"
            ? Terminal
            : Code2;
  return <Icon className="tech-icon" aria-label={name} />;
}
