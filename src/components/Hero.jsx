import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="hero centered">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        PARASHOT
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        I make videos that tell stories — from YouTube series to short-form reels.
      </motion.p>
    </section>
  );
}
