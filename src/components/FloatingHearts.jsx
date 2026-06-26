import "../styles/floatingHearts.css";

export default function FloatingHearts() {
  return (
    <div className="hearts-container">
      {[...Array(25)].map((_, index) => (
        <span
          key={index}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}