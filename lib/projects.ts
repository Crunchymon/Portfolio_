import projectsData from "@/data/projects.json";
import { Project, ProjectTag } from "@/types/project";

const projects = projectsData as Project[];

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectsByTag(tag: ProjectTag): Project[] {
  return projects.filter((project) => project.tags.includes(tag));
}
