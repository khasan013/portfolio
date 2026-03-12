import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";

function Home() {
  return (
    <main className="home">

      {/* HERO */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-text">

            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Hi, I'm Khalid Hasan
            </motion.h1>

            <p className="hero-role">
              Full Stack Web Developer
            </p>

            <p className="hero-desc">
              I build modern web applications using React, Node.js, MongoDB
              and modern development tools.
            </p>

            {/* SOCIAL ICON BUTTONS */}
            <div className="hero-buttons">

              <a
                href="https://github.com/khasan013"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/khasan013"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:khalidhasan837@gmail.com"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>

              <a
                href="https://wa.me/8801303057903"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About</h2>

        <p className="section-text">
          I specialize in building scalable full-stack applications with
          clean architecture, modern UI systems and efficient APIs.
        </p>
      </section>

      {/* TECH STACK */}
      <section className="section">
        <h2>Tech Stack</h2>

        <div className="skills-grid">
          <div className="skill-card">React</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">Node.js</div>
          <div className="skill-card">Express.js</div>
          <div className="skill-card">MongoDB</div>
          <div className="skill-card">REST APIs</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section">
        <h2>Projects</h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>Faculty Review Platform</h3>
            <p>
              A platform where students can review and rate instructors.
            </p>
          </div>

          <div className="project-card">
            <h3>Developer Portfolio</h3>
            <p>
              A modern personal portfolio built with React and animations.
            </p>
          </div>

          <div className="project-card">
            <h3>Task Manager API</h3>
            <p>
              Backend service with authentication and task management.
            </p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact">

        <h2>Let's Work Together</h2>

        <p className="section-text">
          Interested in working together or building something great?
        </p>

        <a
          className="contact-cta"
          href="mailto:khalidhasan837@gmail.com"
        >
          Contact Me
        </a>

      </section>

    </main>
  );
}

export default Home;