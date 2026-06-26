import "../styles/final.css";
import Confetti from "react-confetti";
import { motion } from "framer-motion";

export default function Final() {
  return (
    <section className="final">

      <Confetti recycle={true} numberOfPieces={350} gravity={0.12} />

      <motion.div
        className="final-card"
        initial={{ opacity: 0, scale: .8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >

        <div className="balloons">
          🎈 🎈 🎈
        </div>

        <h3>27 June ❤️</h3>

        <h1>Happy Birthday</h1>

        <h2>Subhadra</h2>

        <div className="cake">
          🎂
        </div>

        <p>

          I hope your smile always shines brighter
          than every star in the sky.

          <br /><br />

          Thank you for every memory.

          <br />

          Thank you for every laugh.

          <br />

          Thank you for being YOU.

          <br /><br />

          May all your dreams come true.

        </p>

        <button
          onClick={() => window.scrollTo({
            top:0,
            behavior:"smooth"
          })}
        >
          ❤️ Replay Our Journey
        </button>

        <h4>
          Forever Yours ❤️
        </h4>

        <h5>Priyanshu</h5>

      </motion.div>

    </section>
  );
}