import { motion } from "framer-motion";

export default function Services() {
  return (
    <section id="services" className="section">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        What I Do
      </motion.h2>
      <div className="services-grid">
        {["Short + Long Form", "YouTube Content", "Promo & Story Edits"].map((s,i) => (
          <motion.div
            key={i}
            className="service-card"
            whileHover={{ scale: 1.05 }}
          >
            {s}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
