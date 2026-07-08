import "../styles/About.css";
import { motion } from "framer-motion";
import { FaGraduationCap, FaLaptopCode, FaPalette, FaLocationDot } from "react-icons/fa6";

function About() {
  return (
    <section className="about" id="about">

      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <div className="about-container">

        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p>
            I'm <span>Vedanshi Rangrej</span>, an Information Technology
            student passionate about creating modern websites with React and
            designing intuitive user experiences through UI/UX.
          </p>

          <p>
            I enjoy learning new technologies, solving real-world problems,
            and transforming ideas into beautiful, responsive web applications.
          </p>

        </motion.div>

        <motion.div
          className="about-cards"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="card">
            <FaGraduationCap className="icon" />
            <h3>Education</h3>
            <p>BE - Information Technology</p>
            <small>3rd Year Student</small>
          </div>

          <div className="card">
            <FaLaptopCode className="icon" />
            <h3>Frontend</h3>
            <p>React • HTML • CSS • JavaScript</p>
          </div>

          <div className="card">
            <FaPalette className="icon" />
            <h3>UI/UX</h3>
            <p>Figma • Responsive Design • Wireframes</p>
          </div>

          <div className="card">
            <FaLocationDot className="icon" />
            <h3>Location</h3>
            <p>India</p>
          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;