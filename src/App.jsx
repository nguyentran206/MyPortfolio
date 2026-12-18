import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./styles/global.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, left: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <Link className="footer-name" to="/">Tran Thi Thao Nguyen<span>.</span></Link>
        <p>Applied AI · Machine Learning · NLP</p>
        <a href="mailto:tnguyentran.work@gmail.com">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page-shell not-found"><p className="eyebrow">404</p><h1>Page not found.</h1><Link className="button button-primary" to="/">Return home</Link></main>} />
      </Routes>
      <SiteFooter />
    </BrowserRouter>
  );
}

export default App;
