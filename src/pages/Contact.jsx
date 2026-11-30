import { motion as Motion } from "framer-motion";

const Contact = () => {
  return (
    <section id="contact" className="newspaper-shell paper-section">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-kicker">Final Edition • Correspondence</span>
        <h2 className="section-title">Let&apos;s Build Something Intelligent</h2>
        <div className="section-subtitle">
          Software engineering, backend development, and AI for meaningful
          digital solutions.
        </div>
      </Motion.div>

      <div className="contact-layout">
        <div className="contact-seal">
          From Idea<br />to Interface
        </div>
        <div className="contact-copy">
          <p>
            I&apos;m interested in opportunities where I can combine software
            engineering, backend development, and Artificial Intelligence to
            create meaningful digital solutions. I&apos;m open to Full Stack
            Developer, Machine Learning Engineer, and AI Engineer opportunities.
          </p>
          <div className="opportunity-labels">
            <span>Full Stack Developer Roles</span>
            <span>Machine Learning Engineer Roles</span>
            <span>AI Engineer Roles</span>
            <span>Collaborative Projects</span>
          </div>
        </div>
        <div className="contact-links">
          <a
            className="contact-link"
            href="https://www.linkedin.com/in/utkarsh-sharma-16126a2a0/"
            target="_blank"
            rel="noreferrer"
          >
            <span aria-hidden="true">in</span>
            <div>
              <strong>LinkedIn</strong>
              <span>Utkarsh Sharma</span>
            </div>
          </a>
          <a
            className="contact-link"
            href="https://github.com/UtkarshSharma-004"
            target="_blank"
            rel="noreferrer"
          >
            <span aria-hidden="true">GH</span>
            <div>
              <strong>GitHub</strong>
              <span>UtkarshSharma-004</span>
            </div>
          </a>
          <a
            className="contact-link"
            href="mailto:utkarshsharma.ai.developer@gmail.com"
          >
            <span aria-hidden="true">@</span>
            <div>
              <strong>Email</strong>
              <span>utkarshsharma.ai.developer@gmail.com</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
