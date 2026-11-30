import { motion as Motion } from "framer-motion";
import Us from "../assets/Us.jpeg";

const Hero = () => {
  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <header id="top" className="newspaper-shell">
      <div className="masthead">
        <div className="masthead-side">
          {/* <strong>Friday Edition</strong><br />
          New Delhi, India<br />
          Vol. I • No. 01 */}
          <strong>First Edition</strong><br />
          Special Portfolio Issue<br />
          Est. 2024
        </div>
        <div>
          <h1 className="masthead-name">
            <span className="oldstyle">The</span> Utkarsh Times
          </h1>
          <p className="masthead-tagline">
            Ideas. Interfaces. Intelligence. Impact.
          </p>
        </div>
        {/* <div className="masthead-side right">
          <strong>First Edition</strong><br />
          Special Portfolio Issue<br />
          Est. 2024
        </div> */}
      </div>
      <div className="edition-bar">
        <span>{date}</span>
        <span>A Portfolio by Utkarsh Sharma</span>
        <span>Full Stack • AI • Machine Learning</span>
      </div>

      <div className="hero-grid">
        <Motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <span className="section-kicker">Cover Story • Utkarsh Sharma</span>
          <h2 className="hero-headline">Who is Utkarsh?</h2>
          <p className="hero-subtitle">
            Building Scalable
            <br />
            Applications.
            <br />
            Exploring Intelligent
            <br />
            Solutions.
          </p>
          <p className="hero-supporting">
            Engineering scalable applications. Exploring the future of
            intelligence.
          </p>
          <p className="hero-intro">
            I&apos;m Utkarsh Sharma, a Full Stack Developer with a strong
            interest in Artificial Intelligence and Machine Learning. I enjoy
            developing complete web applications, designing efficient backend
            systems, working with databases, and exploring intelligent
            solutions using Machine Learning and Deep Learning. With hands-on
            experience in React, Flask, PostgreSQL, Python, TensorFlow, and
            PyTorch, I enjoy combining software engineering with AI to solve
            real-world problems. My long-term goal is to grow as an AI/ML
            Engineer and contribute to building intelligent, impactful
            technologies.
          </p>
          <div className="editorial-labels" aria-label="Areas of focus">
            <span>Full Stack Development</span>
            <span>AI &amp; Machine Learning</span>
            <span>Backend &amp; Databases</span>
          </div>
          <p className="availability-note">
            Open to Full Stack Developer, Machine Learning Engineer, and AI
            Engineer opportunities.
          </p>
          <a className="scroll-link" href="#about">
            Scroll to discover the story ↓
          </a>
        </Motion.div>

        <Motion.figure
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <img
            className="hero-photo"
            src={Us}
            alt="Utkarsh Sharma standing outdoors"
          />
          <figcaption className="photo-caption">
            <span>Utkarsh Sharma</span>
            <span>Full Stack Developer • AI &amp; ML Enthusiast</span>
          </figcaption>
        </Motion.figure>
      </div>
    </header>
  );
};

export default Hero;
