import "./Stars.css";

export default function Stars() {
  return (
    <div className="stars">
      {[...Array(150)].map((_, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        ></span>
      ))}
    </div>
  );
}