import { useEffect, useState } from "react";
import "./Intro.css";

export default function Intro({ onFinish }) {

  const [text, setText] = useState("");

  const message =
    "31 March 2024...\nThe day two souls started writing one beautiful story.";

  useEffect(() => {

    let i = 0;

    const typing = setInterval(() => {

      setText(message.slice(0, i));

      i++;

      if (i > message.length) {

        clearInterval(typing);

        setTimeout(() => {
          onFinish();
        }, 2500);

      }

    }, 70);

    return () => clearInterval(typing);

  }, []);

  return (

    <div className="intro">

      <h1>{text}</h1>

    </div>

  );

}