import { Link } from "react-router-dom";
import ProjectMedia from "./ProjectMedia";

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <div className="project-card-media">
        <ProjectMedia media={project.thumbnail} />
      </div>
      <div className="project-card-content">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-objective">{project.card.objective}</p>
        <p className="project-approach">{project.card.approach}</p>
        <ul className="highlight-list" aria-label="Project highlights">
          {project.card.highlights.slice(0, 3).map((highlight) => (
            <li key={`${highlight.value}-${highlight.label}`}>
              <strong>{highlight.value}</strong>
              <span>{highlight.label}</span>
              {highlight.caveat && <small>{highlight.caveat}</small>}
            </li>
          ))}
        </ul>
        <ul className="technology-tags" aria-label="Core technologies">
          {project.technologies.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-card-actions">
          <Link className="text-link" to={`/projects/${project.slug}`}>View Case Study <span aria-hidden="true">↗</span></Link>
          {project.resources?.[0] && (
            <a className="quiet-link" href={project.resources[0].href} target="_blank" rel="noreferrer">
              {project.resources[0].kind}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
