import "./App.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import symbol from "./assets/symbol.png";

/* ------------ VIDEO DATA ------------ */
const videos = [
  {
    title: "Film Edit — Piece 1",
    desc: "Fragment of narrative emotion and rhythm.",
    url: "https://www.youtube.com/embed/rTVBLtTBmGU"
  },
  {
    title: "Film Edit — Piece 2",
    desc: "Exploration of pacing and tension.",
    url: "https://www.youtube.com/embed/qc5n8YGKhvQ"
  },
  {
    title: "Film Edit — Piece 3",
    desc: "A study in movement, silence, and impact.",
    url: "https://www.youtube.com/embed/quSWF2D73fM"
  }
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [secret, setSecret] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const { scrollY } = useScroll();
  const sigilY = useTransform(scrollY, [0, 500], [0, -40]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Enter") setStarted(true);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleStart = () => setStarted(true);

  return (
    <main className="darkworld">
      {/* GATE */}
      {!started && (
        <motion.div
          className="gate"
          onClick={handleStart}
          initial={{ opacity: 1 }}
          animate={{ opacity: started ? 0 : 1 }}
          transition={{ duration: 1 }}
        >
          <p>PRESS ENTER / TAP</p>
        </motion.div>
      )}

      {started && (
        <>
          {/* SIGIL */}
          <motion.img
            src={symbol}
            alt="Sigil"
            className="sigil"
            style={{ y: sigilY }}
            animate={{ opacity: 0.08 }}
            whileHover={{ opacity: 0.18, scale: 1.05, rotate: 1 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSecret(!secret)}
          />

          {/* INTRO */}
          <motion.section
            className="intro"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1
              data-text="PARASHOT"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
            >
              PARASHOT
            </motion.h1>

            <TypeText text="A video editor wandering between cuts, silence, and sound." />
          </motion.section>

          {/* IDENTITY */}
          <motion.section
            className="identity"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TypeText text="You are Gester Samson." />
            <TypeText text="You edit stories." />
            <TypeText text="You shape rhythm, emotion, and impact." />
          </motion.section>

          {secret && (
            <motion.div
              className="secret"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              You found something hidden.
            </motion.div>
          )}

          {/* ------------ WORK SECTION ------------ */}
          <motion.section
            className="work"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2>WORK</h2>

            <div className="videos">
              {videos.map((v, i) => (
                <motion.div
                  className="video-card"
                  key={i}
                  whileHover={{ scale: 1.03, y: -6 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightbox(v)}
                >
                  <div className="thumb">
                    <iframe
                      src={v.url}
                      frameBorder="0"
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>

                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* ------------ LIGHTBOX ------------ */}
          {lightbox && (
            <motion.div
              className="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="lightbox-inner">
                <button className="close" onClick={() => setLightbox(null)}>
                  ✕
                </button>

                <iframe
                  src={lightbox.url}
                  frameBorder="0"
                  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />

                <h3>{lightbox.title}</h3>
                <p>{lightbox.desc}</p>
              </div>
            </motion.div>
          )}

          {/* CONTACT */}
          <motion.section
            className="contact"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p>CONTACT</p>
            <a href="mailto:samsongester@gmail.com">
              samsongester@gmail.com
            </a>
          </motion.section>
        </>
      )}
    </main>
  );
}

/* TYPE TEXT */
function TypeText({ text }) {
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [text]);

  return <p className="type">{display}</p>;
}
