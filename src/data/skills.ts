import type { Skill, SkillCategory } from '@/types';
export const skillCategories: ('Todos' | SkillCategory)[] = ['Todos','Frontend','Lenguajes','Bases de datos','Herramientas','Ciberseguridad','Gestión'];
export const skills: Skill[] = [
 {name:'HTML',categories:['Frontend'],icon:'html5',color:'#E34F26'}, {name:'CSS',categories:['Frontend'],icon:'css',color:'#38BDF8'},
 {name:'JavaScript',categories:['Frontend','Lenguajes'],icon:'javascript',color:'#F7DF1E'}, {name:'TypeScript',categories:['Frontend','Lenguajes'],icon:'typescript',color:'#3178C6'},
 {name:'React',categories:['Frontend'],icon:'react',color:'#61DAFB'}, {name:'Next.js',categories:['Frontend'],icon:'nextdotjs'}, {name:'Tailwind CSS',categories:['Frontend'],icon:'tailwindcss',color:'#38BDF8'}, {name:'PrimeReact',categories:['Frontend'],icon:'primereact',color:'#60A5FA'},
 {name:'Python',categories:['Lenguajes'],icon:'python',color:'#F0CB5C'}, {name:'Java',categories:['Lenguajes']}, {name:'C#',categories:['Lenguajes']},
 {name:'SQL',categories:['Bases de datos']}, {name:'MySQL',categories:['Bases de datos'],icon:'mysql',color:'#52A8C8'}, {name:'PostgreSQL',categories:['Bases de datos'],icon:'postgresql',color:'#699ECA'}, {name:'Supabase',categories:['Bases de datos'],icon:'supabase',color:'#3ECF8E'},
 {name:'Git',categories:['Herramientas'],icon:'git',color:'#F05032'}, {name:'GitHub',categories:['Herramientas'],icon:'github'}, {name:'Docker',categories:['Herramientas'],icon:'docker',color:'#2496ED'}, {name:'VS Code',categories:['Herramientas']}, {name:'Visual Studio',categories:['Herramientas']}, {name:'Netlify',categories:['Herramientas'],icon:'netlify',color:'#32D6CE'}, {name:'Microsoft 365',categories:['Herramientas']}, {name:'Excel',categories:['Herramientas']}, {name:'Microsoft Project',categories:['Herramientas']},
 {name:'Materialize CSS',categories:['Frontend']}, {name:'NetBeans',categories:['Herramientas']}, {name:'Word',categories:['Herramientas']}, {name:'PowerPoint',categories:['Herramientas']}, {name:'OneDrive',categories:['Herramientas']},
 {name:'Fundamentos de ciberseguridad',categories:['Ciberseguridad']}, {name:'Red Team',categories:['Ciberseguridad']}, {name:'Análisis de redes',categories:['Ciberseguridad']}, {name:'Análisis básico de vulnerabilidades',categories:['Ciberseguridad']},
 {name:'Scrum',categories:['Gestión']}, {name:'PMBOK',categories:['Gestión']}, {name:'Metodologías Ágiles',categories:['Gestión']},
];
