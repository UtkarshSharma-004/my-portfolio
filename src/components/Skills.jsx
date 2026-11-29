import { motion as Motion } from "framer-motion";
const Skills = () => {
  return (
    <>
    <section id="about" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Page 02 • In Focus</span>
        <h2 className="section-title">The Mind Behind the Code</h2>
        <div className="section-subtitle">
          Software engineering meets intelligent systems.
        </div>
      </Motion.div>
      <hr className="section-rule" />
      <div className="about-grid">
        <Motion.div
          className="article-copy about-copy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p>
            I&apos;m Utkarsh Sharma, a Full Stack Developer passionate about
            building modern web applications and exploring Artificial
            Intelligence and Machine Learning. My projects include responsive
            React applications, API-powered experiences, Python machine
            learning models, and interactive deployments.
          </p>
          <p>
            I enjoy the broader application journey: shaping user interfaces,
            learning how backend services and databases fit into a product, and
            connecting software engineering with intelligent systems. My
            current portfolio demonstrates frontend development, API
            integration, Python, machine learning, and deep learning projects;
            backend frameworks and databases are not listed as existing
            experience here.
          </p>
          <p>
            I&apos;m continuing to grow across full-stack engineering, computer
            vision, predictive analytics, and AI-powered applications—turning
            ideas into practical, carefully built solutions.
          </p>
        </Motion.div>
        <aside className="profile-sidebar" aria-label="Profile at a glance">
          <h3>Profile at a Glance</h3>
          <div className="profile-row">
            <strong>Role</strong>
            Full Stack Developer
          </div>
          <div className="profile-row">
            <strong>Focus</strong>
            Web Applications • AI/ML Exploration
          </div>
          <div className="profile-row">
            <strong>Main Skills</strong>
            React • JavaScript • Python • ML
          </div>
          <div className="profile-row">
            <strong>Approach</strong>
            Build • Experiment • Improve
          </div>
        </aside>
      </div>
    </section>
    <section id="web-development" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Special Report • Software Engineering</span>
        <h2 className="section-title">Engineering the Modern Web</h2>
        <div className="section-subtitle">
          Building complete applications, integrating APIs, and creating
          reusable interfaces.
        </div>
      </Motion.div>
      <div className="stack-catalog">
        <article className="stack-catalog-entry">
          <h3>Frontend</h3>
          <p>React • JavaScript (ES6+) • HTML • CSS • Tailwind CSS • Vite • React Router</p>
        </article>
        <article className="stack-catalog-entry">
          <h3>Backend</h3>
          <p>Backend frameworks and server-side tools are not listed in the current portfolio.</p>
        </article>
        <article className="stack-catalog-entry">
          <h3>Database</h3>
          <p>No database technologies are listed in the current portfolio.</p>
        </article>
        <article className="stack-catalog-entry">
          <h3>Tools &amp; Integration</h3>
          <p>Git • GitHub • REST APIs • TMDB API • Streamlit</p>
        </article>
      </div>
    </section>
    </>
  );
};

export default Skills;
