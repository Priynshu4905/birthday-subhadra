import "../styles/letter.css";
import { motion } from "framer-motion";

export default function Letter() {
  return (
    <section className="letter-section">

      <motion.div
        className="letter-card"
        initial={{ opacity: 0, rotateX: 20, y: 80 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >

        <span className="letter-date">
          27 June ❤️
        </span>

        <h1>To My Dearest Subhadra</h1>

        <p>

          Dear Subh,

          <br /><br />

          Happy Birthday ❤️

          <br /><br />

          Every day since <b>31 March 2024</b> has become a memory I treasure.

          Every smile, every ride, every conversation, every photograph,
          every little moment with you has made my world brighter.

          <br /><br />

          Thank you for being my peace, my happiness,
          and the most beautiful chapter of my life.

          <br /><br />

          I don't know what tomorrow holds...

          but I know I want every tomorrow to have you in it.

          <br /><br />

          Keep smiling.

          Keep dreaming.

          Keep being the amazing person you are.

          <br /><br />

          Happy Birthday once again ❤️

          <br /><br />

          Forever Yours,

          <br />

          <span className="signature">
            Priyanshu ❤️
          </span>

        </p>

      </motion.div>

    </section>
  );
}