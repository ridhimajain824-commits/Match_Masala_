import useFiveSecondLoader from "../hooks/useFiveSecondLoader.js";

// The small "Match Masala" loader used on the profile pages (profile and my-profile).
// It is shown for 5 seconds and then removed.
// NOTE: the original code tried to hide it with a "loader-hidden" class, but that class
// had no CSS, so the block stayed on screen forever. Removing it after 5 seconds is the fix.
export default function MatchLoader() {
  const isDone = useFiveSecondLoader();

  if (isDone) return null;

  return (
    <div id="match-loader" aria-live="polite">
      <div className="loader-heart">💖</div>
      <h2>Match Masala</h2>
      <p>Finding a little love for your story...</p>
    </div>
  );
}
