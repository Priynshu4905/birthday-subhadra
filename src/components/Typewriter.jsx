import { useEffect, useState } from "react";
import "./Typewriter.css";

export default function Typewriter() {
  const text = "31 March 2024 ❤️ The Day Everything Changed...";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;

      if (i > text.length) clearInterval(interval);
    }, 70);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="typewriter">
      {display}
    </div>
  );
}