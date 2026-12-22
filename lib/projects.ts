import rawProjects from "@/data/projects.json";

export type ProjectCategory = "all" | "personal" | "fininfocom";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectScreenshot {
  /** Path under /public, e.g. "/projects/aivista/timeline.webp". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  kind: string;
  title: string;
  description: string;
  tags: string[];
  color: string;
  links: ProjectLink[];
  wide?: boolean;
  category?: "personal" | "fininfocom" | string;
  company?: string;
  /** Optional case-study fields, shown when present. */
  platform?: string;
  problem?: string;
  highlights?: string[];
  stack?: string[];
  role?: string;
  screenshots?: ProjectScreenshot[];
}

export const projects: Project[] = rawProjects as Project[];

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  if (category === "all") return [...projects];
  return projects.filter((p) => p.category === category);
}

/** "Aivista — Smart Photo Gallery" → { name: "Aivista", tagline: "Smart Photo Gallery" } */
export function splitTitle(title: string): { name: string; tagline?: string } {
  const [name, ...rest] = title.split(" — ");
  return { name, tagline: rest.length ? rest.join(" — ") : undefined };
}
