import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CaseStudyLayout from "../components/CaseStudyLayout";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    document.title = project ? `${project.title} | Tran Thi Thao Nguyen` : "Project not found | Tran Thi Thao Nguyen";
  }, [project]);

  if (!project) {
    return <main className="page-shell not-found"><p className="eyebrow">404 · Project not found</p><h1>This project isn’t here.</h1><Link className="button button-primary" to="/projects">Back to Projects</Link></main>;
  }

  return <CaseStudyLayout project={project} />;
}
