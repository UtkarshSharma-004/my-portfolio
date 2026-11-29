import { motion as Motion } from "framer-motion";

const projects = [
  {
    title: "E-Waste Image Classification",
    category: "intelligence",
    desc: "Deep learning-based image classification system for e-waste categorization using CNN and EfficientNet with interactive deployment.",
    tech: "TensorFlow • CNN • EfficientNet • Gradio",
    github: "https://github.com/UtkarshSharma-004/New_Edunet_GreenSkillsInternship",
    live: "https://e-wastes-detection.streamlit.app/",
  },
  {
    title: "EHM Consultancy Corporate Website",
    category: "web",
    desc: "Production-ready corporate website built with reusable React components, responsive layouts, and Tailwind-based design following Agile sprint practices.",
    tech: "React • Vite • Tailwind CSS • React Router",
    github: "https://github.com/milliondreamsblog/EHM_FT",
    live: "https://ehmconsultancy.co.in/",
  },
  {
    title: "Mobile Price Prediction",
    category: "intelligence",
    desc: "Machine learning web application that predicts mobile phone price ranges based on hardware specifications using multiple regression models and an interactive Streamlit interface.",
    tech: "Python • Scikit-learn • Machine Learning • Streamlit",
    github: "https://github.com/UtkarshSharma-004/mobile-pricePrediction",
    live: "https://mobile-priceprediction-004.streamlit.app/",
  },
  {
    title: "MovieFlix-Us",
    category: "web",
    desc: "A modern, responsive movie browsing web application featuring search functionality, dynamic movie detail pages, and real-time data fetched from the TMDB API. Built with clean UI, efficient routing, and reusable React components.",
    tech: "React • JavaScript (ES6+) • TMDB API • React Router • Tailwind CSS",
    github: "https://github.com/UtkarshSharma-004/Movieflix-Us",
    live: "https://movieflix-us.netlify.app/",
  },
  {
    title: "Employee Salary Prediction System",
    category: "intelligence",
    desc: "Machine learning model to predict employee salaries using supervised learning, feature engineering, and deployment-ready structure.",
    tech: "Python • Machine Learning • Pandas • Scikit-learn",
    github: "https://github.com/UtkarshSharma-004/Employee_salary_prediction",
    live: "",
  },
];

const areasOfInterest = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Predictive Analytics",
  "Intelligent Web Applications",
];

const Projects = () => {
  const webProjects = projects.filter((project) => project.category === "web");
  const intelligenceProjects = projects.filter(
    (project) => project.category === "intelligence"
  );

  return (
    <section id="projects" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Page 03 • The Project Desk</span>
        <h2 className="section-title">Projects That Define My Journey</h2>
        <div className="section-subtitle">
          Applications for people. Experiments in intelligent problem-solving.
        </div>
      </Motion.div>

      <div className="project-category">
        <span className="section-kicker">Applications • Interfaces • APIs</span>
        <h3 className="category-heading">Full Stack &amp; Web Development</h3>
        <p className="category-intro">
          Reusable React interfaces, responsive experiences, and API-integrated
          applications. My current portfolio highlights frontend work and
          integrations; it does not document a backend framework or database.
        </p>
        <div className="project-grid">
          {webProjects.map((project, index) => (
            <ProjectArticle key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>

      <section id="intelligence" className="intelligence-lab">
        <Motion.div
          className="lab-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-kicker">Special Technology Edition • AI &amp; ML</span>
          <h3 className="section-title">The Intelligence Lab</h3>
          <div className="section-subtitle">
            Exploring Data. Training Models. Building Intelligent Solutions.
          </div>
          <p className="lab-intro">
            Practical project work in image classification and predictive
            modeling—an exploration of intelligent systems, not a claim of
            professional AI/ML engineering experience.
          </p>
        </Motion.div>
        <div className="projects-layout">
          <div className="project-grid">
            {intelligenceProjects.map((project, index) => (
              <ProjectArticle
                key={project.title}
                project={project}
                index={index}
                intelligence
              />
            ))}
          </div>
          <aside className="tech-sidebar interest-sidebar" aria-label="Areas of interest">
            <h3>Areas of Interest</h3>
            {areasOfInterest.map((area) => (
              <div className="tech-entry" key={area}>{area}</div>
            ))}
            <hr className="double-rule" />
            <h3>Technologies in Projects</h3>
            {[
              ["Python", "Programming"],
              ["Scikit-learn", "Machine learning"],
              ["TensorFlow", "Deep learning"],
              ["Streamlit", "ML interface"],
              ["Gradio", "Model interface"],
            ].map(([name, detail]) => (
              <div className="tech-entry" key={name}>
                {name}<span>{detail}</span>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </section>
  );
};

function ProjectArticle({ project, index, intelligence = false }) {
  return (
    <Motion.article
      className={`project-article${intelligence ? " intelligence-article" : ""}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
    >
      <span className="case-number">
        {intelligence ? "Lab File" : "Web File"}{" "}
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3>{project.title}</h3>
      <div className={`project-art${intelligence ? " ai-project-art" : ""}`} aria-hidden="true">
        {intelligence ? "⌘" : "WEB"}
      </div>
      <p>{project.desc}</p>
      {intelligence && (
        <div className="project-details">
          <p><strong>Problem:</strong> {getProblem(project.title)}</p>
          <p><strong>Solution:</strong> {getSolution(project.title)}</p>
          <p><strong>Explored:</strong> {getTopics(project.title)}</p>
        </div>
      )}
      <p className="project-tech">Technology: {project.tech}</p>
      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer">GitHub →</a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer">Live Demo →</a>
        )}
      </div>
    </Motion.article>
  );
}

function getProblem(title) {
  if (title === "E-Waste Image Classification") {
    return "Recognizing and categorizing e-waste from images.";
  }
  if (title === "Mobile Price Prediction") {
    return "Estimating mobile price ranges from hardware specifications.";
  }
  return "Estimating employee salaries with a supervised learning model.";
}

function getSolution(title) {
  if (title === "E-Waste Image Classification") {
    return "A CNN/EfficientNet image classification system with an interactive deployment.";
  }
  if (title === "Mobile Price Prediction") {
    return "A feature-based prediction app using multiple regression models and an interactive Streamlit interface.";
  }
  return "A machine learning model using supervised learning and feature engineering.";
}

function getTopics(title) {
  if (title === "E-Waste Image Classification") {
    return "Deep Learning • CNN • EfficientNet • TensorFlow • Gradio";
  }
  if (title === "Mobile Price Prediction") {
    return "Python • Regression • Scikit-learn • Streamlit";
  }
  return "Python • Supervised Learning • Pandas • Scikit-learn";
}

export default Projects;
