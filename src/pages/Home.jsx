import { useEffect } from "react";
import Hero from "../components/Hero";
import ProjectGrid from "../components/ProjectGrid";
import { featuredProjects } from "../data/projects";
import { Link } from "react-router-dom";

const capabilities = [
  { title: "Applied AI & NLP", detail: "Neural machine translation, preference optimization, Vietnamese text processing" },
  { title: "Machine Learning", detail: "Model comparison, TF-IDF features, validation and cross-validation" },
  { title: "Computer Vision", detail: "CNN encoders, visual features, Transformer sequence decoding" },
  { title: "Optimization", detail: "Tabu Search, Large Neighborhood Search, capacity-constrained routing" },
  { title: "Data Processing", detail: "PySpark DataFrames, web graph construction, iterative aggregation" },
  { title: "Application Integration", detail: "FastAPI inference endpoints and Next.js application workflows" },
];

export default function Home() {
  useEffect(() => { document.title = "Tran Thi Thao Nguyen | Applied AI & Machine Learning"; }, []);

  return (
    <main>
      <Hero />

      <section className="content-section featured-section" aria-labelledby="featured-title">
        <div className="page-shell">
          <div className="section-heading">
            <div><p className="eyebrow">Selected work</p><h2 id="featured-title">Featured Projects</h2></div>
            <Link className="text-link" to="/projects">View all five projects <span aria-hidden="true">↗</span></Link>
          </div>
          <ProjectGrid projects={featuredProjects} featured />
        </div>
      </section>

      <section className="content-section capabilities-section" aria-labelledby="capabilities-title">
        <div className="page-shell">
          <div className="section-heading"><div><p className="eyebrow">Technical capabilities</p><h2 id="capabilities-title">From experiments to usable systems</h2></div></div>
          <div className="capability-grid">
            {capabilities.map((item, index) => (
              <article className="capability-item" key={item.title}>
                <span className="capability-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section experience-section" aria-labelledby="experience-title">
        <div className="page-shell experience-layout">
          <div><p className="eyebrow">Background</p><h2 id="experience-title">Experience &amp; Education</h2></div>
          <article className="education-card">
            <p className="eyebrow">Education</p>
            <h3>Ton Duc Thang University</h3>
            <p>Bachelor of Computer Science · 2022–2026</p>
          </article>
          <article className="education-card">
            <p className="eyebrow">Hands-on experience</p>
            <h3>Applied project work</h3>
            <p>Model fine-tuning, machine-learning experiments, optimization, computer vision, distributed data processing, and API integration.</p>
            <Link className="text-link" to="/about">More about my background <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-title">
        <div className="page-shell home-contact-inner">
          <div><p className="eyebrow">Get in touch</p><h2 id="home-contact-title">Let’s talk about applied AI.</h2></div>
          <Link className="button button-primary" to="/contact">Contact Me <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
