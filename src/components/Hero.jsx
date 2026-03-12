import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        {/* LEFT SIDE TEXT */}
        <div className="hero-text">

          <motion.h1
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I'm <span>Khalid Hasan</span>
          </motion.h1>

          {/* Typing Animation */}
          <motion.div
            className="typing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Node.js Developer",
                2000,
                "UIU Student",
                2000
              ]}
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          {/* Social Buttons */}
          <div className="hero-buttons">

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaGithub /> GitHub
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn"
            >
              <FaLinkedin /> LinkedIn
            </a>

          </div>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="hero-btn"
            onClick={() => window.scrollTo({ top: 700, behavior: "smooth" })}
          >
            View My Work
          </motion.button>

          {/* Scroll Indicator */}
          <div className="scroll-indicator">
            ↓ Scroll
          </div>

        </div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
            alt="profile"
          />
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;