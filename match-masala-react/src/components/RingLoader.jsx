// The full-screen loader shown when the home page opens.
// Two rings slide in and join, a heart appears, and a pink bar fills for 5 seconds.
// The CSS animations do the visuals. `done` only adds the "loader-complete" class,
// which fades the loader out (CSS: .ring-loader.loader-complete).
export default function RingLoader({ done }) {
  return (
    <div className={`ring-loader${done ? " loader-complete" : ""}`} aria-label="Loading Match Masala">
      <div className="ring-stage">
        <div className="loader-ring loader-ring-left"></div>
        <div className="loader-ring loader-ring-right"></div>
        <span className="ring-heart">♥</span>
      </div>

      <h2>
        Finding your <em>Jodi...</em>
      </h2>
      <p>Matching vibes, green flags &amp; a little bit of masala 🌶️</p>

      <div className="ring-progress">
        <span></span>
      </div>
      <small>Just 5 seconds...</small>
    </div>
  );
}
