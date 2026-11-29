import { motion as Motion } from "framer-motion";

const Experience = () => {
  const stack = [
    "React",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Vite",
    "Python",
    "Scikit-learn",
    "TensorFlow",
    "Streamlit",
  ];

  return (
    <section id="experience" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Page 04 • Experience &amp; Learning</span>
        <h2 className="section-title">The Journey from Code to Intelligence</h2>
        <div className="section-subtitle">
          Learning. Building. Growing.
        </div>
      </Motion.div>
      <div className="experience-layout">
        <div className="timeline-grid">
          <Motion.article
            className="timeline-entry"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="timeline-number">01</span>
            <h3>React Developer Intern</h3>
            <p><strong>EHM Consultancy Pvt. Ltd.</strong></p>
            <p>
              Built and deployed responsive, production-ready UI components using
              React.js, Vite, and Tailwind CSS while following Agile sprint
              methodology on a live corporate website.
            </p>
          </Motion.article>

          <Motion.article
            className="timeline-entry"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <span className="timeline-number">02</span>
            <h3>Expanding the Engineering Toolkit</h3>
            <p>
              Portfolio projects span responsive web applications, API-powered
              interfaces, Python machine learning models, and deep learning
              image classification.
            </p>
            <ul>
              <li>Reusable React components</li>
              <li>REST and TMDB API integration</li>
              <li>Python ML and deep learning projects</li>
            </ul>
          </Motion.article>

          <Motion.article
            className="timeline-entry"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
          >
            <span className="timeline-number">03</span>
            <h3>Building Toward Intelligent Applications</h3>
            <p>
              Continuing to grow across full-stack engineering and AI/ML, with
              a long-term goal of contributing to intelligent applications.
            </p>
            <ul>
              <li>Frontend and application engineering</li>
              <li>Machine learning and computer vision</li>
              <li>Deep learning and practical experimentation</li>
            </ul>
          </Motion.article>
        </div>

        <aside className="stack-sidebar" aria-label="Technology stack">
          <h3>Technology Stack</h3>
          {stack.map((item) => (
            <div className="stack-item" key={item}>{item}</div>
          ))}
        </aside>
      </div>
    </section>
  );
};

export default Experience;
