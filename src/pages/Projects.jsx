import { useEffect } from "react";
import ProjectGrid from "../components/ProjectGrid";
import { selectedProjects } from "../data/projects";

export default function Projects() {
  useEffect(() => { document.title = "Selected Projects | Tran Thi Thao Nguyen"; }, []);
  return (
    <main className="page-shell projects-page">
      <header className="page-intro">
        <p className="eyebrow">Selected work · applied systems</p>
        <h1>Projects</h1>
        <p>Five applied projects across language technology, machine learning, computer vision, optimization, and distributed data processing.</p>
      </header>
      <ProjectGrid projects={selectedProjects} />
    </main>
  );
}
