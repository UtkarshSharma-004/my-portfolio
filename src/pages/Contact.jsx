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
          Open to opportunities to build scalable applications and explore
          intelligent technologies.
        </div>
      </Motion.div>

      <div className="contact-layout">
        <div className="contact-seal">
          From Idea<br />to Interface
        </div>
        <div className="contact-copy">
          <h3>Ideas into Intelligent Solutions</h3>
          <p>
            I&apos;m open to opportunities where I can contribute to building
            scalable applications, explore intelligent technologies, and solve
            meaningful real-world problems. I&apos;m particularly interested in
            Full Stack Development, Machine Learning, and Artificial
            Intelligence.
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
