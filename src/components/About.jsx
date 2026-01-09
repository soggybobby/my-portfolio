import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        About Me
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        I’m Gester Samson — an editor and storyteller behind Parashot. I shape emotion and engagement in every frame, whether it’s narrative pacing or dynamic cuts for social and long-form media.
      </motion.p>
    </section>
  );
}
