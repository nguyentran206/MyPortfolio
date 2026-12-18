import { useEffect } from "react";
import avatar from "../assets/avatar3.jpg";
import agileCertificate from "../assets/Agile_TECHBASE.pdf";
import aptisCertificate from "../assets/Aptis_Certificate.pdf";

export default function About() {
  useEffect(() => { document.title = "About | Tran Thi Thao Nguyen"; }, []);
  return (
    <main className="page-shell about-page">
      <header className="page-intro">
        <p className="eyebrow">About</p>
        <h1>Building with curiosity and care.</h1>
        <p>My work centers on applied AI, machine learning, and natural language processing, with an interest in evaluation and useful software interfaces.</p>
      </header>
      <section className="about-profile">
        <img className="about-avatar" src={avatar} alt="Portrait of Tran Thi Thao Nguyen" />
        <div>
          <p className="eyebrow">Tran Thi Thao Nguyen</p>
          <h2>Applied AI · Machine Learning · NLP</h2>
          <p>I work across model fine-tuning, machine-learning experiments, Vietnamese language processing, optimization, and data-driven problem solving. I enjoy understanding how systems behave, making evaluation clear, and connecting model capabilities to practical applications.</p>
          <p>My project work includes neural machine translation, Vietnamese toxic-comment classification, document OCR, last-mile routing heuristics, and PageRank with Spark.</p>
        </div>
      </section>

      <section className="about-details-grid">
        <article className="about-detail-card">
          <p className="eyebrow">Education</p>
          <h2>Ton Duc Thang University</h2>
          <p>Bachelor of Computer Science</p>
          <p>Program period: 2022–2026</p>
        </article>
        <article className="about-detail-card">
          <p className="eyebrow">Technical focus</p>
          <h2>Tools &amp; methods</h2>
          <ul className="detail-list">
            <li><strong>AI &amp; NLP:</strong> PyTorch, Hugging Face Transformers, ViT5, TRL</li>
            <li><strong>Machine learning:</strong> scikit-learn, TF-IDF, model selection</li>
            <li><strong>Computer vision:</strong> CNN feature encoders, Transformer decoders</li>
            <li><strong>Optimization:</strong> Tabu Search, Large Neighborhood Search</li>
            <li><strong>Data &amp; applications:</strong> PySpark, pandas, FastAPI, Next.js</li>
          </ul>
        </article>
      </section>

      <section className="about-certificates">
        <div><p className="eyebrow">Learning</p><h2>Certificates</h2></div>
        <ul>
          <li><a href={agileCertificate} target="_blank" rel="noreferrer">Agile Development &amp; Scrum Framework · TECHBASE · 2024</a></li>
          <li><a href={aptisCertificate} target="_blank" rel="noreferrer">Aptis English Certificate · B2 CEFR · British Council · 2026</a></li>
        </ul>
      </section>
    </main>
  );
}
