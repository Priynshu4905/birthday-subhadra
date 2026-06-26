import timeline from "../data/timeline";
import "../styles/timeline.css";
import { motion } from "framer-motion";

export default function Timeline() {
  return (
    <section className="timeline">

      <h1 className="timeline-title">
        Our Beautiful Journey ❤️
      </h1>

      {timeline.map((item, index) => (

        <motion.div
          key={index}
          className="timeline-card"
          initial={{ opacity: 0, y: 120 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >

          <div className="image-side">

            <img src={item.image} alt={item.title} />

          </div>

          <div className="text-side">

            <span className="date">
              {item.date}
            </span>

            <h2>{item.title}</h2>

            <p>{item.text}</p>

          </div>

        </motion.div>

      ))}

    </section>
  );
}