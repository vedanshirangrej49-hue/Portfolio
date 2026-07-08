import { Link as RouterLink} from "react-router-dom";
import { Link } from "react-scroll";
import { FaMoon, FaSun } from "react-icons/fa";
import useTheme from "../hooks/useTheme";
import "../styles/Navbar.css";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  return (
    <nav className="navbar">

      <div className="logo">
        <span>VR</span>
      </div>

      <ul className="nav-links">
        <li><Link to="home" smooth duration={500} spy offset={-80} activeClass="active">Home</Link></li>
        <li><Link
  to="about"
  smooth={true}
  duration={500}
  spy={true}
  offset={-80}
  activeClass="active"
>
  About
</Link></li>
        <li><Link to="skills" smooth duration={500} spy offset={-80} activeClass="active">Skills</Link></li>
        <li><Link to="projects" smooth duration={500} spy offset={-80} activeClass="active">Projects</Link>
</li>
        <li><Link to="contact" smooth duration={500} spy offset={-80} activeClass="active">Contact</Link></li>
      </ul>

      <button
  className="theme-btn"
  onClick={toggleTheme}
>
  {theme === "dark" ? <FaSun /> : <FaMoon />}
</button>

    </nav>
  );
}

export default Navbar;