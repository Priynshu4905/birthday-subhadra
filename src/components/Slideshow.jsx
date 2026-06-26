import { useEffect, useState } from "react";
import "./Slideshow.css";

const images = [
  "/images/IMG_0108.jpg",
  "/images/IMG_0139.JPG.jpeg",
  "/images/IMG_0192.JPG.jpeg",
  "/images/IMG_0548.JPG.jpeg",
  "/images/IMG_0569.jpg",
  "/images/IMG_0570.jpg",
  "/images/IMG_0914.JPG.jpeg",
  "/images/IMG_0927.JPG.jpeg",
  "/images/IMG_0997.jpg",
  "/images/IMG_1012.JPG.jpeg",
  "/images/IMG_2697.JPG.jpeg",
  "/images/IMG_2698.JPG.jpeg",
  "/images/IMG_2714.JPG.jpeg",
  "/images/IMG_2813.jpg",
  "/images/IMG_2825.jpg",
  "/images/IMG_5126.jpg",
  "/images/IMG_5409.JPG.jpeg",
  "/images/IMG_5459.jpg",
  "/images/IMG_9238.jpg",
  "/images/IMG_9262.jpg",
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slideshow">
      <img
        key={index}
        className="slide"
        src={images[index]}
        alt="memory"
      />

      <div className="overlay"></div>

      <div className="caption">
        <h1>Happy Birthday ❤️</h1>
        <h2>Subhadra</h2>
        <p>Every picture is a chapter of our journey.</p>
      </div>
    </div>
  );
}