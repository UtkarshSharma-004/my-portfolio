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
        <h2 className="section-title">The Journey So Far</h2>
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
            <h3>Building Real-World Projects</h3>
            <p>
              Developed full-stack and frontend applications, machine learning
              systems, responsive interfaces, and data-powered experiences.
            </p>
            <ul>
              <li>Reusable React components</li>
              <li>Responsive layouts and APIs</li>
              <li>Machine learning applications</li>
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
            <h3>Learning &amp; Growth</h3>
            <p>
              Continuously improving through web development, machine learning,
              responsive design, and modern tools.
            </p>
            <ul>
              <li>React and JavaScript</li>
              <li>Python and scikit-learn</li>
              <li>Clean code and collaboration</li>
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
