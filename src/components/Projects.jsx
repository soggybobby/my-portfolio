import { motion } from "framer-motion";
import projects from "../data/projects";

export default function Projects() {
  return (
    <section id="work" className="section">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        Selected Work
      </motion.h2>

      <div className="projects-grid">
        {projects.map((proj, index) => (
          <motion.div
            key={index}
            className="project-card"
            whileHover={{ scale: 1.03 }}
          >
            <iframe
              src={proj.video}
              title={proj.title}
              allowFullScreen
            />
            <h3>{proj.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
