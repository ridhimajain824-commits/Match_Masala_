// The moon / sun button that switches dark and light mode.
// The original home page used the class "theme-toggle", the other pages used "dark-toggle".
// The `className` prop keeps each page looking exactly as before.
export default function ThemeToggle({ theme, onToggle, className = "dark-toggle" }) {
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      id="themeToggle"
      className={className}
      type="button"
      aria-label={label}
      title={label}
      onClick={onToggle}
    >
      {/* Same emoji the original theme.js wrote into the button */}
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
