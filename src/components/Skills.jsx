import { motion as Motion } from "framer-motion";
import Us from "../assets/Us.jpeg";

const Skills = () => {
  return (
    <section id="about" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Page 02 • In Focus</span>
        <h2 className="section-title">The Person Behind the Pixels</h2>
        <div className="section-subtitle">
          Who is Utkarsh Sharma?
        </div>
      </Motion.div>
      <hr className="section-rule" />
      <div className="about-grid">
        <div>
          <img
            className="profile-photo"
            src={Us}
            alt="Portrait of Utkarsh Sharma"
          />
        </div>
        <Motion.div
          className="article-copy"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p>
            Utkarsh Sharma is a React developer focused on building clean,
            responsive, and intuitive web experiences. His work combines
            modern frontend technologies with a practical approach to solving
            real-world problems.
          </p>
          <p>
            His journey is built around learning, experimentation, and creating
            production-ready applications. He develops reusable components,
            responsive layouts, and accessible interfaces while continuously
            improving his craft.
          </p>
        </Motion.div>
        <aside className="profile-sidebar" aria-label="Profile at a glance">
          <h3>Profile at a Glance</h3>
          <div className="profile-row">
            <strong>Role</strong>
            Frontend React Developer
          </div>
          <div className="profile-row">
            <strong>Focus</strong>
            Reusable UI • Web Experiences
          </div>
          <div className="profile-row">
            <strong>Main Skills</strong>
            React.js • JavaScript • Tailwind CSS
          </div>
          <div className="profile-row">
            <strong>Approach</strong>
            Learn • Build • Improve
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Skills;
