import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import MetricDisplay from "./MetricDisplay";
import ProjectMedia from "./ProjectMedia";
import ResourceLinks from "./ResourceLinks";

export default function CaseStudyLayout({ project }) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="case-study page-shell">
      <div className="breadcrumb"><Link to="/projects">Projects</Link><span aria-hidden="true"> / </span><span>{project.title}</span></div>
      <header className="case-study-header">
        <p className="eyebrow">{project.category} · Case study</p>
        <h1>{project.title}</h1>
        <p className="case-study-summary">{project.summary}</p>
        <ResourceLinks resources={project.resources} />
      </header>

      <section className="case-overview" aria-labelledby="overview-title">
        <div>
          <p className="eyebrow">Overview</p>
          <h2 id="overview-title">The work at a glance</h2>
          <p>{project.overview}</p>
        </div>
        {project.thumbnail.type === "video" ? (
          <ProjectMedia media={project.thumbnail} className="case-overview-media" />
        ) : (
          <ProjectMedia media={project.thumbnail} className="case-overview-media" />
        )}
      </section>

      {project.metrics?.length > 0 && (
        <section className="case-metrics" aria-labelledby="metrics-title">
          <div className="section-heading-inline">
            <div><p className="eyebrow">Evidence</p><h2 id="metrics-title">Key metrics</h2></div>
          </div>
          <MetricDisplay metrics={project.metrics} />
        </section>
      )}

      {project.contribution && (
        <section className="contribution-panel" aria-labelledby="contribution-title">
          <p className="eyebrow">Personal contribution</p>
          <h2 id="contribution-title">My contributions</h2>
          <p>{project.contribution}</p>
        </section>
      )}

      <div className="case-study-sections">
        {project.sections.map((section) => (
          <section className="case-section" id={section.id} key={section.id}>
            <div className="case-section-copy">
              <p className="eyebrow">{String(project.sections.indexOf(section) + 1).padStart(2, "0")}</p>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </div>
            {section.media && (
              <figure className="case-figure">
                <ProjectMedia media={section.media} />
                <figcaption>{section.media.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      {project.mediaGallery?.length > 0 && (
        <section className="media-gallery" aria-labelledby="media-gallery-title">
          <p className="eyebrow">Project visuals</p>
          <h2 id="media-gallery-title">Route explorations</h2>
          <div className="media-gallery-grid">
            {project.mediaGallery.map((media) => (
              <figure className="case-figure" key={media.src}>
                <ProjectMedia media={media} />
                <figcaption>{media.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="project-pagination" aria-label="Project case study navigation">
        <Link to={`/projects/${previous.slug}`}><span>Previous project</span><strong>{previous.title}</strong></Link>
        <Link to={`/projects/${next.slug}`} className="pagination-next"><span>Next project</span><strong>{next.title}</strong></Link>
      </nav>
    </main>
  );
}
