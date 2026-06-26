import "./Petals.css";

export default function Petals() {
  return (
    <div className="petals">
      {[...Array(35)].map((_, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
            fontSize: `${20 + Math.random() * 18}px`,
          }}
        >
          🌸
        </span>
      ))}
    </div>
  );
}