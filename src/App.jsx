import { useEffect, useRef, useState } from "react";

import Home from "./pages/Home";
import Timeline from "./pages/Timeline";
import Gallery from "./pages/Gallery";
import Letter from "./pages/Letter";
import Final from "./pages/Final";

import Loader from "./components/Loader";
import Stars from "./components/Stars";
import FloatingHearts from "./components/FloatingHearts";
import Petals from "./components/Petals";

import "./styles/home.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [showJourney, setShowJourney] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  const startJourney = async () => {
    try {
      await audioRef.current.play();
    } catch (error) {
      console.log(error);
    }

    setShowJourney(true);

    setTimeout(() => {
      document.getElementById("timeline")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 600);
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {/* Background Effects */}
      <Stars />
      <FloatingHearts />
      <Petals />

      {/* Background Music */}
      <audio ref={audioRef} loop>
        <source src="/music/song.mp3" type="audio/mpeg" />
      </audio>

      {/* Home */}
      <Home onStart={startJourney} />

      {/* Journey */}
      {showJourney && (
        <>
          <section id="timeline">
            <Timeline />
          </section>

          <section id="gallery">
            <Gallery />
          </section>

          <section id="letter">
            <Letter />
          </section>

          <section id="final">
            <Final />
          </section>
        </>
      )}
    </>
  );
}

export default App;