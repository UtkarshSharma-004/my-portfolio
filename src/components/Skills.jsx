import { motion as Motion } from "framer-motion";

const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    skills: ["Flask", "REST APIs"],
  },
  {
    title: "Database Management",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "CNN",
      "Transfer Learning",
      "EfficientNetV2B0",
      "ResNet18",
      "Grad-CAM",
    ],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Gradio"],
  },
  {
    title: "Computer Science Fundamentals",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
      "Computer Networks",
      "Agile Development",
    ],
  },
];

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
            I&apos;m Utkarsh Sharma, a Full Stack Developer with a strong
            interest in Artificial Intelligence and Machine Learning. I enjoy
            developing complete web applications, designing efficient backend
            systems, working with databases, and exploring intelligent
            solutions using Machine Learning and Deep Learning.
          </p>
          <p>
            With hands-on experience in React, Flask, PostgreSQL, Python,
            TensorFlow, and PyTorch, I enjoy combining software engineering
            with AI to solve real-world problems. My long-term goal is to grow
            as an AI/ML Engineer and contribute to building intelligent,
            impactful technologies.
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
            Full Stack Development • AI &amp; Machine Learning
          </div>
          <div className="profile-row">
            <strong>Main Skills</strong>
            React • Flask • PostgreSQL • Python • PyTorch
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
        <span className="section-kicker">Special Report • Engineering Toolkit</span>
        <h2 className="section-title">The Full Stack &amp; AI Toolkit</h2>
        <div className="section-subtitle">
          From interfaces and databases to machine learning and intelligent
          systems.
        </div>
      </Motion.div>
      <div className="skills-catalog">
        {skillGroups.map((group, index) => (
          <article className="skills-catalog-entry" key={group.title}>
            <span className="case-number">Desk {String(index + 1).padStart(2, "0")}</span>
            <h3>{group.title}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
    </>
  );
};

export default Skills;
