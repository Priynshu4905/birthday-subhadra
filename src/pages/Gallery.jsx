import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/gallery.css";

const photos = [
  {
    src: "/images/IMG_0108.jpg",
    title: "The Beginning ❤️",
    text: "31 March 2024 — The day everything started.",
  },
  {
    src: "/images/IMG_0139.JPG.jpeg",
    title: "A Beautiful Smile",
    text: "One smile that made my whole day.",
  },
  {
    src: "/images/IMG_0192.JPG.jpeg",
    title: "Our Moments",
    text: "Little moments became unforgettable memories.",
  },
  {
    src: "/images/IMG_0548.JPG.jpeg",
    title: "Together",
    text: "Every picture tells our story.",
  },
  {
    src: "/images/IMG_0569.jpg",
    title: "First Ride",
    text: "The road felt shorter because you were with me.",
  },
  {
    src: "/images/IMG_0570.jpg",
    title: "Adventure",
    text: "Every destination became special.",
  },
  {
    src: "/images/IMG_0914.JPG.jpeg",
    title: "Laughs",
    text: "The happiest moments are always with you.",
  },
  {
    src: "/images/IMG_0927.JPG.jpeg",
    title: "Memories",
    text: "A memory worth keeping forever.",
  },
  {
    src: "/images/IMG_0997.jpg",
    title: "Beautiful Day",
    text: "A perfect day with my favorite person.",
  },
  {
    src: "/images/IMG_1012.JPG.jpeg",
    title: "Forever",
    text: "Every day with you is a blessing.",
  },
  {
    src: "/images/IMG_2697.JPG.jpeg",
    title: "Together Always",
    text: "Side by side through every chapter.",
  },
  {
    src: "/images/IMG_2698.JPG.jpeg",
    title: "Our Happiness",
    text: "You make ordinary days extraordinary.",
  },
  {
    src: "/images/IMG_2714.JPG.jpeg",
    title: "Golden Memory",
    text: "One of my favorite pictures.",
  },
  {
    src: "/images/IMG_2813.jpg",
    title: "Our Story",
    text: "A journey full of love.",
  },
  {
    src: "/images/IMG_2825.jpg",
    title: "Best Moments",
    text: "Collecting memories, not things.",
  },
  {
    src: "/images/IMG_5126.jpg",
    title: "Beautiful Us",
    text: "The smile I never want to lose.",
  },
  {
    src: "/images/IMG_5409.JPG.jpeg",
    title: "Special Day",
    text: "Every photo is a treasure.",
  },
  {
    src: "/images/IMG_5459.jpg",
    title: "Endless Memories",
    text: "Every heartbeat reminds me of you.",
  },
  {
    src: "/images/IMG_9238.jpg",
    title: "Mountains & Us",
    text: "Our favorite adventure together.",
  },
  {
    src: "/images/IMG_9262.jpg",
    title: "Happy Birthday ❤️",
    text: "May your smile always stay this beautiful.",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="gallery">
      <h1>Our Beautiful Memories ❤️</h1>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            className="photo-card"
            whileHover={{ scale: 1.05 }}
            onClick={() => setSelected(photo)}
          >
            <img src={photo.src} alt={photo.title} />

            <div className="overlay">
              <h3>{photo.title}</h3>
              <p>{photo.text}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            onClick={() => setSelected(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selected.src}
              alt={selected.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            />

            <div className="lightbox-text">
              <h2>{selected.title}</h2>
              <p>{selected.text}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}