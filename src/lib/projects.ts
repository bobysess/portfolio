import { getCollection } from "astro:content";

export const PROJECTS_PER_PAGE = 10;

export async function getSortedProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.title.localeCompare(b.data.title));
}
