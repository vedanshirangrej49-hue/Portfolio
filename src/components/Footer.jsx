import "../styles/Footer.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa6";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <h2>Vedanshi Rangrej</h2>

      <p>
        Frontend Developer • UI/UX Designer
      </p>

      <div className="footer-links">

        <a href="#home">Home</a>

        <a href="#about">About</a>

        <a href="#skills">Skills</a>

        <a href="#projects">Projects</a>

        <a href="#contact">Contact</a>

      </div>

      <div className="footer-social">

        <a href="#">
          <FaGithub />
        </a>

        <a href="#">
          <FaLinkedin />
        </a>

        <a href="mailto:your@email.com">
          <FaEnvelope />
        </a>

      </div>

      <button
        className="top-btn"
        onClick={scrollTop}
      >
        <FaArrowUp />
      </button>

      <small>
        Made with ❤️ using React • © 2026 Vedanshi Rangrej
      </small>

    </footer>
  );
}

export default Footer;