import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="section footer">
      <motion.h2
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        Let’s Connect
      </motion.h2>
      <p>Email: <a href="mailto:samsongester@gmail.com">samsongester@gmail.com</a></p>
    </section>
  );
}
