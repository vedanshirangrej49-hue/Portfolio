import "../styles/Projects.css";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Expense Tracker",
    description:
      "A responsive expense tracker that helps users manage income and expenses with categories and summaries.",
    tech: ["React", "CSS", "JavaScript"],
    github: "#",
    live: "#",
  },

  {
    title: "Developer Portfolio",
    description:
      "A modern personal portfolio featuring animations, glassmorphism, React Router, and responsive design.",
    tech: ["React", "Framer Motion", "CSS"],
    github: "#",
    live: "#",
  },

  {
    title: "Calmify",
    description:
      "Help People Ease Their Minds via playing Mindfull games and Trivia Questions etc.. ",
    tech: ["React", "API", "CSS"],
    github: "#",
    live: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        Featured Projects
      </motion.h2>

      <div className="projects-grid">

        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            {...project}
          />
        ))}

      </div>

    </section>
  );
}

export default Projects;