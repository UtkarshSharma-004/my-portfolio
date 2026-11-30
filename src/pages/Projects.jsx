import { motion as Motion } from "framer-motion";

const projects = [
  {
    title: "Stadium Seat Booking System",
    category: "web",
    desc: "Developed a full-stack stadium seat booking platform featuring secure authentication and seat reservation workflows. Designed a normalized PostgreSQL database schema covering Stadium, Block, Seat, Booking, User, and Payment entities. Built REST APIs for booking management, seat availability, and payment workflows using efficient SQL queries. Improved booking retrieval through indexed queries and relational joins while maintaining transactional consistency.",
    tech: "React.js • Flask • PostgreSQL • REST APIs",
    art: "SEAT / 01",
    details: [
      ["Data model", "Stadium • Block • Seat • Booking • User • Payment"],
      ["Engineering", "Indexed queries • Relational joins • Transactions"],
    ],
  },
  {
    title: "E-Waste Image Classification",
    category: "intelligence",
    desc: "Developed a transfer learning pipeline using EfficientNetV2B0 for multi-class e-waste image classification. Achieved over 98.5% validation accuracy through data augmentation and hyperparameter tuning. Optimized TensorFlow input pipelines for efficient GPU training and deployed the model using Gradio for browser-based inference.",
    tech: "TensorFlow • EfficientNetV2B0 • Gradio",
    github: "https://github.com/UtkarshSharma-004/New_Edunet_GreenSkillsInternship",
    live: "https://e-wastes-detection.streamlit.app/",
    art: "E-WASTE / CNN",
    details: [
      ["Architecture", "EfficientNetV2B0 • Transfer learning"],
      ["Validation", "Over 98.5% accuracy"],
    ],
  },
  {
    title: "X-Ray Disease Detection Using CNN + Grad-CAM",
    category: "intelligence",
    desc: "Built a deep learning pipeline using transfer learning with ResNet18 to classify chest X-ray images. Processed more than 60K images using preprocessing, augmentation, and class imbalance handling. Implemented Grad-CAM visualization for explainable AI and deployed a Gradio application for real-time disease prediction and visualization.",
    tech: "PyTorch • ResNet18 • Gradio • Grad-CAM",
    art: "X-RAY / AI",
    details: [
      ["Architecture", "ResNet18 • Transfer learning"],
      ["Dataset", "More than 60K images"],
      ["Explainability", "Grad-CAM visualizations"],
    ],
  },
  {
    title: "EHM Consultancy Corporate Website",
    category: "web",
    desc: "Production-ready corporate website built with reusable React components, responsive layouts, and Tailwind-based design following Agile sprint practices.",
    tech: "React • Vite • Tailwind CSS • React Router",
    github: "https://github.com/milliondreamsblog/EHM_FT",
    live: "https://ehmconsultancy.co.in/",
    art: "EHM",
  },
  {
    title: "Mobile Price Prediction",
    category: "intelligence",
    desc: "Machine learning web application that predicts mobile phone price ranges based on hardware specifications using multiple regression models and an interactive Streamlit interface.",
    tech: "Python • Scikit-learn • Machine Learning • Streamlit",
    github: "https://github.com/UtkarshSharma-004/mobile-pricePrediction",
    live: "https://mobile-priceprediction-004.streamlit.app/",
    art: "PRICE / ML",
    details: [
      ["Approach", "Regression models • Feature-based prediction"],
      ["Interface", "Streamlit application"],
    ],
  },
  {
    title: "MovieFlix-Us",
    category: "web",
    desc: "A modern, responsive movie browsing web application featuring search functionality, dynamic movie detail pages, and real-time data fetched from the TMDB API. Built with clean UI, efficient routing, and reusable React components.",
    tech: "React • JavaScript (ES6+) • TMDB API • React Router • Tailwind CSS",
    github: "https://github.com/UtkarshSharma-004/Movieflix-Us",
    live: "https://movieflix-us.netlify.app/",
    art: "MOVIEFLIX",
  },
  {
    title: "Employee Salary Prediction System",
    category: "intelligence",
    desc: "Machine learning model to predict employee salaries using supervised learning, feature engineering, and deployment-ready structure.",
    tech: "Python • Machine Learning • Pandas • Scikit-learn",
    github: "https://github.com/UtkarshSharma-004/Employee_salary_prediction",
    live: "",
    art: "SALARY / ML",
    details: [
      ["Approach", "Supervised learning • Feature engineering"],
      ["Tools", "Python • Pandas • Scikit-learn"],
    ],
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
          Complete application development across user interfaces, backend
          services, relational data, and API-driven workflows.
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
            Building Intelligent Systems Through Data, Deep Learning, and AI.
          </div>
          <p className="lab-intro">
            Practical work in computer vision, transfer learning, and
            explainable AI through hands-on deep learning projects.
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
              ["PyTorch", "Deep learning"],
              ["TensorFlow", "Deep learning"],
              ["ResNet18", "Image classification"],
              ["EfficientNetV2B0", "Image classification"],
              ["Grad-CAM", "Explainable AI"],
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
        {project.art || (intelligence ? "AI / ML" : "WEB")}
      </div>
      <p>{project.desc}</p>
      {project.details && (
        <div className="project-details">
          {project.details.map(([label, detail]) => (
            <p key={label}><strong>{label}:</strong> {detail}</p>
          ))}
        </div>
      )}
      <p className="project-tech">Technology: {project.tech}</p>
      {(project.github || project.live) && (
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">GitHub →</a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer">Live Demo →</a>
          )}
        </div>
      )}
    </Motion.article>
  );
}

export default Projects;
