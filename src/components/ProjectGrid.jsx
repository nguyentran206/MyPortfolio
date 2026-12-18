import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, featured = false }) {
  return (
    <div className={`project-grid${featured ? " project-grid-featured" : ""}`}>
      {projects.map((project) => <ProjectCard key={project.id} project={project} featured={featured} />)}
    </div>
  );
}
