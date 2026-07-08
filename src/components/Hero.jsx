import profile from "../assets/images/Profile.png";
import "../styles/Hero.css";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* Left Side */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="hero-greeting">👋 Hello, I'm</p>

          <h1>Vedanshi Rangrej</h1>

          <TypeAnimation
            sequence={[
              "Frontend Developer",
              2000,
              "UI/UX Designer",
              2000,
              "React Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="typing"
          />

          <p className="hero-description">
            Passionate about designing elegant interfaces and
            building responsive web applications using React.
            Currently exploring the MERN Stack and creating
            user-friendly digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore Projects
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="hero-stats">

            <div>
              <h3>5+</h3>
              <span>Projects</span>
            </div>

            <div>
              <h3>10+</h3>
              <span>Technologies</span>
            </div>

            <div>
              <h3>3+</h3>
              <span>Certificates</span>
            </div>

          </div>

        </motion.div>

        {/* Right Side */}
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="image-circle">
            <img src={profile} alt="Vedanshi Rangrej" />
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;