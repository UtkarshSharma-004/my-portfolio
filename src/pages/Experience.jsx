import { motion as Motion } from "framer-motion";
import aicteCertificate from "../assets/AICTE Virtual Internship Certificate.pdf";
import tataCertificate from "../assets/Tata Group GenAI Data Analytics Simulation.pdf";
import llmCertificate from "../assets/Google Cloud – Introduction to LLMs.pdf";
import responsibleAiCertificate from "../assets/Google Cloud – Introduction to Responsible AI.pdf";

const experiences = [
  {
    role: "React Developer Intern",
    organization: "EHM Consultancy Pvt. Ltd.",
    duration: "August 2025 – September 2025",
    responsibilities: [
      "Developed reusable React.js components including Hero, Navbar, Team, Webinar, Contact, and Resource modules for a production MERN application.",
      "Implemented React Router, API integration, reusable component architecture, and client-side validation.",
      "Optimized responsiveness using mobile-first development, lazy loading, and cross-browser compatibility.",
      "Collaborated in Agile sprints using Git feature branches and pull requests.",
    ],
  },
  {
    role: "AI Intern",
    organization: "AICTE Virtual Internship — Skills.ai & Edunet Foundation",
    duration: "June 2025 – July 2025",
    responsibilities: [
      "Developed an E-Waste image classification pipeline using EfficientNetV2B0 and TensorFlow.",
      "Applied transfer learning, data augmentation, and hyperparameter tuning to achieve over 98.5% validation accuracy.",
      "Evaluated model performance using confusion matrices and classification metrics.",
    ],
  },
];

const certificates = [
  ["AICTE Virtual Internship Certificate", aicteCertificate],
  ["Tata Group GenAI Data Analytics Simulation", tataCertificate],
  ["Google Cloud – Introduction to LLMs", llmCertificate],
  ["Google Cloud – Introduction to Responsible AI", responsibleAiCertificate],
];

const stack = [
  "C++ • Python • JavaScript • SQL",
  "React.js • Flask • REST APIs",
  "PostgreSQL • MySQL • MongoDB",
  "PyTorch • TensorFlow • Scikit-learn",
  "Git • GitHub • VS Code • Gradio",
];

const Experience = () => {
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
          Building software. Applying AI. Growing through hands-on experience.
        </div>
      </Motion.div>
      <div className="experience-layout">
        <div className="timeline-grid">
          {experiences.map((experience, index) => (
            <Motion.article
              className="timeline-entry"
              key={experience.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <span className="timeline-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{experience.role}</h3>
              <p><strong>{experience.organization}</strong></p>
              <p className="experience-date">{experience.duration}</p>
              <ul>
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </Motion.article>
          ))}
        </div>

        <aside className="stack-sidebar" aria-label="Technology stack">
          <h3>Technology Stack</h3>
          {stack.map((item) => (
            <div className="stack-item" key={item}>{item}</div>
          ))}
        </aside>
      </div>

      <div className="credentials-grid">
        <article className="education-profile">
          <span className="section-kicker">Academic Profile</span>
          <h3>Education</h3>
          <h4>Chhatrapati Shahu Ji Maharaj University, Kanpur</h4>
          <p><strong>B.Tech in Computer Science &amp; Engineering (Artificial Intelligence)</strong></p>
          <p>2023 – Present <span className="education-score">CPI: 9.62/10</span></p>
          <p>
            <strong>Relevant coursework:</strong> Data Structures &amp;
            Algorithms, Object-Oriented Programming, Database Management
            Systems, Operating Systems, Computer Networks, and Machine Learning.
          </p>
        </article>

        <aside className="certification-list" aria-label="Certifications">
          <span className="section-kicker">Certificates • Further Study</span>
          <h3>Certifications</h3>
          <ul>
            {certificates.map(([name, file]) => (
              <li key={name}>
                <a href={file} target="_blank" rel="noreferrer">
                  {name}<span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Experience;
