import entries from "./projects.json";

export type ProjectItem = (typeof entries)[number] & {
  heroImg?: string;
  backEndCode?: string;
  details: {headlineTail?: string};
};

const projectsData: ProjectItem[] = entries;
export function getProjectById(id: string) {
  return projectsData.find(project => project.id === id);
}
export function getNextProject(id: string) {
  const index = projectsData.findIndex(project => project.id === id);
  return projectsData[(index + 1) % projectsData.length];
}
export default projectsData;
