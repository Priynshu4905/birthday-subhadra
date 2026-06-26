import "./Loader.css";
import Moon from "./Moon";

export default function Loader() {
  return (
    <div className="loader">

      <Moon />

      {/* Decorative Glow Circles */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      {/* Floating Hearts */}
      {[...Array(30)].map((_, i) => (
        <span
          key={i}
          className="floating-heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${8 + Math.random() * 6}s`,
          }}
        >
          {["❤️","💖","💕","💗","💞","💝"][i % 6]}
        </span>
      ))}

      {/* Sparkles */}
      {[...Array(20)].map((_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
          }}
        >
          ✨
        </span>
      ))}

      <div className="content">

        <div className="main-heart">💖</div>

        <h1>Made With Love</h1>

        <h2>For Subhadra ❤️</h2>

        <p className="subtitle">
          Every memory deserves a beautiful beginning
        </p>

        <div className="divider"></div>

        <div className="loading">

          <div className="loading-fill"></div>

        </div>

        <p className="loading-text">
          Loading Our Story...
        </p>

      </div>

    </div>
  );
}