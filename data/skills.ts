import type { IconType } from "react-icons"
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiNodedotjs,
  SiExpress,
  SiReact,
  SiNextdotjs,
  SiMysql,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiAmazonwebservices,
  SiCloudflare,
  SiPostman,
  SiDocker,
  SiFlask,
  SiFastapi,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiSocketdotio,
  SiStripe,
} from "react-icons/si"

export interface Skill {
  name: string
  icon: IconType
  category: "frontend" | "backend" | "database" | "devops" | "tools" | "languages"
}

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", icon: SiReact, category: "frontend" },
  { name: "Next.js", icon: SiNextdotjs, category: "frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "frontend" },

  // Backend
  { name: "Node.js", icon: SiNodedotjs, category: "backend" },
  { name: "Express.js", icon: SiExpress, category: "backend" },
  { name: "Flask", icon: SiFlask, category: "backend" },
  { name: "FastAPI", icon: SiFastapi, category: "backend" },
  { name: "Socket.io", icon: SiSocketdotio, category: "backend" },
  { name: "Stripe", icon: SiStripe, category: "backend" },

  // Database
  { name: "PostgreSQL", icon: SiPostgresql, category: "database" },
  { name: "MySQL", icon: SiMysql, category: "database" },
  { name: "Prisma", icon: SiPrisma, category: "database" },
  { name: "Redis", icon: SiRedis, category: "database" },
  { name: "MongoDB", icon: SiMongodb, category: "database" },

  // DevOps / Cloud
  { name: "Docker", icon: SiDocker, category: "devops" },
  { name: "AWS (S3, SES)", icon: SiAmazonwebservices, category: "devops" },
  { name: "Cloudflare (R2)", icon: SiCloudflare, category: "devops" },

  // Tools
  { name: "Git", icon: SiGit, category: "tools" },
  { name: "Postman", icon: SiPostman, category: "tools" },

  // Languages
  { name: "JavaScript", icon: SiJavascript, category: "languages" },
  { name: "TypeScript", icon: SiTypescript, category: "languages" },
  { name: "Python", icon: SiPython, category: "languages" },
]

export const skillCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "devops", label: "DevOps / Cloud" },
  { id: "tools", label: "Tools" },
  { id: "languages", label: "Languages" },
] as const
