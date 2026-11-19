import type { Project } from "@/data/projects";
import ProjectPixelArt from "./ProjectPixelArt";

export default function ProjectVisual({ project }: { project: Project }) {
  return <ProjectPixelArt id={project.id} />;
}
