import { motion } from "framer-motion";
import "../styles/home.css";

export default function Home({ onStart }) {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="heart-icon"
        >
          💖
        </motion.div>

        <motion.p
          className="since"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Since 31 March 2024
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Happy Birthday
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .8 }}
        >
          Subhadra ❤️
        </motion.h2>

        <motion.p
          className="quote"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          Every love story is beautiful...
          <br />
          but ours is my favourite.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: .95 }}
          onClick={onStart}
        >
          ❤️ Begin Our Journey ❤️
        </motion.button>

      </div>

      <div className="scroll">
        ↓ Scroll After Starting ↓
      </div>

    </section>
  );
}