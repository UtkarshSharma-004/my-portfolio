import { motion as Motion } from "framer-motion";

const projects = [
  {
    title: "E-Waste Image Classification",
    desc: "Deep learning-based image classification system for e-waste categorization using CNN and EfficientNet with interactive deployment.",
    tech: "TensorFlow • CNN • EfficientNet • Gradio",
    github: "https://github.com/UtkarshSharma-004/New_Edunet_GreenSkillsInternship",
    live: "https://e-wastes-detection.streamlit.app/",
  },
  {
    title: "EHM Consultancy Corporate Website",
    desc: "Production-ready corporate website built with reusable React components, responsive layouts, and Tailwind-based design following Agile sprint practices.",
    tech: "React • Vite • Tailwind CSS • React Router",
    github: "https://github.com/milliondreamsblog/EHM_FT",
    live: "https://ehmconsultancy.co.in/",
  },
  {
    title: "Mobile Price Prediction",
    desc: "Machine learning web application that predicts mobile phone price ranges based on hardware specifications using multiple regression models and an interactive Streamlit interface.",
    tech: "Python • Scikit-learn • Machine Learning • Streamlit",
    github: "https://github.com/UtkarshSharma-004/mobile-pricePrediction",
    live: "https://mobile-priceprediction-004.streamlit.app/",
  },
  {
    title: "MovieFlix-Us",
    desc: "A modern, responsive movie browsing web application featuring search functionality, dynamic movie detail pages, and real-time data fetched from the TMDB API. Built with clean UI, efficient routing, and reusable React components.",
    tech: "React • JavaScript (ES6+) • TMDB API • React Router • Tailwind CSS",
    github: "https://github.com/UtkarshSharma-004/Movieflix-Us",
    live: "https://movieflix-us.netlify.app/",
  },
  {
    title: "Employee Salary Prediction System",
    desc: "Machine learning model to predict employee salaries using supervised learning, feature engineering, and deployment-ready structure.",
    tech: "Python • Machine Learning • Pandas • Scikit-learn",
    github: "https://github.com/UtkarshSharma-004/Employee_salary_prediction",
    live: "",
  },
];

const tools = [
  ["React", "JavaScript library"],
  ["JavaScript", "ES6+"],
  ["Tailwind CSS", "Utility-first CSS"],
  ["Vite", "Frontend tooling"],
  ["Python", "Programming"],
  ["Scikit-learn", "Machine learning"],
  ["TensorFlow", "Deep learning"],
  ["Streamlit", "ML deployment"],
];

const Projects = () => {
  return (
    <section id="projects" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Page 03 • Case Files</span>
        <h2 className="section-title">Projects That Make an Impact</h2>
        <div className="section-subtitle">
          Real Problems. Clean Code. Meaningful Solutions.
        </div>
      </Motion.div>
      <div className="projects-layout">
        <div className="project-grid">
          {projects.map((project, index) => (
            <Motion.article
              className="project-article"
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
            >
              <span className="case-number">Case File {String(index + 1).padStart(2, "0")}</span>
              <h3>{project.title}</h3>
              <div className="project-art" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </div>
              <p>{project.desc}</p>
              <p className="project-tech">Technology: {project.tech}</p>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub →
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    Live Demo →
                  </a>
                )}
              </div>
            </Motion.article>
          ))}
        </div>
        <aside className="tech-sidebar" aria-label="Technology and tools">
          <h3>Technology &amp; Tools</h3>
          {tools.map(([name, detail]) => (
            <div className="tech-entry" key={name}>
              {name}
              <span>{detail}</span>
            </div>
          ))}
        </aside>
      </div>
    </section>
  );
};

export default Projects;
