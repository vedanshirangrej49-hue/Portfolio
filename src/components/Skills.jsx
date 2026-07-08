import "../styles/Skills.css";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaFigma,
  FaGithub,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiVite,
  SiMongodb,
  SiNodedotjs,
  SiExpress,
} from "react-icons/si";

const frontend = [
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "React", icon: <FaReact /> },
];

const tools = [
  { name: "Figma", icon: <FaFigma /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "VS Code", icon: <SiVite /> },
];

const learning = [
  { name: "Node.js", icon: <SiNodedotjs/> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Express.js", icon: <SiExpress /> },
];

function SkillGrid({ title, skills }) {
  return (
    <div className="skill-category">
      <h3>{title}</h3>

      <div className="skill-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={index}
            whileHover={{ scale: 1.08 }}
          >
            <div className="skill-icon">{skill.icon}</div>
            <p>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        My Skills
      </motion.h2>

      <SkillGrid title="Frontend" skills={frontend} />

      <SkillGrid title="Tools" skills={tools} />

      <SkillGrid title="Currently Learning" skills={learning} />

    </section>
  );
}

export default Skills;