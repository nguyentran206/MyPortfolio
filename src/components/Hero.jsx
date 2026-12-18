import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="hero-section page-shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker">Applied AI · Machine Learning · NLP</p>
        <h1 id="hero-title">Tran Thi Thao Nguyen</h1>
        <p className="hero-summary">
          Computer Science background with hands-on experience in model fine-tuning, machine learning experimentation, and data-driven problem solving. Interested in building reliable AI systems for real-world applications.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/projects">Explore My Work <span aria-hidden="true">↗</span></Link>
          <Link className="button button-secondary" to="/contact">Contact Me</Link>
        </div>
        <div className="hero-socials" aria-label="Professional profiles">
          <a href="https://github.com/nguyentran206" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://huggingface.co/nguyentran206" target="_blank" rel="noreferrer">Hugging Face <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="hero-aside" aria-label="Portfolio focus">
        <div className="hero-orbit"><span>AI</span><i>ML</i><b>NLP</b></div>
        <p>Building, evaluating, and connecting machine-learning systems.</p>
      </div>
    </section>
  );
}
