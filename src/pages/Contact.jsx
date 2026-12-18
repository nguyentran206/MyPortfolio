import { useEffect } from "react";

export default function Contact() {
  useEffect(() => { document.title = "Contact | Tran Thi Thao Nguyen"; }, []);
  return (
    <main className="page-shell contact-page">
      <p className="eyebrow">Contact</p>
      <h1>Let’s connect.</h1>
      <p className="contact-lede">For conversations about applied AI, machine learning projects, or collaboration, reach me through email or my professional profiles.</p>
      <div className="contact-links">
        <a href="mailto:tnguyentran.work@gmail.com"><span>Email</span><strong>tnguyentran.work@gmail.com</strong><span aria-hidden="true">↗</span></a>
        <a href="https://github.com/nguyentran206" target="_blank" rel="noreferrer"><span>GitHub</span><strong>github.com/nguyentran206</strong><span aria-hidden="true">↗</span></a>
        <a href="https://huggingface.co/nguyentran206" target="_blank" rel="noreferrer"><span>Hugging Face</span><strong>huggingface.co/nguyentran206</strong><span aria-hidden="true">↗</span></a>
        <a href="https://www.kaggle.com/nguyentran20604" target="_blank" rel="noreferrer"><span>Kaggle</span><strong>kaggle.com/nguyentran20604</strong><span aria-hidden="true">↗</span></a>
      </div>
    </main>
  );
}
